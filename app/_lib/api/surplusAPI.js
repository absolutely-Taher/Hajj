import { getCookies } from "../utils/cookies";
import axios from "./axios";

export async function getAllSurplus(searchParams = "") {
  try {
    const response = await axios.get(`/surplus${searchParams}`);

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return { message: error?.response?.data?.message || error?.message };
  }
}

export async function getUserSurplus(userID, searchParams = "") {
  try {
    const response = await axios.get(
      `/surplus?userId=${userID}&size=50${searchParams}`
    );

    const prods = response.data.data.filter((prod) => !prod.isDeleted);

    return { ...response.data, data: prods };
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return { message: error?.response?.data?.message || error?.message };
  }
}

export async function getSurplus(id) {
  try {
    const response = await axios.get(`/surplus/${id}`);

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return error?.response?.data || error;
  }
}

export async function addSurplus(surplus) {
  try {
    const formData = new FormData();
    formData.append("description", surplus.description);
    formData.append("title", surplus.title);
    surplus.images.forEach((image) => {
      formData.append("images", image);
    });

    const token = await getCookies("token");

    const response = await axios.post("/surplus", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return error?.response?.data || error;
  }
}

export async function deleteSurplus(surplusID) {
  try {
    const token = await getCookies("token");

    const response = await axios.delete(`/surplus/${surplusID}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return error?.response?.data || error;
  }
}

export async function editSurplus(newSurplus, surplusID) {
  try {
    const formData = new FormData();
    formData.append("title", newSurplus.title);
    formData.append("description", newSurplus.description);

    newSurplus.newImages.forEach((image) => {
      formData.append("newImages", image);
    });
    newSurplus.deletedImages.forEach((image) => {
      formData.append("deletedImagesIds", image);
    });

    const token = await getCookies("token");

    const response = await axios.patch(`/surplus/${surplusID}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return error?.response?.data || error;
  }
}

export async function updateSurplusRequestStatus(orderId) {
  try {
    const token = await getCookies("token");

    const response = await axios.patch(
      `/surplus-order/${orderId}`,
      {},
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
