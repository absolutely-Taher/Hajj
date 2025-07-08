import { getCookies } from "../utils/cookies";
import axios from "./axios";

export async function getSystemInfo() {
  try {
    const token = await getCookies("token");

    const response = await axios.get("/system", {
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

export async function getUserRequests(searchParams = "") {
  try {
    const token = await getCookies("token");

    const response = await axios.get(`/request${searchParams}`, {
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

export async function getUserRequest(requestID) {
  try {
    const token = await getCookies("token");

    const response = await axios.get(`/request/${requestID}`, {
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

export async function approveUserRequests(requestID) {
  try {
    const token = await getCookies("token");

    const response = await axios.post(
      `/request/${requestID}/approve`,
      {},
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

export async function rejectUserRequests(requestID, rejectionReason) {
  try {
    const token = await getCookies("token");

    const response = await axios.post(
      `/request/${requestID}/reject`,
      { rejectionReason: rejectionReason },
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

export async function getUsers(searchParams = "") {
  try {
    const token = await getCookies("token");

    const response = await axios.get(`/user/all${searchParams}`, {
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

export async function getUser(userID) {
  try {
    const token = await getCookies("token");

    const response = await axios.get(`/user/${userID}`, {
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

export async function addNote(itemID, itemType, note) {
  try {
    const token = await getCookies("token");

    const response = await axios.post(
      `/${itemType}/${itemID}/note`,
      { note: note },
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
