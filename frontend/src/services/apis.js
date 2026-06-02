// frontend/src/services/api.js
import axios from "axios";

// ✅ Load backend base URL from .env
// Example: http://localhost:5000/api/v1
const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000/api/v1";

// -------------------------------------------
// 🔐 AUTH ENDPOINTS
// -------------------------------------------
export const endpoints = {
  SENDOTP_API: `${BASE_URL}/auth/sendotp`,
  SIGNUP_API: `${BASE_URL}/auth/signup`,
  LOGIN_API: `${BASE_URL}/auth/login`,
  RESETPASSTOKEN_API: `${BASE_URL}/auth/reset-password-token`,
  RESETPASSWORD_API: `${BASE_URL}/auth/reset-password`,
};

// -------------------------------------------
// 👤 PROFILE ENDPOINTS
// -------------------------------------------
export const profileEndpoints = {
  GET_USER_DETAILS_API: `${BASE_URL}/profile/getUserDetails`,
  GET_USER_ENROLLED_COURSES_API: `${BASE_URL}/profile/getEnrolledCourses`,
  GET_INSTRUCTOR_DATA_API: `${BASE_URL}/profile/instructorDashboard`,
};

// -------------------------------------------
// 🎓 STUDENT ENDPOINTS
// -------------------------------------------
export const studentEndpoints = {
  COURSE_ENROLL_API: `${BASE_URL}/enrollment/enroll`,
  COURSE_DROP_API: `${BASE_URL}/enrollment/drop`,
  COURSE_PAYMENT_API: `${BASE_URL}/payment/capturePayment`,
  COURSE_VERIFY_API: `${BASE_URL}/payment/verifyPayment`,
  SEND_PAYMENT_SUCCESS_EMAIL_API: `${BASE_URL}/payment/sendPaymentSuccessEmail`,
};

// -------------------------------------------
// 📚 COURSE ENDPOINTS
// -------------------------------------------
export const courseEndpoints = {
  GET_ALL_COURSE_API: `${BASE_URL}/course/getAllCourses`,
  COURSE_DETAILS_API: `${BASE_URL}/course/getCourseDetails`,
  EDIT_COURSE_API: `${BASE_URL}/course/editCourse`,
  COURSE_CATEGORIES_API: `${BASE_URL}/course/showAllCategories`,
  CREATE_COURSE_API: `${BASE_URL}/course/createCourse`,
  CREATE_SECTION_API: `${BASE_URL}/course/addSection`,
  CREATE_SUBSECTION_API: `${BASE_URL}/course/addSubSection`,
  UPDATE_SECTION_API: `${BASE_URL}/course/updateSection`,
  UPDATE_SUBSECTION_API: `${BASE_URL}/course/updateSubSection`,
  GET_ALL_INSTRUCTOR_COURSES_API: `${BASE_URL}/course/getInstructorCourses`,
  DELETE_SECTION_API: `${BASE_URL}/course/deleteSection`,
  DELETE_SUBSECTION_API: `${BASE_URL}/course/deleteSubSection`,
  DELETE_COURSE_API: `${BASE_URL}/course/deleteCourse`,
  GET_FULL_COURSE_DETAILS_AUTHENTICATED: `${BASE_URL}/course/getFullCourseDetails`,
  LECTURE_COMPLETION_API: `${BASE_URL}/course/updateCourseProgress`,
  CREATE_RATING_API: `${BASE_URL}/course/createRating`,
};

// -------------------------------------------
// ⭐ RATINGS AND REVIEWS
// -------------------------------------------
export const ratingsEndpoints = {
  REVIEWS_DETAILS_API: `${BASE_URL}/course/getReviews`,
};

// -------------------------------------------
// 🗂️ CATEGORIES
// -------------------------------------------
export const categories = {
  CATEGORIES_API: `${BASE_URL}/course/showAllCategories`,
  ADD_CATEGORY_API: `${BASE_URL}/category/addCategory`,
};

// -------------------------------------------
// 🧭 CATALOG PAGE
// -------------------------------------------
export const catalogData = {
  CATALOGPAGEDATA_API: `${BASE_URL}/course/getCategoryPageDetails`,
};

// -------------------------------------------
// 📞 CONTACT US
// -------------------------------------------
export const contactusEndpoint = {
  CONTACT_US_API: `${BASE_URL}/reach/contact`,
};

// -------------------------------------------
// ⚙️ SETTINGS
// -------------------------------------------
export const settingsEndpoints = {
  UPDATE_DISPLAY_PICTURE_API: `${BASE_URL}/profile/updateUserProfileImage`,
  UPDATE_PROFILE_API: `${BASE_URL}/profile/updateProfile`,
  CHANGE_PASSWORD_API: `${BASE_URL}/auth/changepassword`,
  DELETE_PROFILE_API: `${BASE_URL}/profile/deleteProfile`,
};

// -------------------------------------------
// 📝 QUIZ ENDPOINTS
// -------------------------------------------
export const quizEndpoints = {
  GENERATE_QUIZ_API: `${BASE_URL}/quiz/generate`,
  GET_QUIZZES_FOR_COURSE_API: `${BASE_URL}/quiz/course`,
  GET_QUIZ_DETAILS_API: `${BASE_URL}/quiz`,
  SUBMIT_QUIZ_API: `${BASE_URL}/quiz/submit`,
  GET_QUIZ_ATTEMPTS_API: `${BASE_URL}/quiz`,
  GET_COURSE_QUIZ_ATTEMPTS_API: `${BASE_URL}/quiz/course`,
  DELETE_QUIZ_API: `${BASE_URL}/quiz`,
};

// -------------------------------------------
// 🎯 RECOMMENDATION ENDPOINTS
// -------------------------------------------
export const recommendationEndpoints = {
  GENERATE_RECOMMENDATIONS_API: `${BASE_URL}/recommendations/generate`,
  GET_RECOMMENDATIONS_API: `${BASE_URL}/recommendations/course`,
  GET_ALL_RECOMMENDATIONS_API: `${BASE_URL}/recommendations/all`,
  MARK_MATERIAL_COMPLETED_API: `${BASE_URL}/recommendations/complete`,
};

// -------------------------------------------
// 📝 ASSIGNMENT ENDPOINTS
// -------------------------------------------
export const assignmentEndpoints = {
  CREATE_ASSIGNMENT_API: `${BASE_URL}/assignment/create`,
  GET_COURSE_ASSIGNMENTS_API: `${BASE_URL}/assignment/course`,
  SUBMIT_ASSIGNMENT_API: `${BASE_URL}/assignment`,
  GET_ASSIGNMENT_SUBMISSIONS_API: `${BASE_URL}/assignment`,
  GRADE_SUBMISSION_API: `${BASE_URL}/assignment/submission`,
  DELETE_ASSIGNMENT_API: `${BASE_URL}/assignment`,
};

// -------------------------------------------
// ⚙️ AXIOS INSTANCE
// -------------------------------------------
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // keeps cookies if backend uses them
});

// ✅ Log every request for debugging
axiosInstance.interceptors.request.use((config) => {
  console.log(`📡 ${config.method?.toUpperCase()} → ${config.baseURL}${config.url}`);
  return config;
});

export default axiosInstance;
