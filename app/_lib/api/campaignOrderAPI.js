import { getCookies } from "../utils/cookies";
import axios from "./axios";

export async function getAllOrders(searchParams = "") {
  try {
    const token = await getCookies("token");

    const response = await axios.get(`/meal-order?size=100&${searchParams}`, {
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

export async function getOrders(campaignId, searchParams = "") {
  try {
    const token = await getCookies("token");

    const response = await axios.get(
      `/meal-order?size=50&campaignId=${campaignId}${searchParams}`,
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

    const response = await axios.get(`/meal-order/${code}`, {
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

export async function createOrder(shippingAddressId, kitchenId) {
  try {
    const token = await getCookies("token");

    const response = await axios.post(
      "/meal-order",
      { shippingAddressId: shippingAddressId, kitchenId: kitchenId },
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
