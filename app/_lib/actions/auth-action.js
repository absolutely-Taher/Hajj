"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod/v4";
import {
  forgotPassword,
  login,
  resetPassword,
  signup,
  updateCampaignProfile,
  updateUserData,
  updateUserFiles,
  updateUserPassword,
} from "../api/authAPI";
import { deleteCookies } from "../utils/cookies";

/**
 * Zod schema for validating login form data.
 * Ensures email and password are present and valid for login.
 */
const schemaLogin = z.object({
  email: z.email("أدخل الإميل بشكل صحيح"),
  password: z.string().min(8, "كلمة المرور يجب أن تكون 8 خانات أو أطول"),
});

/**
 * Handles user login by validating credentials, calling the API, and returning the result.
 * @async
 * @param {any} _ - Unused parameter (for compatibility with form actions).
 * @param {FormData} formData - The form data containing email and password.
 * @returns {Promise<Object>} An object containing the form values, error messages (if any), and a status message.
 */
export async function loginAction(_, formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  const validInputs = schemaLogin.safeParse({ email, password });

  if (!validInputs.success)
    return {
      email,
      password,
      error: z.treeifyError(validInputs.error).properties,
    };

  const resData = await login(
    validInputs.data.email,
    validInputs.data.password
  );

  if (!resData?.success)
    return {
      email,
      password,
      error: resData.error,
    };

  // const header = await headers();
  // const referer = header.get("referer");
  // const origin = referer ? new URL(referer).origin : "unknown";

  return {
    email,
    password,

    error: null,
    message: resData.message,
    role: resData.data.user.role.toLowerCase(),
  };
}

/**
 * Logs out the user by deleting the authentication cookie.
 * @async
 * @returns {Promise<Object>} An object containing a logout success message.
 */
export async function logoutAction() {
  await deleteCookies("token");

  return {
    message: "تم تسجيل الخروج بنجاح",
  };
}

/**
 * Zod schema for validating forgot password form data.
 * Ensures email is present and valid for password reset.
 */
const schemaForgotPassword = z.object({
  email: z.email("أدخل الإميل بشكل صحيح"),
});

/**
 * Handles forgot password by validating email, calling the API, and returning the result.
 * @async
 * @param {any} _ - Unused parameter (for compatibility with form actions).
 * @param {FormData} formData - The form data containing the user's email.
 * @returns {Promise<Object>} An object containing the form values, error messages (if any), and a status message.
 */
export async function forgotPasswordAction(_, formData) {
  const email = formData.get("email");

  const validInputs = schemaForgotPassword.safeParse({ email });

  if (!validInputs.success)
    return {
      email,
      error: validInputs.error.flatten().fieldErrors,
    };

  const resData = await forgotPassword(validInputs.data.email);

  if (!resData?.success)
    return {
      email,
      error: resData.error,
    };

  return {
    email,
    error: null,
    message: resData.message || "تم إرسال رمز التحقق إلى بريدك الإلكتروني",
  };
}

/**
 * Zod schema for validating reset password form data.
 * Ensures OTP, password, and confirmPassword are present and valid for password reset.
 */
const schemaResetPassword = z.object({
  otp: z.string().length(6, "رمز التحقق يجب أن يكون 6 أرقام"),
  password: z.string().min(8, "كلمة المرور يجب أن تكون 8 خانات أو أطول"),
  confirmPassword: z
    .string()
    .min(8, "تأكيد كلمة المرور يجب أن يكون 8 خانات أو أطول"),
});

/**
 * Handles password reset by validating OTP and new passwords, calling the API, and returning the result.
 * @async
 * @param {any} _ - Unused parameter (for compatibility with form actions).
 * @param {FormData} formData - The form data containing OTP, new password, and confirmation.
 * @returns {Promise<Object>} An object containing error messages (if any) and a status message.
 */
export async function resetPasswordAction(_, formData) {
  const otp = formData.get("otp");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  const validInputs = schemaResetPassword.safeParse({
    otp,
    password,
    confirmPassword,
  });

  if (!validInputs.success)
    return {
      error: validInputs.error.flatten().fieldErrors,
    };

  if (validInputs.data.password !== validInputs.data.confirmPassword) {
    return {
      error: {
        password: { errors: ["كلمة المرور غير متطابقة"] },
        confirmPassword: { errors: ["كلمة المرور غير متطابقة"] },
      },
    };
  }

  const resData = await resetPassword(
    validInputs.data.otp,
    validInputs.data.password
  );

  if (!resData?.success)
    return {
      error: resData.error,
    };

  return {
    error: null,
    message: resData.message || "تم إعادة تعيين كلمة المرور بنجاح",
  };
}

