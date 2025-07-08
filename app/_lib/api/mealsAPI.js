import { getCookies } from "../utils/cookies";
import axios from "./axios";

export async function getMeals(searchParams = "") {
  try {
    const response = await axios.get(`/meal${searchParams}`);

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return error?.response?.data || error;
  }
}

export async function getKitchenMeals(kitchenID, searchParams = "") {
  try {
    const response = await axios.get(
      `/meal?kitchenId=${kitchenID}${searchParams}`
    );

    const prods = response.data.data.filter((prod) => !prod.isDeleted);

    return { ...response.data, data: prods };
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return error?.response?.data || error;
  }
}

export async function getMeal(id) {
  try {
    const response = await axios.get(`/meal/${id}`);

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return error?.response?.data || error;
  }
}

export async function addMeal(meal) {
  try {
    const formData = new FormData();
    formData.append("title", meal.title);
    formData.append("desc", meal.desc);
    formData.append("discount", meal.discount);
    formData.append("price", meal.price);
    formData.append("minimumOrderQuantity", meal.minimumOrderQuantity);
    formData.append("stock", meal.stock);
    meal.images.forEach((image) => {
      formData.append("images", image);
    });
    meal.tags.forEach((tag) => {
      formData.append("tags", tag);
    });

    const token = await getCookies("token");

    const response = await axios.post("/meal", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return error?.response?.data || error;
  }
}

export async function deleteMeal(mealID) {
  try {
    const token = await getCookies("token");

    const response = await axios.delete(`/meal/${mealID}`, {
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

export async function editMeal(newMeal, mealID) {
  try {
    const formData = new FormData();
    formData.append("title", newMeal.title);
    formData.append("desc", newMeal.desc);
    formData.append("discount", newMeal.discount);
    formData.append("price", newMeal.price);
    formData.append("minimumOrderQuantity", newMeal.minimumOrderQuantity);
    formData.append("stock", newMeal.stock);

    newMeal.newImages.forEach((image) => {
      formData.append("newImages", image);
    });
    newMeal.deletedImages.forEach((image) => {
      formData.append("deletedImagesIds", image);
    });
    newMeal.tags.forEach((tag) => {
      formData.append("tags", tag);
    });

    const token = await getCookies("token");

    const response = await axios.patch(`/meal/${mealID}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return error?.response?.data || error;
  }
}

export async function getMealsOrders() {
  try {
    const token = await getCookies("token");

    const response = await axios.get("/meal-order", {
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

export async function getMealsOrder(orderCode) {
  try {
    const token = await getCookies("token");

    const response = await axios.get(`/meal-order/${orderCode}`, {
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

export async function getMealsOrdersByKitchenId(kitchenId) {
  try {
    const token = await getCookies("token");

    const response = await axios.get(`/meal-order?kitchenId=${kitchenId}`, {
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

export async function getMealsOrdersByCampaignId(campaignId) {
  try {
    const token = await getCookies("token");

    const response = await axios.get(`/meal-order?campaignId=${campaignId}`, {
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
