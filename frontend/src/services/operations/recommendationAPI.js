import { toast } from "react-hot-toast";
import { apiConnector } from "../apiConnector";
import { recommendationEndpoints } from "../apis";

const {
  GENERATE_RECOMMENDATIONS_API,
  GET_RECOMMENDATIONS_API,
  GET_ALL_RECOMMENDATIONS_API,
  MARK_MATERIAL_COMPLETED_API,
} = recommendationEndpoints;

// ================ Generate Personalized Recommendations ================
export async function generateRecommendations(token, courseId) {
  const toastId = toast.loading("Analyzing your performance and generating personalized recommendations...");
  try {
    const response = await apiConnector(
      "POST",
      GENERATE_RECOMMENDATIONS_API,
      { courseId },
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("GENERATE_RECOMMENDATIONS API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Personalized recommendations generated!");
    toast.dismiss(toastId);
    return response.data.data;
  } catch (error) {
    console.log("GENERATE_RECOMMENDATIONS API ERROR............", error);
    
    // Check for quota errors
    const errorMessage = error.response?.data?.message || error.message || "Failed to generate recommendations";
    const isQuotaError = errorMessage.toLowerCase().includes("quota") || 
                         error.response?.status === 503 ||
                         errorMessage.includes("OPENAI_QUOTA");
    
    if (isQuotaError) {
      toast.error(
        "AI Recommendations are temporarily unavailable due to API quota limits. Please try again later or contact support.",
        { duration: 6000 }
      );
    } else {
      toast.error(errorMessage);
    }
    
    toast.dismiss(toastId);
    throw error;
  }
}

// ================ Get Recommendations for Course ================
export async function getRecommendations(token, courseId) {
  try {
    const response = await apiConnector(
      "GET",
      `${GET_RECOMMENDATIONS_API}/${courseId}`,
      null,
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("GET_RECOMMENDATIONS API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  } catch (error) {
    console.log("GET_RECOMMENDATIONS API ERROR............", error);
    return null;
  }
}

// ================ Get All Recommendations ================
export async function getAllRecommendations(token) {
  try {
    const response = await apiConnector(
      "GET",
      GET_ALL_RECOMMENDATIONS_API,
      null,
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("GET_ALL_RECOMMENDATIONS API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  } catch (error) {
    console.log("GET_ALL_RECOMMENDATIONS API ERROR............", error);
    return [];
  }
}

// ================ Mark Material as Completed ================
export async function markMaterialCompleted(token, recommendationId, materialIndex) {
  try {
    const response = await apiConnector(
      "POST",
      MARK_MATERIAL_COMPLETED_API,
      {
        recommendationId,
        materialIndex,
      },
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("MARK_MATERIAL_COMPLETED API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return true;
  } catch (error) {
    console.log("MARK_MATERIAL_COMPLETED API ERROR............", error);
    return false;
  }
}

