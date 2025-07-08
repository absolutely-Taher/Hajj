import { getCookies } from "../utils/cookies";
import axios from "./axios";

export async function getAddresses() {
  try {
    const token = await getCookies("token");

    const response = await axios.get("/address", {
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

export async function deleteAddress(addressID) {
  try {
    const token = await getCookies("token");

    const response = await axios.delete(`/address/${addressID}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data || error);

    return { message: error?.response?.data?.message || error?.message };
  }
}

export async function addEditAddress(newAddress, addressID = "") {
  const isEditSession = Boolean(addressID);

  try {
    const token = await getCookies("token");

    const test = { ...newAddress, country: "" };

    let response;

    if (isEditSession)
      response = await axios.patch(`/address/${addressID}`, test, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
    else
      response = await axios.post("/address", test, {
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
