import { getCookies } from "../utils/cookies";
import axios from "./axios";

export async function getAllOrders(searchParams = "") {
  try {
    const token = await getCookies("token");

    const response = await axios.get(
      `/product-order?size=100&${searchParams}`,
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

export async function getOrders(kitchenId, searchParams = "") {
  try {
    const token = await getCookies("token");

    const response = await axios.get(
      `/product-order?size=50&kitchenId=${kitchenId}${searchParams}`,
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

export async function getOrderByCode(code) {
  try {
    const token = await getCookies("token");

    const response = await axios.get(`/product-order/by-code/${code}`, {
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

export async function createOrder(shippingAddressId) {
  try {
    const token = await getCookies("token");

    const response = await axios.post(
      "product-order",
      { shippingAddressId: shippingAddressId },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message); //

    return error?.response?.data || error;
  }
}

export async function updateMealRequestStatus(orderId) {
  try {
    const token = await getCookies("token");

    const response = await axios.patch(
      "/meal-order",
      { orderId: orderId },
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
