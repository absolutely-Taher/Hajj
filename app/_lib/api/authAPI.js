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
    console.error("From Error login: ", error.response.data);

    return {
      error: { message: error.response.data.message },
    };
  }
}

export async function signup(user) {
  try {
    const formData = new FormData();
    formData.append("name", user.name);
    formData.append("email", user.email);
    formData.append("password", user.password);
    formData.append("phone", user.phone);
    formData.append("role", user.role);

    if (user.role === "Campaign") {
      formData.append("country", user.country);
      formData.append("pilgrimsCount", user.pilgrimsCount);
    } else {
      formData.append("address", user.address);
    }

    if (user.role === "Campaign") {
      const documentFiles = user.documents.filter((file) =>
        file.type.includes("application")
      );
      const documentImages = user.documents.filter((file) =>
        file.type.includes("image")
      );

      formData.append("commercialRegisterImage", documentImages[0]);
      formData.append("commercialRegisterFile", documentFiles[0]);
      formData.append("hajjReferenceImage", documentImages[0]);
      formData.append("hajjReferenceFile", documentFiles[0]);
    } else if (user.role === "kitchen" || user.role === "supplier") {
      const workPermitFiles = user.workPermit.filter((file) =>
        file.type.includes("application")
      );
      const workPermitImages = user.workPermit.filter((file) =>
        file.type.includes("image")
      );

      const commercialRegisteryFiles = user.commercialRegistery.filter((file) =>
        file.type.includes("application")
      );
      const commercialRegisteryImages = user.commercialRegistery.filter(
        (file) => file.type.includes("image")
      );

      formData.append("commercialRegisterImage", commercialRegisteryImages[0]);
      formData.append("commercialRegisterFile", commercialRegisteryFiles[0]);
      formData.append("workPermitImage", workPermitImages[0]);
      formData.append("workPermitFile", workPermitFiles[0]);
    } else if (user.role === "charity") {
      const workPermitFiles = user.workPermit.filter((file) =>
        file.type.includes("application")
      );
      const workPermitImages = user.workPermit.filter((file) =>
        file.type.includes("image")
      );

      formData.append("workPermitImage", workPermitImages[0]);
      formData.append("workPermitFile", workPermitFiles[0]);
    }

    const url =
      user.role === "kitchen"
        ? "Kitchen"
        : user.role[0].toUpperCase() + user.role.slice(1);

    const response = await axios.post(`/${url}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    await setCookies("token", response.data.data.token);

    return response.data;
  } catch (error) {
    console.error("From Error Signup: ", error.response.data);

    return error.response;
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

    // console.log("From getUser: ", response.data);

    return response.data.data;
  } catch (error) {
    console.error(error.message);

    return {
      type: "server",
      error: error.message,
    };
  }
}

export async function updateUserData(newData, role) {
  try {
    const formData = new FormData();
    formData.append("name", newData.name);
    formData.append("phone", newData.phone);
    formData.append("address", newData.address);

    const token = await getCookies("token");

    const response = await axios.patch(`/${role}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error(error.message);

    return error;
  }
}
