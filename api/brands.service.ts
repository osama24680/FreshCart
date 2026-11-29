import "./setupNetwork";
import { cacheLife } from "next/cache";
import { baseURL } from "./constants";

export interface IBrand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

const fetchBrands = async (): Promise<IBrand[]> => {
  "use cache";
  cacheLife("hours");

  // 54 brands today: one request with a high limit gets them all
  const res = await fetch(`${baseURL}/api/v1/brands?limit=100`);
  if (!res.ok) throw new Error(`Brands request failed: ${res.status}`);
  const data = await res.json();
  return data.data;
};

// Throwing above keeps a failed request out of the cache
const getBrands = async (): Promise<IBrand[]> => {
  try {
    return await fetchBrands();
  } catch {
    return [];
  }
};

export default getBrands;
