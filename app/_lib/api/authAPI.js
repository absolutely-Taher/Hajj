import { getCookies, setCookies } from "../utils/cookies";
import axios from "./axios";

export async function login(email, password) {
  try {
    const response = await axios.post("/auth/login", {
      email: email,
      password: password,
    });

    await setCookies("token", response.data.data.token);

    return response.data;
  } catch (error) {
    // console.error(
    //   error?.response?.data || error?.message || error
    // );

    return {
      error: {
        message:
          error?.response?.data?.message ||
          error?.response?.data ||
          error?.response ||
          error?.message ||
          error,
      },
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

    if (user.role === "Campaign" || user.role === "campaign") {
      formData.append("country", user.country);
      formData.append("pilgrimsCount", user.pilgrimsCount);
    } else {
      formData.append("address", user.address);
    }

    if (user.role === "Campaign" || user.role === "campaign") {
      const hajjReferenceFile = user.hajjReference.filter((file) =>
        file.type.includes("application")
      );
      const hajjReferenceImage = user.hajjReference.filter((file) =>
        file.type.includes("image")
      );

      hajjReferenceFile.forEach((file) => {
        formData.append("hajjReferenceFile", file);
      });
      hajjReferenceImage.forEach((file) => {
        formData.append("hajjReferenceImage", file);
      });

      if (user.country === "SA") {
        const commercialRegisterFile = user.commercialRegistery.filter((file) =>
          file.type.includes("application")
        );
        const commercialRegisterImage = user.commercialRegistery.filter(
          (file) => file.type.includes("image")
        );

        commercialRegisterFile.forEach((file) => {
          formData.append("commercialRegisterFile", file);
        });
        commercialRegisterImage.forEach((file) => {
          formData.append("commercialRegisterImage", file);
        });
      }
      // Just until the backend is fixed
      else {
        const commercialRegisterFile = user.hajjReference.filter((file) =>
          file.type.includes("application")
        );
        const commercialRegisterImage = user.hajjReference.filter((file) =>
          file.type.includes("image")
        );

        commercialRegisterFile.forEach((file) => {
          formData.append("commercialRegisterFile", file);
        });
        commercialRegisterImage.forEach((file) => {
          formData.append("commercialRegisterImage", file);
        });
      }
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

      workPermitFiles.forEach((file) => {
        formData.append("workPermitFile", file);
      });
      workPermitImages.forEach((file) => {
        formData.append("workPermitImage", file);
      });
      commercialRegisteryFiles.forEach((file) => {
        formData.append("commercialRegisterFile", file);
      });
      commercialRegisteryImages.forEach((file) => {
        formData.append("commercialRegisterImage", file);
      });
    } else if (user.role === "charity") {
      const workPermitFiles = user.workPermit.filter((file) =>
        file.type.includes("application")
      );
      const workPermitImages = user.workPermit.filter((file) =>
        file.type.includes("image")
      );

      workPermitFiles.forEach((file) => {
        formData.append("workPermitFile", file);
      });
      workPermitImages.forEach((file) => {
        formData.append("workPermitImage", file);
      });
    }

    const url = user.role.toLowerCase();

    const response = await axios.post(`/${url.toLowerCase()}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    await setCookies("token", response.data.data.token);

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data ?? error.message);

    return error?.response?.data ?? error.message;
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

    return { data: response.data.data, token: token };
  } catch (error) {
    // console.error(error?.response?.data?.message);

    return error?.response?.data?.message || error?.message;
  }
}

export async function updateUserData(newData, role) {
  try {
    const formData = new FormData();
    formData.append("name", newData.name);
    formData.append("phone", newData.phone);
    if (role !== "campaign" && role !== "admin")
      formData.append("address", newData.address);
    if (role === "campaign") {
      formData.append("country", newData.country);
      formData.append("pilgrimsCount", newData.pilgrimsCount);
    }

    const token = await getCookies("token");

    const response = await axios.patch(
      `/${role === "admin" ? "user" : role}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data || error?.message);

    return error?.response?.data || error;
  }
}

export async function updateUserFiles(newData, role, country) {
  try {
    const formData = new FormData();
    if (role === "Campaign") {
      const hajjReferenceFile = newData.hajjReference.filter((file) =>
        file.type.includes("application")
      );
      const hajjReferenceImage = newData.hajjReference.filter((file) =>
        file.type.includes("image")
      );
      hajjReferenceFile.forEach((file) => {
        formData.append("hajjReferenceFile", file);
      });
      hajjReferenceImage.forEach((file) => {
        formData.append("hajjReferenceImage", file);
      });

      if (country === "SA") {
        const commercialRegisterFile = newData.commercialRegistery.filter(
          (file) => file.type.includes("application")
        );
        const commercialRegisterImage = newData.commercialRegistery.filter(
          (file) => file.type.includes("image")
        );

        commercialRegisterFile.forEach((file) => {
          formData.append("commercialRegisterFile", file);
        });
        commercialRegisterImage.forEach((file) => {
          formData.append("commercialRegisterImage", file);
        });
      }
    } else if (role === "kitchen" || role === "Supplier") {
      const workPermitFiles = newData.workPermit.filter((file) =>
        file.type.includes("application")
      );
      const workPermitImages = newData.workPermit.filter((file) =>
        file.type.includes("image")
      );
      const commercialRegisteryFiles = newData.commercialRegistery.filter(
        (file) => file.type.includes("application")
      );
      const commercialRegisteryImages = newData.commercialRegistery.filter(
        (file) => file.type.includes("image")
      );

      workPermitFiles.forEach((file) => {
        formData.append("workPermitFile", file);
      });
      workPermitImages.forEach((file) => {
        formData.append("workPermitImage", file);
      });
      commercialRegisteryFiles.forEach((file) => {
        formData.append("commercialRegisterFile", file);
      });
      commercialRegisteryImages.forEach((file) => {
        formData.append("commercialRegisterImage", file);
      });
    } else {
      const workPermitFiles = newData.workPermit.filter((file) =>
        file.type.includes("application")
      );
      const workPermitImages = newData.workPermit.filter((file) =>
        file.type.includes("image")
      );

      workPermitFiles.forEach((file) => {
        formData.append("workPermitFiles", file);
      });
      workPermitImages.forEach((file) => {
        formData.append("workPermitImages", file);
      });
    }

    const token = await getCookies("token");

    const response = await axios.patch(`/${role}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data || error?.message);

    return error?.response?.data || error;
  }
}

export async function updateCampaignProfile(newData, isChangingToSaudi) {
  try {
    const formData = new FormData();
    if (isChangingToSaudi) {
      const commercialRegisterFile = newData.commercialRegistery.filter(
        (file) => file.type.includes("application")
      );
      const commercialRegisterImage = newData.commercialRegistery.filter(
        (file) => file.type.includes("image")
      );

      commercialRegisterFile.forEach((file) => {
        formData.append("commercialRegisterFile", file);
      });
      commercialRegisterImage.forEach((file) => {
        formData.append("commercialRegisterImage", file);
      });
    }

    formData.append("name", newData.name);
    formData.append("phone", newData.phone);
    formData.append("country", newData.country);
    formData.append("pilgrimsCount", newData.pilgrimsCount);

    const token = await getCookies("token");

    const response = await axios.patch("/campaign", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    // console.error(
    //   error?.response?.data || error?.response?.data || error?.response || error
    // );

    return error?.response?.data || error;
  }
}

export async function updateUserPassword(oldPassword, newPassword) {
  try {
    const token = await getCookies("token");

    const response = await axios.put(
      "/user",
      {
        oldPassword: oldPassword,
        newPassword: newPassword,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return error?.response?.data || error;
  }
}

/**
 * Request password reset by sending email
 * @param {string} email - User's email address
 * @returns {object} Response data
 */
export async function forgotPassword(email) {
  try {
    const response = await axios.post("/auth/forgot-password", {
      email: email,
    });

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return {
      error: {
        message: error?.response?.data?.message || error?.message,
      },
    };
  }
}

/**
 * Reset password using reset token
 * @param {string} token - Reset token from email
 * @param {string} password - New password
 * @returns {object} Response data
 */
export async function resetPassword(otp, password) {
  try {
    const response = await axios.post("/auth/reset-password", {
      otp: otp,
      password: password,
    });

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return {
      error: {
        message: error?.response?.data?.message || error?.message,
      },
    };
  }
}
