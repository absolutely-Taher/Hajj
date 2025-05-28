import { cookies } from "next/headers";

export async function setCookies(name, value) {
  const cookieStore = await cookies();

  await deleteCookies(name);

  cookieStore.set(name, value, {
    httpOnly: true,
    secure: true,
    path: "/",
    expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // Week
  });
}

export async function getCookies(name) {
  const cookieStore = await cookies();
  const token = cookieStore.get(name);

  if (!token) throw new Error("انتهت مهلة تسجيل الدخول");

  return token.value;
}

export async function deleteCookies(name) {
  const cookieStore = await cookies();
  cookieStore.delete(name);
}
