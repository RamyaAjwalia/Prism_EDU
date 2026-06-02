// frontend/src/services/operations/categoryAPI.js

import { apiConnector } from "../apiConnector";
import { categories } from "../apis"; // or categoriesEndpoints if that’s what your apis.js exports
import { toast } from "react-hot-toast";

// ===================================================
// 🟢 ADD NEW CATEGORY
// ===================================================
export const addCategory = async (name, token) => {
  const toastId = toast.loading("Adding category...");
  try {
    const response = await apiConnector(
      "POST",
      categories.ADD_CATEGORY_API,
      { name },
      {
        Authorization: `Bearer ${token}`,
      }
    );

    if (!response?.data?.success) {
      throw new Error(response?.data?.message || "Could not create category");
    }

    toast.success("Category added successfully");
    return response?.data;
  } catch (error) {
    console.error("ADD CATEGORY ERROR:", error);
    const errorMessage = error?.response?.data?.message || error?.message || "Failed to add category";
    toast.error(errorMessage);
    return { success: false, message: errorMessage };
  } finally {
    toast.dismiss(toastId);
  }
};

