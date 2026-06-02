import pytest
import time
import socket
import requests
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager


@pytest.fixture(scope="module")
def driver():
    """Setup Chrome driver with options"""
    options = Options()
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--window-size=1280,800")
    options.add_argument("--disable-blink-features=AutomationControlled")
    options.add_experimental_option("excludeSwitches", ["enable-automation"])
    options.add_experimental_option('useAutomationExtension', False)
    
    service = Service(ChromeDriverManager().install())
    driver = webdriver.Chrome(service=service, options=options)
    yield driver
    driver.quit()


@pytest.fixture(scope="module")
def base_url():
    """Base URL for the application"""
    return "http://localhost:5173"


@pytest.fixture(scope="module", autouse=True)
def check_server_availability(base_url):
    """Check if the server is running before running tests"""
    try:
        response = requests.get(base_url, timeout=5)
        if response.status_code in [200, 404]:
            return True
    except (requests.exceptions.ConnectionError, requests.exceptions.Timeout, socket.gaierror):
        pass

    pytest.skip(
        f"\n{'='*70}\n"
        f"❌ SERVER NOT RUNNING!\n"
        f"{'='*70}\n"
        f"The application is not running on {base_url}\n"
        f"Start frontend and backend before running tests.\n"
        f"{'='*70}\n"
    )


@pytest.fixture
def test_credentials():
    """Student test account credentials"""
    return {
        "email": "student@gmail.com",
        "password": "123456"
    }


# ========================= LOGIN TEST =========================
def test_login_and_navigate_dashboard(driver, base_url, test_credentials):
    """Test login functionality and navigation to dashboard"""
    driver.get(f"{base_url}/login")
    WebDriverWait(driver, 10).until(EC.presence_of_element_located((By.NAME, "email")))

    driver.find_element(By.NAME, "email").send_keys(test_credentials["email"])
    driver.find_element(By.NAME, "password").send_keys(test_credentials["password"])
    driver.find_element(By.XPATH, "//button[@type='submit']").click()
    time.sleep(5)

    current_url = driver.current_url
    assert current_url != f"{base_url}/login", "❌ Login failed - still on login page"
    print("✅ Login successful")

    driver.get(f"{base_url}/dashboard/my-profile")
    time.sleep(2)
    assert "dashboard" in driver.current_url.lower(), "❌ Failed to navigate to dashboard"
    print("✅ Dashboard loaded successfully")


# ========================= VIEW COURSE FROM CATALOG (CATEGORY LEVEL) =========================
def test_view_course_from_catalog(driver, base_url, test_credentials):
    """Navigate catalog -> select 'Intelligent Systems' category -> open its course"""
    # Ensure logged in
    driver


