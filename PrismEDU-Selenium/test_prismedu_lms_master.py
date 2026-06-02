"""
MASTER SELENIUM AUTOMATION FILE
PrismEDU LMS – Full End-to-End UI Test Suite
Author: Ramya Ajwalia
Course: ASE – Advanced Software Engineering
Framework: Selenium + PyTest
Browser: Chrome
"""

import time
import pytest
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


BASE_URL = "http://localhost:5173"


# -----------------------------------------------------------
# FIXTURE: Setup WebDriver
# -----------------------------------------------------------
@pytest.fixture(scope="class")
def setup(request):
    options = Options()
    options.add_argument("--start-maximized")
    driver = webdriver.Chrome(options=options)
    driver.implicitly_wait(10)
    request.cls.driver = driver
    yield
    driver.quit()


# -----------------------------------------------------------
# HELPER FUNCTIONS
# -----------------------------------------------------------
class Helpers:

    @staticmethod
    def wait_click(driver, selector):
        WebDriverWait(driver, 20).until(
            EC.element_to_be_clickable((By.CSS_SELECTOR, selector))
        ).click()

    @staticmethod
    def wait_send_keys(driver, selector, text):
        WebDriverWait(driver, 20).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, selector))
        ).send_keys(text)

    @staticmethod
    def assert_text_present(driver, text):
        assert text.lower() in driver.page_source.lower()


