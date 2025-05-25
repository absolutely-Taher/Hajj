"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod/v4";
import { login } from "../api/authAPI";
import { deleteCookies } from "../utils/cookies";

const schemaLogin = z.object({
  email: z.email("أدخل الإميل بشكل صحيح"),
  password: z.string().min(8, "كلمة المرور يجب أن تكون 8 خانات أو أطول"),
});
export async function loginAction(preState, formData) {
  const data = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const validInputs = schemaLogin.safeParse(data);

  if (!validInputs.success)
    return {
      // ...preState,
      data,
      error: validInputs.error.flatten().fieldErrors,
    };

  const resData = await login(
    validInputs.data.email,
    validInputs.data.password
  );

  if (resData?.error)
    return {
      // ...preState,
      data,
      error: resData,
      loading: false,
    };

  const header = await headers();
  const referer = header.get("referer");
  const origin = referer ? new URL(referer).origin : "unknown";

  if (resData.data.user.role === "Kitchen")
    redirect(new URL("/food-center", origin));

  if (resData.data.user.role === "Admin") redirect(new URL("/admin", origin));

  if (resData.data.user.role === "Supplier")
    redirect(new URL("/supplier", origin));

  if (resData.data.user.role === "Charity")
    redirect(new URL("/charity", origin));

  if (resData.data.user.role === "Campaign")
    redirect(new URL("/campaign", origin));
}

export async function logoutAction() {
  await deleteCookies("token");
  redirect("/");
}