/**
 * Zod schema for validating Saudi campaign signup form data.
 * Ensures all required fields are present and valid for Saudi campaign registration.
 */
const saudiCampaignSchemaSignup = z.object({
  name: z
    .string()
    .min(5, "يجب أن يكون الإسم 5 أحرف علي الأقل")
    .max(16, "يجب ألا يتخطي الاسم 16 حرف"),
  email: z.email("أدخل الإميل بشكل صحيح"),
  phone: z
    .string()
    .regex(/^\d+$/, "يجب أن يكون الهاتف مكون من أرقام فقط!")
    .min(10, "يجب أن يكون الهاتف مكون من 10 رقم علي الأقل")
    .max(15, "يجب ألا يكون الهاتف أكبر من 15 رقم"),
  password: z.string().min(8, "كلمة المرور يجب أن تكون 8 خانات أو أطول").trim(),
  confirmPassword: z
    .string()
    .min(8, "كلمة المرور يجب أن تكون 8 خانات أو أطول")
    .trim(),
  pilgrimsCount: z.number().min(10, "يجب ان يكون عدد الحجاج أكبر من 10"),
  role: z.string(),
  country: z.string(),
  hajjReference: z
    .array(z.file())
    .min(1, "برجاء رفع المستندات القانونية المطلوبة"),
  commercialRegistery: z
    .array(z.file())
    .min(1, "برجاء رفع المستندات القانونية المطلوبة"),
});
/**
 * Zod schema for validating non-Saudi campaign signup form data.
 * Ensures all required fields are present and valid for non-Saudi campaign registration.
 */
const nonSaudiCampaignSchemaSignup = z.object({
  name: z
    .string()
    .min(5, "يجب أن يكون الإسم 5 أحرف علي الأقل")
    .max(16, "يجب ألا يتخطي الاسم 16 حرف"),
  email: z.email("أدخل الإميل بشكل صحيح"),
  phone: z
    .string()
    .regex(/^\d+$/, "يجب أن يكون الهاتف مكون من أرقام فقط!")
    .min(10, "يجب أن يكون الهاتف مكون من 10 رقم علي الأقل")
    .max(15, "يجب ألا يكون الهاتف أكبر من 15 رقم"),
  password: z.string().min(8, "كلمة المرور يجب أن تكون 8 خانات أو أطول").trim(),
  confirmPassword: z
    .string()
    .min(8, "كلمة المرور يجب أن تكون 8 خانات أو أطول")
    .trim(),
  pilgrimsCount: z.number().min(10, "يجب ان يكون عدد الحجاج أكبر من 10"),
  role: z.string(),
  country: z.string(),
  hajjReference: z
    .array(z.file())
    .min(1, "برجاء رفع المستندات القانونية المطلوبة"),
});

/**
 * Handles campaign signup by validating form data, calling the API, and returning the result.
 * @async
 * @param {any} _ - Unused parameter (for compatibility with form actions).
 * @param {FormData} formData - The form data containing campaign registration details and files.
 * @returns {Promise<Object>} An object containing the form values, error messages (if any), and a status message.
 */
export async function campaignSignupAction(_, formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");
  const pilgrimsCount = +formData.get("pilgrimsCount");
  const role = formData.get("role");
  const country = formData.get("country");

  const hajjReference = formData.getAll("hajjReference");
  const commercialRegistery = formData.getAll("commercialRegistery");

  let validInputs;
  if (country === "SA")
    validInputs = saudiCampaignSchemaSignup.safeParse({
      name,
      email,
      phone,
      password,
      confirmPassword,
      pilgrimsCount,
      role,
      country,
      hajjReference,
      commercialRegistery,
    });
  else
    validInputs = nonSaudiCampaignSchemaSignup.safeParse({
      name,
      email,
      phone,
      password,
      confirmPassword,
      pilgrimsCount,
      role,
      country,
      hajjReference,
    });

  if (!validInputs.success) {
    return {
      name,
      email,
      phone,
      password,
      confirmPassword,
      pilgrimsCount,
      role,
      country,

      hajjReference,
      commercialRegistery,

      error: z.treeifyError(validInputs.error).properties,
      message: "",
    };
  }

  if (validInputs.data.password !== validInputs.data.confirmPassword) {
    return {
      name,
      email,
      phone,
      password,
      confirmPassword,
      pilgrimsCount,
      role,
      country,

      hajjReference,
      commercialRegistery,

      error: {
        password: { errors: ["كلمة السر غير متطابقة"] },
        confirmPassword: { errors: ["كلمة السر غير متطابقة"] },
      },
      message: "",
    };
  }

  if (
    !validInputs.data.hajjReference.length ||
    (!validInputs?.data?.commercialRegistery?.length && country === "SA")
  ) {
    return {
      name,
      email,
      phone,
      password,
      confirmPassword,
      pilgrimsCount,
      role,
      country,

      hajjReference,
      commercialRegistery,

      error: {
        documents: { errors: ["برجاء رفع المستندات القانونية المطلوبة"] },
      },
      message: "",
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
    hajjReference: validInputs.data.hajjReference,
    commercialRegistery: validInputs.data.commercialRegistery,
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

      hajjReference,
      commercialRegistery,

      error: { message: resData.message },
      message: "",
    };
  }

  revalidatePath("/signup");

  return {
    name,
    email,
    phone,
    password,
    confirmPassword,
    pilgrimsCount,
    role,
    country,

    hajjReference,
    commercialRegistery,

    error: {},
    message: resData.message,
  };
}

