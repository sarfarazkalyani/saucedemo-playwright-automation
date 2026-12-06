Reduce to 10 Test cases
Successful login
Rejected login — data-driven for wrong password, locked account, and missing username
Inventory sorting in both directions
Add and remove a cart item
Successful checkout with total verification
Checkout requires a postal code
External link opens in a new tab
API order creation and retrieval
API rejects invalid order data — data-driven for missing items, invalid quantities, and unknown product
UI/API integration — order details, receipt, and cancellation

UI - 1,2,3,4,6,7,8,9,10,11,12
UI Setup - 5
API - 13,14,15,16,17,18,19
UI + API - 20,24
UI with network Interception - 21,22,23


Playwright Test Techniques Covered
1. Locator chaining
2. Text assertion - toHaveText()
3. Element count assertion - toHaveCount()
4. Negative visibility assertions - not.toBeVisible()


//====================================================================
SauceDemo Playwright Project — Progress Checkpoint
Date: 6 December 2026
Completed so far
- Created a Playwright automation framework using JavaScript.
- Configured baseURL and testIdAttribute.
- Implemented environment variables for login credentials.
- Created the reusable getCredentials() utility with validation.
- Automated positive and negative login scenarios.
- Implemented authentication storage state and browser context isolation.
- Automated product sorting, cart operations and checkout.
- Implemented price calculation and mandatory field validations.
- Implemented external website validation.
- Created invalid-login-data.js for data-driven testing.
- Grouped TC02–TC04 using a traditional JavaScript for loop.
- Implemented @smoke, @regression, @setup and @external tagging.
- Successfully executed all 14 tests before POM refactoring.
- Created the pages folder and login-page.js.
- Implemented the LoginPage class, constructor and reusable locators.
- Created the reusable asynchronous login() method.
- Successfully refactored TC01 and setup.js using POM.
- Removed duplicate credential validation.
- Centralized dotenv configuration in playwright.config.js.
- Successfully executed TC01 and the setup test after refactoring.
Pending tasks
- [ ] Refactor the TC02–TC04 data-driven loop using POM.
- [ ] Refactor TC05 using POM.
- [ ] Create page objects for the remaining application pages.
- [ ] Implement reusable custom fixtures.
- [ ] Review and simplify authentication setup.
- [ ] Verify the total test execution count.
- [ ] Configure cross-browser testing.
- [ ] Implement GitHub Actions CI/CD.
- [ ] Improve test reporting.
- [ ] Execute the complete regression suite after refactoring.
- [ ] Create a professional README.
- [ ] Prepare the project for GitHub and interviews.
Exact stopping point
File: test-cases.spec.js

Current task: Refactoring the TC02–TC04 for loop using LoginPage.