# -----------------------------------------------------------
# TEST SUITE CLASS 
# -----------------------------------------------------------
@pytest.mark.usefixtures("setup")
class TestPrismEDUFullSuite:

    # -------------------------------------------------------
    # 1. AUTHENTICATION TEST CASES
    # -------------------------------------------------------
    def test_TC_AUTH_001_signup_valid(self):
        self.driver.get(BASE_URL)
        Helpers.wait_click(self.driver, "a[href='/signup']")

        Helpers.wait_send_keys(self.driver, "#firstName", "John")
        Helpers.wait_send_keys(self.driver, "#lastName", "Doe")
        Helpers.wait_send_keys(self.driver, "#email", "john.doe@test.com")
        Helpers.wait_send_keys(self.driver, "#password", "Test@123")
        Helpers.wait_send_keys(self.driver, "#confirmPassword", "Test@123")

        Helpers.wait_click(self.driver, "button#createAccount")
        Helpers.assert_text_present(self.driver, "Verify Email")

    def test_TC_AUTH_005_login_valid(self):
        self.driver.get(BASE_URL + "/login")
        Helpers.wait_send_keys(self.driver, "#email", "test@test.com")
        Helpers.wait_send_keys(self.driver, "#password", "Test@123")
        Helpers.wait_click(self.driver, "button#loginButton")
        Helpers.assert_text_present(self.driver, "Dashboard")

    def test_TC_AUTH_006_login_invalid(self):
        self.driver.get(BASE_URL + "/login")
        Helpers.wait_send_keys(self.driver, "#email", "wrong@test.com")
        Helpers.wait_send_keys(self.driver, "#password", "WrongPass123")
        Helpers.wait_click(self.driver, "button#loginButton")
        Helpers.assert_text_present(self.driver, "Invalid email or password")

    def test_TC_AUTH_012_logout(self):
        self.driver.get(BASE_URL + "/dashboard")
        Helpers.wait_click(self.driver, "#userAvatar")
        Helpers.wait_click(self.driver, "#logoutButton")
        Helpers.assert_text_present(self.driver, "Login")

    # -------------------------------------------------------
    # 2. HOMEPAGE TEST CASES
    # -------------------------------------------------------
    def test_TC_HOME_001_homepage_load(self):
        self.driver.get(BASE_URL)
        Helpers.assert_text_present(self.driver, "Popular Courses")
        Helpers.assert_text_present(self.driver, "AI Features")

    def test_TC_HOME_002_navbar_links(self):
        self.driver.get(BASE_URL)
        Helpers.wait_click(self.driver, "a[href='/about']")
        Helpers.assert_text_present(self.driver, "About")

    # -------------------------------------------------------
    # 3. CATALOG TEST CASES
    # -------------------------------------------------------
    def test_TC_CATALOG_001_view_all_courses(self):
        self.driver.get(BASE_URL + "/catalog")
        Helpers.assert_text_present(self.driver, "Courses")

    def test_TC_CATALOG_003_search_course(self):
        self.driver.get(BASE_URL + "/catalog")
        Helpers.wait_send_keys(self.driver, "#searchBox", "python")
        Helpers.wait_click(self.driver, "#searchButton")
        Helpers.assert_text_present(self.driver, "python")

    # -------------------------------------------------------
    # 4. STUDENT DASHBOARD TEST CASES
    # -------------------------------------------------------
    def test_TC_STUDENT_001_dashboard_access(self):
        self.driver.get(BASE_URL + "/dashboard")
        Helpers.assert_text_present(self.driver, "My Profile")

    def test_TC_STUDENT_002_view_enrolled_courses(self):
        self.driver.get(BASE_URL + "/dashboard/enrolled-courses")
        Helpers.assert_text_present(self.driver, "Enrolled Courses")

    # -------------------------------------------------------
    # 5. INSTRUCTOR DASHBOARD TEST CASES
    # -------------------------------------------------------
    def test_TC_INSTRUCTOR_001_instructor_dashboard(self):
        self.driver.get(BASE_URL + "/dashboard")
        Helpers.assert_text_present(self.driver, "Add Course")

    def test_TC_INSTRUCTOR_002_create_course(self):
        self.driver.get(BASE_URL + "/dashboard/add-course")
        Helpers.wait_send_keys(self.driver, "#courseName", "Selenium Basics")
        Helpers.wait_send_keys(self.driver, "#description", "Automation course")
        Helpers.wait_click(self.driver, "#saveCourse")
        Helpers.assert_text_present(self.driver, "Draft")

    # -------------------------------------------------------
    # 6. COURSE VIEWING TEST CASES
    # -------------------------------------------------------
    def test_TC_VIEW_001_access_course_content(self):
        self.driver.get(BASE_URL + "/view-course/1/section/1/sub-section/1")
        Helpers.assert_text_present(self.driver, "Course Content")

    # -------------------------------------------------------
    # 7. QUIZ TEST CASES
    # -------------------------------------------------------
    def test_TC_QUIZ_003_take_quiz(self):
        self.driver.get(BASE_URL + "/view-course/1/quizzes")
        Helpers.wait_click(self.driver, ".takeQuizBtn")
        Helpers.assert_text_present(self.driver, "Submit Quiz")

    # -------------------------------------------------------
    # 8. ASSIGNMENT TEST CASES
    # -------------------------------------------------------
    def test_TC_ASSIGN_001_view_assignments(self):
        self.driver.get(BASE_URL + "/view-course/1/assignments")
        Helpers.assert_text_present(self.driver, "Assignments")

    # -------------------------------------------------------
    # 9. REVIEW TEST CASES
    # -------------------------------------------------------
    def test_TC_REVIEW_001_submit_review(self):
        self.driver.get(BASE_URL + "/courses/1")
        Helpers.wait_click(self.driver, "#writeReviewBtn")
        Helpers.wait_send_keys(self.driver, "#reviewText", "Great course!")
        Helpers.wait_click(self.driver, "#submitReview")
        Helpers.assert_text_present(self.driver, "Review submitted")

    # -------------------------------------------------------
    # 10. PROFILE TEST CASES
    # -------------------------------------------------------
    def test_TC_PROFILE_001_view_profile(self):
        self.driver.get(BASE_URL + "/dashboard/my-profile")
        Helpers.assert_text_present(self.driver, "Email")

    # -------------------------------------------------------
    # 11. ERROR HANDLING – 404
    # -------------------------------------------------------
    def test_TC_ERROR_001_404(self):
        self.driver.get(BASE_URL + "/invalid-page-123")
        Helpers.assert_text_present(self.driver, "404")

    # -------------------------------------------------------
    # 12. RESPONSIVE TEST CASES – mobile
    # -------------------------------------------------------
    def test_TC_RESP_001_mobile_home(self):
        self.driver.set_window_size(375, 700)
        self.driver.get(BASE_URL)
        Helpers.assert_text_present(self.driver, "Popular Courses")
        self.driver.set_window_size(1920, 1080)  # reset


