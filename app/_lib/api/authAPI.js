import axios from "@/app/_lib/api/axios";
import { getCookies, setCookies } from "../utils/cookies";

export async function login(email, password) {
  try {
    const response = await axios.post("/auth/login", {
      email: email,
      password: password,
    });

    await setCookies("token", response.data.data.token);

    return response.data;
  } catch (error) {
    console.error("From Error login: ", error.message);

    return {
      error: { type: "server", message: error.message },
    };
  }
}

export async function signup(campaign) {
  try {
    const response = await axios.post("/campaign", {
      name: campaign.name,
      email: campaign.email,
      password: campaign.password,
      phone: campaign.phone,
      country: campaign.country,
      role: campaign.role,
      pilgrimsCount: campaign.pilgrimsCount,
      commercialRegisterImage: campaign.commercialRegisterImage,
      commercialRegisterFile: campaign.commercialRegisterFile,
      hajjReferenceImage: campaign.hajjReferenceImage,
      hajjReferenceFile: campaign.hajjReferenceFile,
    });

    console.log(response.data);

    await setCookies("token", response.data.data.token);

    return response.data;
  } catch (error) {
    console.error("From Error Signup: ", error);

    return error;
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

    console.log("From getUser: ", response.data);

    return response.data.data;
  } catch (error) {
    console.error(error.message);

    return {
      type: "server",
      error: error.message,
    };
  }
}
