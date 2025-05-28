"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod/v4";
import { login, signup } from "../api/authAPI";
import { deleteCookies } from "../utils/cookies";

const schemaLogin = z.object({
  email: z.email("أدخل الإميل بشكل صحيح"),
  password: z.string().min(8, "كلمة المرور يجب أن تكون 8 خانات أو أطول"),
});
export async function loginAction(preState, formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  const validInputs = schemaLogin.safeParse({ email, password });

  if (!validInputs.success)
    return {
      // ...preState,
      email,
      password,
      error: validInputs.error.flatten().fieldErrors,
    };

  const resData = await login(
    validInputs.data.email,
    validInputs.data.password
  );

  if (resData?.error?.type)
    return {
      // ...preState,
      email,
      password,
      error: resData.error,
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

const schemaSignup = z.object({
  name: z.string(),
  email: z.email("أدخل الإميل بشكل صحيح"),
  phone: z
    .string()
    .regex(/^\d+$/, "يجب أن يكون الهاتف مكون من أرقام فقط!")
    .min(11, "يجب أن يكون الهاتف مكون من 11 رقم علي الأقل")
    .max(11, "يجب ألا يكون الهاتف أكبر من 11 رقم"),
  password: z.string().min(8, "كلمة المرور يجب أن تكون 8 خانات أو أطول").trim(),
  confirmPassword: z
    .string()
    .min(8, "كلمة المرور يجب أن تكون 8 خانات أو أطول")
    .trim(),
  pilgrimsCount: z.number().min(10),
  role: z.string(),
  country: z.string(),
  documents: z.array(z.file()).min(1),
});
export async function signupAction(preState, formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");
  const pilgrimsCount = +formData.get("pilgrimsCount");
  const role = formData.get("role");
  const country = formData.get("country");
  const documents = formData.getAll("documents");

  const validInputs = schemaSignup.safeParse({
    name,
    email,
    phone,
    password,
    confirmPassword,
    pilgrimsCount,
    role,
    country,
    documents,
  });

  console.log("1----------------1");
  if (!validInputs.success)
    return {
      // ...preState,
      name,
      email,
      phone,
      password,
      confirmPassword,
      pilgrimsCount,
      role,
      country,
      documents,

      error: validInputs.error.flatten().fieldErrors,
    };

  const documentFiles = validInputs.data.documents.filter((document) =>
    document.type.includes("application")
  );
  const documentImages = validInputs.data.documents.filter((document) =>
    document.type.includes("image")
  );

  const resData = await signup({
    name: validInputs.data.name,
    email: validInputs.data.email,
    phone: validInputs.data.phone,
    role: validInputs.data.role,
    password: validInputs.data.password,
    country: validInputs.data.country,
    pilgrimsCount: validInputs.data.pilgrimsCount,
    commercialRegisterImage: documentImages[0],
    commercialRegisterFile: documentFiles[0],
    hajjReferenceImage: documentImages[0],
    hajjReferenceFile: documentFiles[0],
  });

  console.log("2----------------2", resData.message);
  if (!resData.success)
    return {
      name,
      email,
      phone,
      password,
      confirmPassword,
      pilgrimsCount,
      role,
      country,
      documents,

      error: resData.message,
    };

  console.log(resData);

  const header = await headers();
  const referer = header.get("referer");
  const origin = referer ? new URL(referer).origin : "unknown";

  // if (resData.data.kitchen.role === "Kitchen")
  //   redirect(new URL("/food-center", origin));

  // if (resData.data.admin.role === "Admin") redirect(new URL("/admin", origin));

  // if (resData.data.supplier.role === "Supplier")
  //   redirect(new URL("/supplier", origin));

  // if (resData.data.charity.role === "Charity")
  //   redirect(new URL("/charity", origin));

  if (resData.data.campaign.role === "Campaign")
    redirect(new URL("/campaign", origin));
}
