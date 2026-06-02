import { toast } from "react-hot-toast";
import { apiConnector } from "../apiConnector";
import { assignmentEndpoints } from "../apis";

const {
  CREATE_ASSIGNMENT_API,
  GET_COURSE_ASSIGNMENTS_API,
  SUBMIT_ASSIGNMENT_API,
  GET_ASSIGNMENT_SUBMISSIONS_API,
  GRADE_SUBMISSION_API,
  DELETE_ASSIGNMENT_API,
} = assignmentEndpoints;

// Create Assignment (Instructor/Admin only)
export async function createAssignment(token, formData) {
  const toastId = toast.loading("Creating assignment...");
  try {
    const response = await apiConnector(
      "POST",
      CREATE_ASSIGNMENT_API,
      formData,
      {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      }
    );

    console.log("CREATE_ASSIGNMENT API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Assignment created successfully!");
    toast.dismiss(toastId);
    return response.data.data;
  } catch (error) {
    console.log("CREATE_ASSIGNMENT API ERROR............", error);
    toast.error(error.response?.data?.message || "Failed to create assignment");
    toast.dismiss(toastId);
    throw error;
  }
}

// Get Assignments for a Course (Instructor, Admin, and Students)
export async function getCourseAssignments(token, courseId) {
  try {
    const response = await apiConnector(
      "GET",
      `${GET_COURSE_ASSIGNMENTS_API}/${courseId}`,
      null,
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("GET_COURSE_ASSIGNMENTS API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  } catch (error) {
    console.log("GET_COURSE_ASSIGNMENTS API ERROR............", error);
    toast.error(error.response?.data?.message || "Failed to fetch assignments");
    return [];
  }
}

// Submit Assignment (Student only)
export async function submitAssignment(token, assignmentId, formData) {
  const toastId = toast.loading("Submitting assignment...");
  try {
    const response = await apiConnector(
      "POST",
      `${SUBMIT_ASSIGNMENT_API}/${assignmentId}/submit`,
      formData,
      {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      }
    );

    console.log("SUBMIT_ASSIGNMENT API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Assignment submitted successfully!");
    toast.dismiss(toastId);
    return response.data.data;
  } catch (error) {
    console.log("SUBMIT_ASSIGNMENT API ERROR............", error);
    toast.error(error.response?.data?.message || "Failed to submit assignment");
    toast.dismiss(toastId);
    throw error;
  }
}

// Get Assignment Submissions (Instructor/Admin only)
export async function getAssignmentSubmissions(token, assignmentId) {
  try {
    const response = await apiConnector(
      "GET",
      `${GET_ASSIGNMENT_SUBMISSIONS_API}/${assignmentId}/submissions`,
      null,
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("GET_ASSIGNMENT_SUBMISSIONS API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  } catch (error) {
    console.log("GET_ASSIGNMENT_SUBMISSIONS API ERROR............", error);
    return [];
  }
}

// Grade Submission (Instructor/Admin only)
export async function gradeSubmission(token, submissionId, marks, feedback) {
  const toastId = toast.loading("Grading submission...");
  try {
    const response = await apiConnector(
      "POST",
      `${GRADE_SUBMISSION_API}/${submissionId}/grade`,
      { marks, feedback },
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("GRADE_SUBMISSION API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Submission graded successfully!");
    toast.dismiss(toastId);
    return response.data.data;
  } catch (error) {
    console.log("GRADE_SUBMISSION API ERROR............", error);
    toast.error(error.response?.data?.message || "Failed to grade submission");
    toast.dismiss(toastId);
    throw error;
  }
}

// Delete Assignment (Instructor/Admin only)
export async function deleteAssignment(token, assignmentId) {
  const toastId = toast.loading("Deleting assignment...");
  try {
    const response = await apiConnector(
      "DELETE",
      `${DELETE_ASSIGNMENT_API}/${assignmentId}`,
      null,
      {
        Authorization: `Bearer ${token}`,
      }
    );

    console.log("DELETE_ASSIGNMENT API RESPONSE............", response);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    toast.success("Assignment deleted successfully!");
    toast.dismiss(toastId);
    return true;
  } catch (error) {
    console.log("DELETE_ASSIGNMENT API ERROR............", error);
    toast.error(error.response?.data?.message || "Failed to delete assignment");
    toast.dismiss(toastId);
    throw error;
  }
}
