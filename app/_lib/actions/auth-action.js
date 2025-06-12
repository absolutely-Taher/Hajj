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

  try {
    console.log("111111111111111111111111111");
    const resData = await login(
      validInputs.data.email,
      validInputs.data.password
    );
  } catch (error) {
    return {
      email,
      password,
      error: error.message,
    };
  }

  if (resData?.error)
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
    redirect(new URL("/kitchen", origin));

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
  pilgrimsCount: z.number().min(10, "يجب ان يكون عدد الحجاج أكبر من 10"),
  role: z.string(),
  country: z.string(),
  documents: z.array(z.file()).min(0),
});
export async function campaignSignupAction(preState, formData) {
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

  if (!validInputs.success) {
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

      error: z.treeifyError(validInputs.error).properties,
    };
  }

  if (validInputs.data.password !== validInputs.data.confirmPassword) {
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

      error: {
        password: { errors: ["كلمة السر غير متطابقة"] },
        confirmPassword: { errors: ["كلمة السر غير متطابقة"] },
      },
    };
  }

  if (!validInputs.data.documents[0].size) {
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

      error: {
        documents: { errors: ["برجاء رفع المستندات القانونية المطلوبة"] },
      },
    };
  }

  const resData = await signup({
    name: validInputs.data.name,
    email: validInputs.data.email,
    phone: validInputs.data.phone,
    role: validInputs.data.role,
    password: validInputs.data.password,
    country: validInputs.data.country,
    pilgrimsCount: validInputs.data.pilgrimsCount,
    documents: validInputs.data.documents,
  });

  if (!resData.success) {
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

      error: { message: resData.data.message },
    };
  }

  const header = await headers();
  const referer = header.get("referer");
  const origin = referer ? new URL(referer).origin : "unknown";

  redirect(new URL("/campaign", origin));
}

const kitchenSupplierSchemaSignup = z.object({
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
  role: z.string(),
  address: z.string(),
  workPermit: z.array(z.file()).min(1),
  commercialRegistery: z.array(z.file()).min(1),
});
export async function kitchenSupplierSignupAction(preState, formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");
  const role = formData.get("role");
  const address = formData.get("address");
  const workPermit = formData.getAll("workPermit");
  const commercialRegistery = formData.getAll("commercialRegistery");

  const validInputs = kitchenSupplierSchemaSignup.safeParse({
    name,
    email,
    phone,
    password,
    confirmPassword,
    role,
    address,
    workPermit,
    commercialRegistery,
  });

  if (!validInputs.success) {
    return {
      // ...preState,
      name,
      email,
      phone,
      password,
      confirmPassword,
      role,
      address,
      workPermit,
      commercialRegistery,

      error: z.treeifyError(validInputs.error).properties,
    };
  }

  if (validInputs.data.password !== validInputs.data.confirmPassword) {
    return {
      // ...preState,
      name,
      email,
      phone,
      password,
      confirmPassword,
      role,
      address,
      workPermit,
      commercialRegistery,

      error: {
        password: { errors: ["كلمة السر غير متطابقة"] },
        confirmPassword: { errors: ["كلمة السر غير متطابقة"] },
      },
    };
  }

  if (
    !validInputs.data.workPermit[0].size ||
    !validInputs.data.commercialRegistery[0].size
  ) {
    return {
      // ...preState,
      name,
      email,
      phone,
      password,
      confirmPassword,
      role,
      address,
      workPermit,
      commercialRegistery,

      error: {
        workPermit: { errors: ["برجاء رفع المستندات القانونية المطلوبة"] },
        commercialRegistery: {
          errors: ["برجاء رفع المستندات القانونية المطلوبة"],
        },
      },
    };
  }

  const resData = await signup({
    name: validInputs.data.name,
    email: validInputs.data.email,
    phone: validInputs.data.phone,
    role: validInputs.data.role,
    password: validInputs.data.password,
    address: validInputs.data.address,
    workPermit: validInputs.data.workPermit,
    commercialRegistery: validInputs.data.commercialRegistery,
  });

  if (!resData.success) {
    return {
      name,
      email,
      phone,
      password,
      confirmPassword,
      role,
      address,
      workPermit,
      commercialRegistery,

      error: { message: resData.data.message },
    };
  }

  const header = await headers();
  const referer = header.get("referer");
  const origin = referer ? new URL(referer).origin : "unknown";

  if (resData?.data?.supplier?.role.toLowerCase() === "supplier")
    redirect(new URL("/supplier", origin));

  redirect(new URL("/kitchen", origin));
}

const charitySchemaSignup = z.object({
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
  role: z.string(),
  address: z.string(),
  workPermit: z.array(z.file()).min(1),
});
export async function charitySignupAction(preState, formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");
  const role = formData.get("role");
  const address = formData.get("address");
  const workPermit = formData.getAll("workPermit");

  const validInputs = charitySchemaSignup.safeParse({
    name,
    email,
    phone,
    password,
    confirmPassword,
    role,
    address,
    workPermit,
  });

  if (!validInputs.success) {
    return {
      // ...preState,
      name,
      email,
      phone,
      password,
      confirmPassword,
      role,
      address,
      workPermit,

      error: z.treeifyError(validInputs.error).properties,
    };
  }

  if (validInputs.data.password !== validInputs.data.confirmPassword) {
    return {
      // ...preState,
      name,
      email,
      phone,
      password,
      confirmPassword,
      role,
      address,
      workPermit,

      error: {
        password: { errors: ["كلمة السر غير متطابقة"] },
        confirmPassword: { errors: ["كلمة السر غير متطابقة"] },
      },
    };
  }

  if (!validInputs.data.workPermit[0].size) {
    return {
      // ...preState,
      name,
      email,
      phone,
      password,
      confirmPassword,
      role,
      address,
      workPermit,

      error: {
        workPermit: { errors: ["برجاء رفع المستندات القانونية المطلوبة"] },
      },
    };
  }

  const resData = await signup({
    name: validInputs.data.name,
    email: validInputs.data.email,
    phone: validInputs.data.phone,
    role: validInputs.data.role,
    password: validInputs.data.password,
    address: validInputs.data.address,
    workPermit: validInputs.data.workPermit,
  });

  if (!resData.success) {
    return {
      name,
      email,
      phone,
      password,
      confirmPassword,
      role,
      address,
      workPermit,

      error: { message: resData.data.message },
    };
  }

  const header = await headers();
  const referer = header.get("referer");
  const origin = referer ? new URL(referer).origin : "unknown";

  redirect(new URL("/charity", origin));
}
