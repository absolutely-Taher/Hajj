import { getCookies } from "../utils/cookies";
import axios from "./axios";

export async function getOrders(charityId, searchParams = "") {
  try {
    const token = await getCookies("token");

    const response = await axios.get(
      `/surplus-order?size=50&charityId=${charityId}${searchParams}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error(error.response.data.message);

    return error.response.data;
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
    console.error(error.response.data.message);

    return error.response.data;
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
    console.error(error.response.data.message);

    return error.response.data;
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
    console.error(error.response.data.message); //

    return error.response.data;
  }
}

// export async function addProduct(product) {
//   try {
//     const formData = new FormData();
//     formData.append("title", product.title);
//     formData.append("desc", product.desc);
//     formData.append("discount", product.discount);
//     formData.append("price", product.price);
//     formData.append("minimumOrderQuantity", product.minimumOrderQuantity);
//     formData.append("stock", product.stock);
//     product.images.forEach((image) => {
//       formData.append("images", image);
//     });

//     const token = await getCookies("token");

//     const response = await axios.post("/product", formData, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "multipart/form-data",
//       },
//     });

//     return response.data;
//   } catch (error) {
//     console.error(error.response);

//     return error.response.data;
//   }
// }

// export async function deleteProducts(productID) {
//   try {
//     const token = await getCookies("token");

//     const response = await axios.delete(`/product/${productID}`, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     return response.data;
//   } catch (error) {
//     console.error(error.response.data);

//     return { message: error.response.data.message };
//   }
// }

// export async function editProduct(newProduct, productID) {
//   try {
//     const formData = new FormData();
//     formData.append("title", newProduct.title);
//     formData.append("desc", newProduct.desc);
//     formData.append("discount", newProduct.discount);
//     formData.append("price", newProduct.price);
//     formData.append("minimumOrderQuantity", newProduct.minimumOrderQuantity);
//     formData.append("stock", newProduct.stock);

//     newProduct.newImages.forEach((image) => {
//       formData.append("newImages", image);
//     });
//     // newProduct.oldImages.forEach((image) => {
//     //   formData.append("updatedImages", image.public_id);
//     // });
//     newProduct.deletedImages.forEach((image) => {
//       formData.append("deletedImagesIds", image.public_id);
//     });

//     const token = await getCookies("token");

//     const response = await axios.patch(`/product/${productID}`, formData, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "multipart/form-data",
//       },
//     });

//     return response.data;
//   } catch (error) {
//     console.error(error.response);

//     return error.response.data;
//   }
// }
