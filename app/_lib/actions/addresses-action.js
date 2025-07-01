"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod/v4";
import { addEditAddress, deleteAddress } from "../api/addressAPI";

const schemaAddress = z.object({
  first_name: z.string().min(1, "هذا الحقل مطلوب"),
  last_name: z.string().min(1, "هذا الحقل مطلوب"),
  phone_number: z
    .string()
    .min(11, "رقم الهاتف غير صحيح")
    .max(11, "رقم الهاتف طويل جداً"),
  // .regex(/^05\d{8}$/, "رقم الهاتف يجب أن يبدأ بـ 05 ويتكون من 10 أرقام"),
  // building: z.string().min(1, "هذا الحقل مطلوب"),
  // apartment: z.string().min(1, "هذا الحقل مطلوب"),
  // floor: z.string().min(1, "هذا الحقل مطلوب"),
  street: z.string().min(1, "هذا الحقل مطلوب"),
  city: z.string().min(1, "هذا الحقل مطلوب"),
  state: z.string().min(1, "هذا الحقل مطلوب"),
  postal_code: z
    .string()
    .min(3, "الرمز البريدي غير صحيح")
    .max(12, "الرمز البريدي طويل جداً"),
});

export async function addEditAddressAction(_, formData) {
  const first_name = formData.get("first_name");
  const last_name = formData.get("last_name");
  const phone_number = formData.get("phone_number");
  // const apartment = formData.get("apartment");
  // const floor = formData.get("floor");
  // const building = formData.get("building");
  const street = formData.get("street");
  const city = formData.get("city");
  const state = formData.get("state");
  const postal_code = formData.get("postal_code");

  const addressID = formData.get("addressID");

  const validInputs = schemaAddress.safeParse({
    first_name,
    last_name,
    phone_number,
    // apartment,
    // floor,
    // building,
    street,
    city,
    state,
    postal_code,
  });

  if (!validInputs.success)
    return {
      first_name,
      last_name,
      phone_number,
      // apartment,
      // floor,
      // building,
      street,
      city,
      state,
      postal_code,

      error: z.treeifyError(validInputs.error).properties,
    };

  const resData = await addEditAddress(
    {
      first_name: validInputs.data.first_name,
      last_name: validInputs.data.last_name,
      phone_number: validInputs.data.phone_number,
      // apartment: validInputs.data.apartment,
      // floor: validInputs.data.floor,
      // building: validInputs.data.building,
      street: validInputs.data.street,
      city: validInputs.data.city,
      state: validInputs.data.state,
      postal_code: validInputs.data.postal_code,
    },
    addressID
  );

  if (!resData.success) {
    return {
      first_name,
      last_name,
      phone_number,
      // apartment,
      // floor,
      // building,
      street,
      city,
      state,
      postal_code,

      error: { message: resData.message },
    };
  }

  revalidatePath("/kitchen/profile/addresses");

  return {
    first_name: "",
    last_name: "",
    phone_number: "",
    // apartment: "",
    // floor: "",
    // building: "",
    street: "",
    city: "",
    state: "",
    postal_code: "",

    error: {},
    message: resData.message,
  };
}

export async function deleteAddressAction(addressID) {
  const resData = await deleteAddress(addressID);

  revalidatePath("/kitchen/profile/addresses");

  return {
    message: resData.message,
  };
}
