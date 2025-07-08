import { getCookies } from "../utils/cookies";
import axios from "./axios";

export async function getRequests(supplierId, searchParams = "") {
  try {
    const token = await getCookies("token");

    const response = await axios.get(
      `/product-suborder?supplierId=${supplierId}${searchParams}`,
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

export async function getRequest(requestId) {
  try {
    const token = await getCookies("token");

    const response = await axios.get(`/product-suborder/by-id/${requestId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return error?.response?.data || error;
  }
}

export async function updateProductRequestStatus(orderId) {
  try {
    const token = await getCookies("token");

    const response = await axios.patch(
      `/product-suborder/${orderId}`,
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
