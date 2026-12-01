"use server";
import { baseURL } from "../constants";
import { getApiToken } from "@/app/_components/utilities";

export interface INewAddress {
  name: string; // a label like "Home" or "Work"
  city: string;
  details: string;
  phone: string;
}

// Saves a new address on the user's account
export async function addAddress(address: INewAddress) {
  const token = await getApiToken();
  if (!token) return { ok: false, message: "Please sign in first" };

  const response = await fetch(`${baseURL}/api/v1/addresses`, {
    method: "POST",
    headers: { "content-type": "application/json", token },
    body: JSON.stringify(address),
  });
  const data = await response.json();
  return {
    ok: response.ok,
    message: (data.errors?.msg ?? data.message) as string,
  };
}

// Removes one saved address (the API has no edit, so this + add = "edit")
export async function deleteAddress(addressId: string) {
  const token = await getApiToken();
  if (!token) return { ok: false, message: "Please sign in first" };

  const response = await fetch(
    `${baseURL}/api/v1/addresses/${encodeURIComponent(addressId)}`,
    { method: "DELETE", headers: { token } },
  );
  const data = await response.json().catch(() => ({}));
  return {
    ok: response.ok,
    message: (data.errors?.msg ?? data.message) as string,
  };
}
