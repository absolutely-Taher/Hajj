import { getCookies } from "../utils/cookies";
import axios from "./axios";

export async function paymentAPI(orderType, OrderId) {
  try {
    const token = await getCookies("token");

    const response = await axios.post(
      "/payment",
      { orderType: orderType, OrderId: OrderId },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error(error.response.data);

    return error.response.data;
  }
}
