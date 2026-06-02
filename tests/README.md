# Selenium Test Suite for ASE-LMS

This directory contains automated end-to-end tests for the Learning Management System using Selenium WebDriver and pytest.

## Prerequisites

1. Python 3.8 or higher
2. Chrome browser installed
3. The LMS application running on `http://localhost:3000`

## Setup

1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

2. Update test credentials in `test_lms_functionality.py`:
   - Open `test_lms_functionality.py`
   - Update the `test_credentials` fixture with your test account email and password:
   ```python
   @pytest.fixture
   def test_credentials():
       return {
           "email": "your-test-email@example.com",
           "password": "YourTestPassword123!"
       }
   ```

3. Ensure your application is running:
   - Backend: `npm run backend` (usually on port 5000 or 4000)
   - Frontend: `npm run frontend` (usually on port 3000)

## Running Tests

### Run all tests:
```bash
pytest tests/test_lms_functionality.py -v
```

### Run a specific test:
```bash
pytest tests/test_lms_functionality.py::test_login_and_navigate_dashboard -v
```

### Run with detailed output:
```bash
pytest tests/test_lms_functionality.py -v -s
```

### Run with HTML report:
```bash
pytest tests/test_lms_functionality.py --html=report.html --self-contained-html
```

## Test Cases

1. **test_login_and_navigate_dashboard**: Tests user login and navigation to dashboard
2. **test_view_course_details**: Tests viewing course details page
3. **test_add_course_to_wishlist**: Tests adding a course to wishlist/cart
4. **test_view_enrolled_courses**: Tests viewing enrolled courses in dashboard
5. **test_course_search_and_navigation**: Tests course search and navigation
6. **test_login_validation**: Tests login form validation with invalid credentials

## Notes

- Tests use Chrome WebDriver (automatically managed by webdriver-manager)
- Tests include waits for elements to ensure stability
- Some tests may skip if prerequisites aren't met (e.g., no courses available)
- Update course IDs in tests if you have specific courses to test with
- Tests are designed to be independent and can run in any order

## Troubleshooting

1. **ChromeDriver issues**: The webdriver-manager should handle this automatically, but if you encounter issues, ensure Chrome is up to date.

2. **Element not found errors**: The selectors may need adjustment based on your UI. Check the actual HTML structure and update XPath selectors accordingly.

3. **Timeout errors**: Increase wait times if your application loads slowly, or check if the application is running correctly.

4. **Login failures**: Ensure your test credentials are correct and the test account exists in your database.

