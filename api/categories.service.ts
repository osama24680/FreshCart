import "./setupNetwork";
import { cacheLife } from "next/cache";
import { categoryData, IProductDetails } from "../interfaces/index";
import { baseURL } from "./constants";
import fetchProductDetails from "./productDetails.service";

interface IProps {
  productId: string;
}

const fetchCategories = async (): Promise<categoryData[]> => {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${baseURL}/api/v1/categories`);
  if (!res.ok) throw new Error(`Categories request failed: ${res.status}`);
  const data = await res.json();
  return data.data;
};

// Throwing above keeps a failed request out of the cache
const getCategoriesService = async (): Promise<categoryData[]> => {
  try {
    return await fetchCategories();
  } catch {
    return [];
  }
};

export const fetchCategoriesOfProduct = async (
  productId: string,
): Promise<IProductDetails[]> => {
  const productDetails = await fetchProductDetails(productId);
  const categoryId = productDetails?.category._id;
  const res = await fetch(
    `${baseURL}/api/v1/products?category[in]=${categoryId}`,
  );
  if (!res.ok) throw new Error(` request failed: ${res.status}`);
  const data = await res.json();
  return data.data;
};

export default getCategoriesService;
