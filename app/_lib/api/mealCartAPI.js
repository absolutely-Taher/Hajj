import { getCookies } from "../utils/cookies";
import axios from "./axios";

export async function getCampaignCart() {
  try {
    const token = await getCookies("token");

    const response = await axios.get("/meal-cart", {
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

export async function deleteCampaignCart() {
  try {
    const token = await getCookies("token");

    const response = await axios.delete("/meal-cart", {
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

export async function deleteMealFromCampaignCart(mealID) {
  try {
    const token = await getCookies("token");

    const response = await axios.patch(
      "/meal-cart",
      { mealId: mealID },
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

export async function addEditCampaignCart(newMeal) {
  try {
    const token = await getCookies("token");

    const response = await axios.post("/meal-cart", newMeal, {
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