const kitchenSupplierSchemaSignup = z.object({
  name: z
    .string()
    .min(5, "يجب أن يكون الإسم 5 أحرف علي الأقل")
    .max(16, "يجب ألا يتخطي الاسم 16 حرف"),
  email: z.email("أدخل الإميل بشكل صحيح"),
  phone: z
    .string()
    .regex(/^\d+$/, "يجب أن يكون الهاتف مكون من أرقام فقط!")
    .min(10, "يجب أن يكون الهاتف مكون من 10 رقم علي الأقل")
    .max(15, "يجب ألا يكون الهاتف أكبر من 15 رقم"),
  password: z.string().min(8, "كلمة المرور يجب أن تكون 8 خانات أو أطول").trim(),
  confirmPassword: z
    .string()
    .min(8, "كلمة المرور يجب أن تكون 8 خانات أو أطول")
    .trim(),
  role: z.string(),
  address: z.string().min(5, "هذا الحقل مطلوب"),
  workPermit: z.array(z.file()).min(1, "برجاء رفع المستندات القانونية"),
  commercialRegistery: z
    .array(z.file())
    .min(1, "برجاء رفع المستندات القانونية"),
});
export async function kitchenSupplierSignupAction(_, formData) {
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
      message: "",
    };
  }

  if (validInputs.data.password !== validInputs.data.confirmPassword) {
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

      error: {
        password: { errors: ["كلمة السر غير متطابقة"] },
        confirmPassword: { errors: ["كلمة السر غير متطابقة"] },
      },
      message: "",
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

      error: { message: resData.message },
      message: "",
    };
  }

  revalidatePath("/signup");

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

    error: {},
    message: resData.message,
  };
}

const charitySchemaSignup = z.object({
  name: z
    .string()
    .min(5, "يجب أن يكون الإسم 5 أحرف علي الأقل")
    .max(16, "يجب ألا يتخطي الاسم 16 حرف"),
  email: z.email("أدخل الإميل بشكل صحيح"),
  phone: z
    .string()
    .regex(/^\d+$/, "يجب أن يكون الهاتف مكون من أرقام فقط!")
    .min(10, "يجب أن يكون الهاتف مكون من 10 رقم علي الأقل")
    .max(15, "يجب ألا يكون الهاتف أكبر من 15 رقم"),
  password: z.string().min(8, "كلمة المرور يجب أن تكون 8 خانات أو أطول").trim(),
  confirmPassword: z
    .string()
    .min(8, "كلمة المرور يجب أن تكون 8 خانات أو أطول")
    .trim(),
  role: z.string(),
  address: z.string().min(1, "هذا الحقل مطلوب"),
  workPermit: z
    .array(z.file())
    .min(1, "برجاء لافع المستندات القانونية المطلوبة"),
});
export async function charitySignupAction(_, formData) {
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
      name,
      email,
      phone,
      password,
      confirmPassword,
      role,
      address,

      workPermit,

      error: z.treeifyError(validInputs.error).properties,
      message: "",
    };
  }

  if (validInputs.data.password !== validInputs.data.confirmPassword) {
    return {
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
      message: "",
    };
  }

  if (!validInputs.data.workPermit.length) {
    return {
      name,
      email,
      phone,
      password,
      confirmPassword,
      role,
      address,

      workPermit,

      error: {
        documents: { errors: ["برجاء رفع المستندات القانونية المطلوبة"] },
      },
      message: "",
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

      error: resData.error,
      message: "",
    };
  }

  revalidatePath("/signup");

  return {
    name,
    email,
    phone,
    password,
    confirmPassword,
    role,
    address,

    workPermit,

    error: {},
    message: resData.message,
  };
}

