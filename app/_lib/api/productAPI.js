import { getCookies } from "../utils/cookies";
import axios from "./axios";

export async function getProducts(searchParams = "") {
  try {
    const response = await axios.get(`/product${searchParams}`);

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return { message: error?.response?.data?.message || error?.message };
  }
}

export async function getSupplierProducts(supplierID, searchParams = "") {
  try {
    const response = await axios.get(
      `/product?supplierId=${supplierID}&size=50${searchParams}`
    );

    const prods = response.data.data.filter((prod) => !prod.isDeleted);

    return { ...response.data, data: prods };
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return { message: error?.response?.data?.message || error?.message };
  }
}

export async function getProduct(id) {
  try {
    const response = await axios.get(`/product/${id}`);

    return response.data;
  } catch (error) {
    // console.error(error?.response?.data?.message || error?.message);

    return { message: error?.response?.data?.message || error?.message };
  }
}

export async function addProduct(product) {
  try {
    const formData = new FormData();
    formData.append("title", product.title);
    formData.append("desc", product.desc);
    formData.append("discount", product.discount);
    formData.append("price", product.price);
    formData.append("minimumOrderQuantity", product.minimumOrderQuantity);
    formData.append("stock", product.stock);
    product.images.forEach((image) => {
      formData.append("images", image);
    });

    const token = await getCookies("token");

    const response = await axios.post("/product", formData, {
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

export async function deleteProducts(productID) {
  try {
    const token = await getCookies("token");

    const response = await axios.delete(`/product/${productID}`, {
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

export async function editProduct(newProduct, productID) {
  try {
    const formData = new FormData();
    formData.append("title", newProduct.title);
    formData.append("desc", newProduct.desc);
    formData.append("discount", newProduct.discount);
    formData.append("price", newProduct.price);
    formData.append("minimumOrderQuantity", newProduct.minimumOrderQuantity);
    formData.append("stock", newProduct.stock);

    newProduct.newImages.forEach((image) => {
      formData.append("newImages", image);
    });
    newProduct.deletedImages.forEach((image) => {
      formData.append("deletedImagesIds", image);
    });

    const token = await getCookies("token");

    const response = await axios.patch(`/product/${productID}`, formData, {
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
