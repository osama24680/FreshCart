import "./setupNetwork";
import { cacheLife } from "next/cache";
import { IProduct, IProductDetails } from "../interfaces/index";
import { baseURL } from "./constants";
import getProductDetails from "./productDetails.service";

const fetchFeaturedProducts = async (): Promise<IProduct[]> => {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${baseURL}/api/v1/products?limit=40`);
  if (!res.ok) throw new Error(`Products request failed: ${res.status}`);
  const data = await res.json();
  return data.data;
};

// Throwing above keeps a failed request out of the cache
const getFeaturedProducts = async (): Promise<IProduct[]> => {
  try {
    return await fetchFeaturedProducts();
  } catch {
    return [];
  }
};

// How many products one page of /products shows (4 rows of 5 on desktop)
export const PRODUCTS_PER_PAGE = 20;

export interface IProductsPage {
  products: IProduct[];
  total: number; // all matching products, on every page
  currentPage: number;
  numberOfPages: number;
}

interface IProductsPageParams {
  page: number;
  categoryId?: string; // leave it out for all products
}

// One page of products, for the /products page.
// "use cache" keys on the arguments, so every page/category is cached on its own.
const fetchProductsPage = async ({
  page,
  categoryId,
}: IProductsPageParams): Promise<IProductsPage> => {
  "use cache";
  cacheLife("hours");

  const query = new URLSearchParams({
    limit: String(PRODUCTS_PER_PAGE),
    page: String(page),
  });
  if (categoryId) query.set("category[in]", categoryId);

  const res = await fetch(`${baseURL}/api/v1/products?${query}`);
  if (!res.ok) throw new Error(`Products request failed: ${res.status}`);
  const data = await res.json();

  // The API sends: results = total count, metadata = { currentPage, numberOfPages }
  return {
    products: data.data,
    total: data.results,
    currentPage: data.metadata.currentPage,
    numberOfPages: data.metadata.numberOfPages,
  };
};

export const getProductsPage = async (
  params: IProductsPageParams,
): Promise<IProductsPage> => {
  try {
    return await fetchProductsPage(params);
  } catch {
    return { products: [], total: 0, currentPage: 1, numberOfPages: 0 };
  }
};

interface IProductsByCategoryProps {
  productId?: string;
  categoryID?: string;
}

// Products of one category: pass the categoryID directly,
// or a productId to use that product's category
export const getProductsByCategory = async ({
  productId,
  categoryID,
}: IProductsByCategoryProps): Promise<IProductDetails[]> => {
  const categoryId = productId
    ? (await getProductDetails(productId))?.category._id
    : categoryID;
  const res = await fetch(
    `${baseURL}/api/v1/products?category[in]=${categoryId}`,
  );
  if (!res.ok) throw new Error(` request failed: ${res.status}`);
  const data = await res.json();
  return data.data;
};

export default getFeaturedProducts;
