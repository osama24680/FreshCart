import "./setupNetwork";
import { cacheLife } from "next/cache";
import { IProduct, IProductDetails } from "../interfaces/index";
import { baseURL } from "./constants";
import { cleanPrice } from "./cleanPrice";
import getProductDetails from "./productDetails.service";
import { matchesSearch } from "../app/products/filters";

const fetchFeaturedProducts = async (): Promise<IProduct[]> => {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${baseURL}/api/v1/products?limit=40`);
  if (!res.ok) throw new Error(`Products request failed: ${res.status}`);
  const data = await res.json();
  return data.data.map(cleanPrice);
};

// Throwing above keeps a failed request out of the cache
const getFeaturedProducts = async (): Promise<IProduct[]> => {
  try {
    return await fetchFeaturedProducts();
  } catch {
    return [];
  }
};

// Every product in the store (56 right now). Cached, so it's only fetched once an hour.
// The search and the filter counts both work from this copy.
const fetchAllProducts = async (): Promise<IProduct[]> => {
  "use cache";
  cacheLife("hours");

  const products: IProduct[] = [];
  let page = 1;
  let numberOfPages = 1;
  // The API gives at most 50 per page, so walk all pages (56 products = 2 pages)
  do {
    const res = await fetch(
      `${baseURL}/api/v1/products?limit=50&page=${page}`,
    );
    if (!res.ok) throw new Error(`Products request failed: ${res.status}`);
    const json = await res.json();
    products.push(...json.data.map(cleanPrice));
    numberOfPages = json.metadata.numberOfPages;
    page++;
  } while (page <= numberOfPages);

  return products;
};

const getAllProducts = async (): Promise<IProduct[]> => {
  try {
    return await fetchAllProducts();
  } catch {
    return [];
  }
};

// What the customer actually pays: the sale price if there is one.
// 1000 → 800 on sale counts as 800 for "Low to High" and the price filter.
const finalPrice = (product: IProduct) =>
  product.priceAfterDiscount ?? product.price;

// The words a search looks in: "Men's Running Shoes Nike Men's Fashion"
const searchText = (product: IProduct) =>
  [product.title, product.brand?.name, product.category?.name].join(" ");

// A light copy of the whole catalog: category, brand, price and search text.
// The filters use it to show only options that have products, with counts.
export interface ICatalogItem {
  categoryId: string;
  brandId?: string;
  price: number;
  text: string;
}

export const getCatalog = async (): Promise<ICatalogItem[]> =>
  (await getAllProducts()).map((product) => ({
    categoryId: product.category?._id,
    brandId: product.brand?._id,
    price: finalPrice(product), // same price the filter and sort use
    text: searchText(product),
  }));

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
  // All optional: leave everything out for all products
  q?: string; // search text
  categoryIds?: string[];
  brandIds?: string[];
  minPrice?: number;
  maxPrice?: number;
  sort?: string; // e.g. "price", "-price", "-sold"
}

// Sorting in code, by the price the customer pays (sale price first)
const sorters: Record<string, (a: IProduct, b: IProduct) => number> = {
  price: (a, b) => finalPrice(a) - finalPrice(b),
  "-price": (a, b) => finalPrice(b) - finalPrice(a),
  "-ratingsAverage": (a, b) => b.ratingsAverage - a.ratingsAverage,
  "-sold": (a, b) => b.sold - a.sold,
};

// One page of products, for the /products page.
// The API can't search and sorts/filters by the ORIGINAL price, so we filter,
// sort and paginate the cached copy of all products ourselves (56 items: instant).
export const getProductsPage = async ({
  q,
  page,
  categoryIds = [],
  brandIds = [],
  minPrice,
  maxPrice,
  sort,
}: IProductsPageParams): Promise<IProductsPage> => {
  const matches = (await getAllProducts()).filter(
    (p) =>
      matchesSearch(searchText(p), q) &&
      (!categoryIds.length || categoryIds.includes(p.category?._id)) &&
      (!brandIds.length || brandIds.includes(p.brand?._id)) &&
      (!minPrice || finalPrice(p) >= minPrice) &&
      (!maxPrice || finalPrice(p) <= maxPrice),
  );
  // No sort ("Relevance") keeps the API's own order
  if (sort && sorters[sort]) matches.sort(sorters[sort]);

  const numberOfPages = Math.ceil(matches.length / PRODUCTS_PER_PAGE);
  const start = (page - 1) * PRODUCTS_PER_PAGE;
  return {
    products: matches.slice(start, start + PRODUCTS_PER_PAGE),
    total: matches.length,
    currentPage: page,
    numberOfPages,
  };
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
  return data.data.map(cleanPrice);
};

export default getFeaturedProducts;