const campaignSchemaUpdate = z.object({
  name: z
    .string()
    .min(5, "يجب أن يكون الإسم 5 أحرف علي الأقل")
    .max(16, "يجب ألا يتخطي الاسم 16 حرف"),
  phone: z
    .string()
    .regex(/^\d+$/, "يجب أن يكون الهاتف مكون من أرقام فقط!")
    .min(10, "يجب أن يكون الهاتف مكون من 10 رقم علي الأقل")
    .max(15, "يجب ألا يكون الهاتف أكبر من 15 رقم"),
  pilgrimsCount: z.number().min(1, "يجب ان يكون العدد 1 علي الأقل"),
});
const adminSchemaUpdate = z.object({
  name: z
    .string()
    .min(5, "يجب أن يكون الإسم 5 أحرف علي الأقل")
    .max(16, "يجب ألا يتخطي الاسم 16 حرف"),
  phone: z
    .string()
    .regex(/^\d+$/, "يجب أن يكون الهاتف مكون من أرقام فقط!")
    .min(10, "يجب أن يكون الهاتف مكون من 10 رقم علي الأقل")
    .max(15, "يجب ألا يكون الهاتف أكبر من 15 رقم"),
});
const userSchemaUpdate = z.object({
  name: z
    .string()
    .min(5, "يجب أن يكون الإسم 5 أحرف علي الأقل")
    .max(16, "يجب ألا يتخطي الاسم 16 حرف"),
  phone: z
    .string()
    .regex(/^\d+$/, "يجب أن يكون الهاتف مكون من أرقام فقط!")
    .min(10, "يجب أن يكون الهاتف مكون من 10 رقم علي الأقل")
    .max(15, "يجب ألا يكون الهاتف أكبر من 15 رقم"),
  address: z.string().min(1, "هذا الحقل مطلوب"),
});
export async function updateUserInfoAction(_, formData) {
  const name = formData.get("name");
  const phone = formData.get("phone");
  const address = formData.get("address");
  const country = formData.get("country");
  const pilgrimsCount = +formData.get("pilgrimsCount");

  const role = formData.get("role").toLowerCase();

  let validInputs;

  if (role === "campaign")
    validInputs = campaignSchemaUpdate.safeParse({
      name,
      phone,
      country,
      pilgrimsCount,
    });
  else if (role === "admin")
    validInputs = adminSchemaUpdate.safeParse({
      name,
      phone,
    });
  else
    validInputs = userSchemaUpdate.safeParse({
      name,
      phone,
      address,
    });

  if (!validInputs.success) {
    return {
      name,
      phone,
      address,
      pilgrimsCount,
      country,
      // workPermit,

      error: z.treeifyError(validInputs.error).properties,
    };
  }

  const resData = await updateUserData(
    {
      name: validInputs.data.name,
      phone: validInputs.data.phone,
      address: validInputs.data.address,
      pilgrimsCount,
      country,
      // workPermit: validInputs.data.workPermit,
    },
    role
  );

  if (!resData.success) {
    return {
      name,
      phone,
      address,
      pilgrimsCount,
      country,
      // workPermit,

      error: { message: resData.message },
      // error: { message: resData.data.message },
    };
  }

  revalidatePath(`/${role}/profile`);

  return {
    name,
    phone,
    address,
    pilgrimsCount,
    country,

    error: {},
    message: resData.message,
  };
}

