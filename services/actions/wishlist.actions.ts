"use server";
import { getApiToken } from "@/app/_components/utilities";
import { baseURL } from "../constants";
import { cleanPrice } from "../cleanPrice";
import { IProduct } from "@/interfaces";

export const getWishlistItems = async (): Promise<IProduct[]> => {
  const token = await getApiToken();
  const response = await fetch(`${baseURL}/api/v1/wishlist`, {
    method: "GET",
    headers: {
      token,
    },
  });
  const data = await response.json();
  return data.data?.map(cleanPrice);
};

export const getWishlistIds = async (): Promise<string[]> => {
  const token = await getApiToken();
  if (!token) return [];

  try {
    const items = await getWishlistItems();
    return items?.map((item) => item._id) ?? [];
  } catch {
    return [];
  }
};

export const addToWishlist = async (itemId: string, token: string) => {
  const response = await fetch(`${baseURL}/api/v1/wishlist`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      token,
    },
    body: JSON.stringify({ productId: itemId }),
  });
  const data = await response.json();
  return { ok: response.ok, message: data.message as string };
};
export const deleteFromWishlist = async (itemId: string, token: string) => {
  const response = await fetch(`${baseURL}/api/v1/wishlist/${itemId}`, {
    method: "DELETE",
    headers: {
      token,
    },
  });
  const data = await response.json();
  return { ok: response.ok, message: data.message as string };
};

export const removeFromWishlist = async (itemId: string) => {
  const token = await getApiToken();
  if (!token)
    return { ok: false, message: "Please sign in to use your wishlist" };
  return deleteFromWishlist(itemId, token);
};

export const addDeleteWishlist = async (itemId: string) => {
  const token = await getApiToken();
  if (!token)
    return { ok: false, message: "Please sign in to use your wishlist" };

  const itemsOfWishlist = await getWishlistItems();
  const itemFound = itemsOfWishlist.find(
    (item: IProduct) => item._id === itemId,
  );

  const result = itemFound
    ? await deleteFromWishlist(itemId, token)
    : await addToWishlist(itemId, token);

  if (!result.ok) return { ok: false, message: result.message };
  return { ok: true, action: itemFound ? "removed" : "added" };
};
