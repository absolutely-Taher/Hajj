import axios from "@/app/_lib/api/axios";
import { deleteCookies, getCookies, setCookies } from "../utils/cookies";

export async function login(email, password) {
  try {
    const response = await axios.post("/auth/login", {
      email: email,
      password: password,
    });

    await deleteCookies("token");

    await setCookies("token", response.data.data.token);

    return response.data;
  } catch (error) {
    console.error("From Error login: ", error.message);

    return {
      type: "server",
      error: error.message,
    };
  }
}

/**
 * This function gets the token from httponly cookies,
 * makes a get request via axios and returns the user object
 *
 * @returns object
 */
export async function getUser() {
  try {
    const token = await getCookies("token");

    const response = await axios.get("/user", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data.data;
  } catch (error) {
    console.error(error.message);

    return null;
  }
}
