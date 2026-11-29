"use server";
import { baseURL } from "../constants";

const toResult = async (response: Response) => {
  const data = await response.json();
  return {
    ok: response.ok,
    message: (data.errors?.msg ?? data.message) as string,
  };
};

export async function forgetPassword(email: string) {
  const response = await fetch(`${baseURL}/api/v1/auth/forgotPasswords`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email }),
  });
  return toResult(response);
}

export async function verifyResetCode(resetCode: string) {
  const response = await fetch(`${baseURL}/api/v1/auth/verifyResetCode`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ resetCode }),
  });
  return toResult(response);
}

export async function resetPassword(email: string, newPassword: string) {
  const response = await fetch(`${baseURL}/api/v1/auth/resetPassword`, {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, newPassword }),
  });
  return toResult(response);
}
