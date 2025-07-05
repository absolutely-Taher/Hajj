"use server";

const { revalidatePath } = require("next/cache");

export async function revalidate(role) {
  await revalidatePath(`/${role.toLowerCase()}`);
}