const campaignUpdateFilesSchema = z.object({
  hajjReference: z.array(z.file()).min(0),
  commercialRegistery: z.array(z.file()).min(0),
});
const charityUpdateFilesSchema = z.object({
  workPermit: z.array(z.file()).min(0),
});
const kitchenSupplierUpdateFilesSchema = z.object({
  workPermit: z.array(z.file()).min(0),
  commercialRegistery: z.array(z.file()).min(0),
});
export async function updateUserFilesAction(_, formData) {
  const role = formData.get("role");
  const country = formData.get("country");

  const hajjReference = formData.getAll("hajjReference");
  const commercialRegistery = formData.getAll("commercialRegistery");
  const workPermit = formData.getAll("workPermit");

  let validInputs;
  if (role === "Campaign") {
    validInputs = campaignUpdateFilesSchema.safeParse({
      hajjReference,
      commercialRegistery,
    });
  } else if (role === "Kitchen" || role === "Supplier") {
    validInputs = kitchenSupplierUpdateFilesSchema.safeParse({
      workPermit,
      commercialRegistery,
    });
  } else {
    validInputs = charityUpdateFilesSchema.safeParse({
      workPermit,
    });
  }

  if (!validInputs.success) {
    return {
      hajjReference,
      workPermit,
      commercialRegistery,

      error: "برجاء رفع المستندات القانونية المطلوبة بشكل صحيح",
      message: "",
    };
  }

  const newData = {};
  if (role === "Campaign") {
    newData.hajjReference = hajjReference;
    if (country === "SA") newData.commercialRegistery = commercialRegistery;
  } else if (role === "Charity") {
    newData.workPermit = workPermit;
  } else {
    newData.workPermit = workPermit;
    newData.commercialRegistery = commercialRegistery;
  }

  if (
    hajjReference.length + commercialRegistery.length + workPermit.length ===
    0
  ) {
    return {
      hajjReference,
      workPermit,
      commercialRegistery,

      error: "لم يتم رفع اي مستندات",
      message: "",
    };
  }

  const resData = await updateUserFiles(newData, role, country);

  if (!resData.success) {
    return {
      hajjReference,
      workPermit,
      commercialRegistery,

      error: resData.message,
    };
  }

  revalidatePath(`/${role}/profile/licenses`);

  return {
    hajjReference,
    workPermit,
    commercialRegistery,

    error: "",
    message: resData.message,
  };
}

const campaignUpdateProfilesSchema = z.object({
  name: z
    .string()
    .min(5, "يجب أن يكون الإسم 5 أحرف علي الأقل")
    .max(16, "يجب ألا يتخطي الاسم 16 حرف"),
  phone: z
    .string()
    .regex(/^\d+$/, "يجب أن يكون الهاتف مكون من أرقام فقط!")
    .min(10, "يجب أن يكون الهاتف مكون من 10 رقم علي الأقل")
    .max(15, "يجب ألا يكون الهاتف أكبر من 15 رقم"),
  pilgrimsCount: z.number().min(1, "يجب ان يكون العدد 1 علي الأقل"),

  commercialRegistery: z.array(z.file()).min(0),
});
export async function updateCampaignProfileAction(_, formData) {
  const name = formData.get("name");
  const phone = formData.get("phone");
  const country = formData.get("country");
  const pilgrimsCount = Number(formData.get("pilgrimsCount"));

  const isChangingToSaudi = Boolean(formData.get("isChangingToSaudi"));

  const commercialRegistery = formData.getAll("commercialRegistery");

  let validInputs;
  if (isChangingToSaudi)
    validInputs = campaignUpdateProfilesSchema.safeParse({
      name,
      phone,
      pilgrimsCount,

      commercialRegistery,
    });
  else
    validInputs = campaignSchemaUpdate.safeParse({
      name,
      phone,
      pilgrimsCount,
    });

  if (!validInputs.success) {
    return {
      name,
      phone,
      pilgrimsCount,
      country,
      commercialRegistery,

      error: z.treeifyError(validInputs.error).properties,
      message: "",
    };
  }

  const resData = await updateCampaignProfile(
    {
      name: validInputs.data.name,
      phone: validInputs.data.phone,
      pilgrimsCount,
      country,

      commercialRegistery: validInputs.data.commercialRegistery,
    },
    isChangingToSaudi
  );

  if (!resData.success) {
    return {
      name,
      phone,
      pilgrimsCount,

      error: { message: resData.message },
      message: "",
    };
  }

  revalidatePath("/campaign/profile");

  return {
    name,
    phone,
    pilgrimsCount,
    country,

    error: {},
    message: resData.message,
  };
}

const passwordSchema = z.object({
  oldPassword: z.string().min(8, "يجب أن تكون كلمة السر 8 حروف علي الأقل"),
  newPassword: z.string().min(8, "يجب أن تكون كلمة السر 8 حروف علي الأقل"),
});
export async function updateUserPasswordAction(_, formData) {
  const oldPassword = formData.get("oldPassword");
  const newPassword = formData.get("newPassword");

  const validInputs = passwordSchema.safeParse({
    oldPassword,
    newPassword,
  });

  if (!validInputs.success) {
    return {
      oldPassword,
      newPassword,

      error: z.treeifyError(validInputs.error).properties,
    };
  }

  const resData = await updateUserPassword(oldPassword, newPassword);

  if (!resData.success) {
    return {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",

      error: { message: resData.message },
    };
  }

  revalidatePath(`/*/profile`);

  return {
    oldPassword,
    newPassword,

    error: {},
    message: resData.message,
  };
}
