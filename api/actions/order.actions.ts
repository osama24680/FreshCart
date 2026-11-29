"use server";
import { baseURL } from "../constants";
import { getApiToken, getUserId } from "@/app/_components/utilities";

// One order as the API sends it (only the fields we show)
export interface IOrder {
  _id: string;
  id: number; // short readable number, e.g. #11640
  createdAt: string;
  totalOrderPrice: number;
  shippingPrice: number;
  paymentMethodType: "cash" | "card";
  isPaid: boolean;
  isDelivered: boolean;
  shippingAddress?: { details?: string; phone?: string; city?: string };
  cartItems: {
    _id: string;
    count: number;
    price: number;
    product: { _id: string; title: string; imageCover: string };
  }[];
}

// The signed-in user's orders, newest first ([] if none or signed out)
export async function getUserOrders(): Promise<IOrder[]> {
  const userId = await getUserId();
  if (!userId) return [];
  try {
    const response = await fetch(`${baseURL}/api/v1/orders/user/${userId}`);
    if (!response.ok) return [];
    const orders: IOrder[] = await response.json();
    return orders.toSorted(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
    );
  } catch {
    return [];
  }
}

export interface IShippingAddress {
  city: string;
  details: string;
  phone: string;
}

export interface ISavedAddress extends IShippingAddress {
  _id: string;
  name: string;
}

// The addresses the user saved before ([] if none, signed out or failed)
export async function getSavedAddresses(): Promise<ISavedAddress[]> {
  const token = await getApiToken();
  if (!token) return [];
  try {
    const response = await fetch(`${baseURL}/api/v1/addresses`, {
      headers: { token },
    });
    if (!response.ok) return [];
    const data = await response.json();
    return data.data ?? [];
  } catch {
    return [];
  }
}

// Cash on delivery: the order is created right away
export async function createCashOrder(
  cartId: string,
  shippingAddress: IShippingAddress,
) {
  const token = await getApiToken();
  const response = await fetch(`${baseURL}/api/v1/orders/${cartId}`, {
    method: "POST",
    headers: { "content-type": "application/json", token },
    body: JSON.stringify({ shippingAddress }),
  });
  const data = await response.json();
  return { ok: response.ok, message: data.message as string };
}

export async function createCheckoutSession(
  cartId: string,
  shippingAddress: IShippingAddress,
) {
  const token = await getApiToken();
  const siteUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";
  const response = await fetch(
    `${baseURL}/api/v1/orders/checkout-session/${cartId}?url=${encodeURIComponent(siteUrl)}`,
    {
      method: "POST",
      headers: { "content-type": "application/json", token },
      body: JSON.stringify({ shippingAddress }),
    },
  );
  const data = await response.json();
  return {
    ok: response.ok,
    message: data.message as string,
    paymentUrl: data.session?.url as string | undefined,
  };
}
