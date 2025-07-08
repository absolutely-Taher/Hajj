import { getCookies } from "../utils/cookies";
import axios from "./axios";

export async function getKitchenCart() {
  try {
    const token = await getCookies("token");

    const response = await axios.get("/product-cart", {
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

export async function deleteKitchenCart() {
  try {
    const token = await getCookies("token");

    const response = await axios.delete("/product-cart", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return { message: error?.response?.data?.message || error?.message };
  }
}

export async function deleteProductFromKitchenCart(productID) {
  try {
    const token = await getCookies("token");

    const response = await axios.patch(
      "/product-cart",
      { productId: productID },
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

export async function addEditKitchenCart(newProduct) {
  try {
    const token = await getCookies("token");

    const response = await axios.post("/product-cart", newProduct, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return error?.response?.data || error;
  }
}
