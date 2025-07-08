import { getCookies } from "../utils/cookies";
import axios from "./axios";

export async function getAllOrders(searchParams = "") {
  try {
    const token = await getCookies("token");

    const response = await axios.get(
      `/surplus-order?size=100&${searchParams}`,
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

export async function getOrders(charityId, searchParams = "") {
  try {
    const token = await getCookies("token");

    const response = await axios.get(
      `/surplus-order?charityId=${charityId}${searchParams}`,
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

export async function getDonatorOrders(userId, searchParams = "") {
  try {
    const token = await getCookies("token");

    const response = await axios.get(
      `/surplus-order?userId=${userId}${searchParams}`,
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

export async function getOrder(orderID) {
  try {
    const token = await getCookies("token");

    const response = await axios.get(`/surplus-order/${orderID}`, {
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

export async function getOrderByCode(orderCode) {
  try {
    const token = await getCookies("token");

    const response = await axios.get(`/surplus-order/by-code/${orderCode}`, {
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

export async function createOrder(shippingAddressId, surplusId) {
  try {
    const token = await getCookies("token");

    const response = await axios.post(
      "surplus-order",
      { shippingAddressId: shippingAddressId, surplusId: surplusId },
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
