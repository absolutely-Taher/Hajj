import { getCookies } from "../utils/cookies";
import axios from "./axios";

export async function paymentAPI(orderType, orderID) {
  try {
    const token = await getCookies("token");

    const response = await axios.post(
      "/payment",
      { orderType: orderType, orderId: orderID },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return error?.response?.data || error;
  }
}

export async function paymentToUserAPI(userID, amount) {
  try {
    const token = await getCookies("token");

    const response = await axios.post(
      "/payment/pay-to-user",
      { userId: userID, amount: amount },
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

export async function profitPercentAPI(profitPercent) {
  try {
    const token = await getCookies("token");

    const response = await axios.patch(
      "/system",
      { profitPercent: profitPercent },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return error?.response?.data || error;
  }
}
