import { toast } from "react-hot-toast";
import { apiConnector } from "../apiConnector";
import { quizEndpoints } from "../apis";

const {
  GENERATE_QUIZ_API,
  GET_QUIZZES_FOR_COURSE_API,
  GET_QUIZ_DETAILS_API,
  SUBMIT_QUIZ_API,
  GET_QUIZ_ATTEMPTS_API,
  GET_COURSE_QUIZ_ATTEMPTS_API,
  DELETE_QUIZ_API,
} = quizEndpoints;

// ================ Generate Quiz using AI ================
export async function generateQuiz(token, courseId, quizData) {
  const toastId = toast.loading("Generating quiz with AI...");
  try {
    const response = await apiConnector(
      "POST",
      GENERATE_QUIZ_API,
      {
        courseId,
        title: quizData.title,
        description: quizData.description,
        numQuestions: quizData.numQuestions || 5,
        difficulty: quizData.difficulty || "medium",
        timeLimit: quizData.timeLimit || 30,
      },
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("GENERATE_QUIZ API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Quiz generated successfully!");
    toast.dismiss(toastId);
    return response.data.data;
  } catch (error) {
    console.log("GENERATE_QUIZ API ERROR............", error);
    
    // Check for quota errors
    const errorMessage = error.response?.data?.message || error.message || "Failed to generate quiz";
    const isQuotaError = errorMessage.toLowerCase().includes("quota") || 
                         error.response?.status === 503 ||
                         errorMessage.includes("OPENAI_QUOTA");
    
    if (isQuotaError) {
      toast.error(
        "AI Quiz Generation is temporarily unavailable due to API quota limits. Please try again later or contact support.",
        { duration: 6000 }
      );
    } else {
      toast.error(errorMessage);
    }
    
    toast.dismiss(toastId);
    throw error;
  }
}

// ================ Get Quizzes for Course ================
export async function getQuizzesForCourse(token, courseId) {
  try {
    const response = await apiConnector(
      "GET",
      `${GET_QUIZZES_FOR_COURSE_API}/${courseId}`,
      null,
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("GET_QUIZZES_FOR_COURSE API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  } catch (error) {
    console.log("GET_QUIZZES_FOR_COURSE API ERROR............", error);
    toast.error(error.response?.data?.message || "Failed to fetch quizzes");
    return [];
  }
}

// ================ Get Quiz Details ================
export async function getQuizDetails(token, quizId) {
  try {
    const response = await apiConnector(
      "GET",
      `${GET_QUIZ_DETAILS_API}/${quizId}`,
      null,
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("GET_QUIZ_DETAILS API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  } catch (error) {
    console.log("GET_QUIZ_DETAILS API ERROR............", error);
    toast.error(error.response?.data?.message || "Failed to fetch quiz details");
    throw error;
  }
}

// ================ Submit Quiz Attempt ================
export async function submitQuizAttempt(token, quizId, answers, timeTaken) {
  const toastId = toast.loading("Submitting quiz...");
  try {
    const response = await apiConnector(
      "POST",
      SUBMIT_QUIZ_API,
      {
        quizId,
        answers,
        timeTaken,
      },
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("SUBMIT_QUIZ API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Quiz submitted successfully!");
    toast.dismiss(toastId);
    return response.data.data;
  } catch (error) {
    console.log("SUBMIT_QUIZ API ERROR............", error);
    toast.error(error.response?.data?.message || "Failed to submit quiz");
    toast.dismiss(toastId);
    throw error;
  }
}

// ================ Get Quiz Attempts ================
export async function getQuizAttempts(token, quizId) {
  try {
    const response = await apiConnector(
      "GET",
      `${GET_QUIZ_ATTEMPTS_API}/${quizId}/attempts`,
      null,
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("GET_QUIZ_ATTEMPTS API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  } catch (error) {
    console.log("GET_QUIZ_ATTEMPTS API ERROR............", error);
    return [];
  }
}

// ================ Get Course Quiz Attempts (Instructor/Admin) ================
export async function getCourseQuizAttempts(token, courseId) {
  try {
    const response = await apiConnector(
      "GET",
      `${GET_COURSE_QUIZ_ATTEMPTS_API}/${courseId}/attempts`,
      null,
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("GET_COURSE_QUIZ_ATTEMPTS API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  } catch (error) {
    console.log("GET_COURSE_QUIZ_ATTEMPTS API ERROR............", error);
    toast.error(error.response?.data?.message || "Failed to fetch quiz attempts");
    return [];
  }
}

// ================ Delete Quiz ================
export async function deleteQuiz(token, quizId) {
  const toastId = toast.loading("Deleting quiz...");
  try {
    const response = await apiConnector(
      "DELETE",
      `${DELETE_QUIZ_API}/${quizId}`,
      null,
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("DELETE_QUIZ API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Quiz deleted successfully!");
    toast.dismiss(toastId);
    return true;
  } catch (error) {
    console.log("DELETE_QUIZ API ERROR............", error);
    toast.error(error.response?.data?.message || "Failed to delete quiz");
    toast.dismiss(toastId);
    throw error;
  }
}

