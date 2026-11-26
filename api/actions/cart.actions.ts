"use server";
import { baseURL } from "../constants";
import { getApiToken } from "@/app/_components/utilities";

export async function addProductToCart(productId: string) {
  const token = await getApiToken();
  const response = await fetch(`${baseURL}/api/v1/cart`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      token,
    },
    body: JSON.stringify({ productId }),
  });
  const data = await response.json();
  return { ok: response.ok, message: data.message as string };
}
export async function updateCartItemQuantity(quantity: number, productId: string) {
  const token = await getApiToken();
  const response = await fetch(`${baseURL}/api/v1/cart/${productId}`, {
    method: "PUT",
    headers: {
      "content-type": "application/json",
      token,
    },
    body: JSON.stringify({ count: quantity }),
  });
  const data = await response.json();
  return {
    ok: response.ok,
    message: data.message as string,
  };
}
