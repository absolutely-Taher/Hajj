"use server";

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

  if (resData.data.user.role === "Kitchen")
    redirect(new URL("/food-center", "http://localhost:3000"));

  if (resData.data.user.role === "Admin")
    redirect(new URL("/admin", "http://localhost:3000"));

  if (resData.data.user.role === "Supplier")
    redirect(new URL("/supplier", "http://localhost:3000"));

  if (resData.data.user.role === "Charity")
    redirect(new URL("/charity", "http://localhost:3000"));

  if (resData.data.user.role === "Campaign")
    redirect(new URL("/campaign", "http://localhost:3000"));
}

export async function logoutAction() {
  await deleteCookies("token");
  redirect("/");
}
