import { getCookies } from "../utils/cookies";
import axios from "./axios";

export async function getKitchenProductCart() {
  try {
    const token = await getCookies("token");

    const response = await axios.get("/product-cart", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log(response.data);

    return response.data;
  } catch (error) {
    console.error(error.response.data.message);

    return { message: error.response.data.message };
  }
}

export async function deleteKitchenProductCart() {
  try {
    const token = await getCookies("token");

    const response = await axios.delete("/product-cart", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error(error.response.data);

    return { message: error.response.data.message };
  }
}

export async function deleteProductFromKitchenProductCart(productID) {
  try {
    const token = await getCookies("token");

    const response = await axios.delete("/product-cart", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error(error.response.data);

    return { message: error.response.data.message };
  }
}

export async function addEditKitchenProductCart(newAddress, addressID = "") {
  const isEditSession = Boolean(addressID);

  try {
    const token = await getCookies("token");

    let response;

    if (isEditSession)
      response = await axios.patch("/product-cart", newAddress, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
    else
      response = await axios.post("/product-cart", newAddress, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

    return response.data;
  } catch (error) {
    console.error(error.response.data);

    return error.response.data;
  }
}
