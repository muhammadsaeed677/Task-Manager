import axiosInstance from "./axiosinstance";
import { API_PATH } from "./apipath";

export const uploadImage = async (file) => {
  try {
    const formData = new FormData();
    formData.append("ProfileImage", file); // "image" must match your backend field name

    const response = await axiosInstance.post(API_PATH.IMAGES.UPLOAD_IMAGE, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data; // e.g., return URL or success message
  } catch (error) {
    console.error("Error uploading image:", error);
    throw error;
  }
};
