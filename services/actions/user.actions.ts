"use server";
import { getApiToken } from "@/app/_components/utilities";
import { baseURL } from "../constants";

interface IUserPassword {
  currentPassword: string;
  password: string;
  rePassword: string;
}
interface IUserData {
  name?: string;
  email?: string;
  phone?: string; // text, not number: a number would drop the leading 0
}
export async function updateLoggedUserPassword({
  currentPassword,
  password,
  rePassword,
}: IUserPassword) {
  const token = await getApiToken();
  const response = await fetch(`${baseURL}/api/v1/users/changeMyPassword`, {
    method: "PUT",
    headers: {
      "content-type": "application/json",
      token,
    },
    body: JSON.stringify({ currentPassword, password, rePassword }),
  });
  const data = await response.json();
  return {
    ok: response.ok,
    // field errors come in errors.msg, other errors in message
    message: (data.errors?.msg ?? data.message) as string,
  };
}
export async function updateLoggedUserData({ name, email, phone }: IUserData) {
  const token = await getApiToken();
  const response = await fetch(`${baseURL}/api/v1/users/updateMe`, {
    method: "PUT",
    headers: {
      "content-type": "application/json",
      token,
    },
    // undefined fields are left out by JSON.stringify, so only changes are sent
    body: JSON.stringify({ name, email, phone }),
  });
  const data = await response.json();
  return {
    ok: response.ok,
    message: (data.errors?.msg ?? data.message) as string,
  };
}
