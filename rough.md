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
Sure, pulling that together now. Here’s where things stand now. Done: built the JavaScript Playwright suite for login, sorting, cart, checkout, validation, and external links; configured environment-based credentials, saved authentication, browser context isolation, and test tags; merged the experiment branch into main; refactored tests to page objects, added a shared checkout form method, centralized shop data for tests nine through eleven. Verified all 14 tests pass. Pending: add reusable Playwright fixtures starting with LoginPage; review and simplify authentication setup; configure cross-browser coverage, GitHub Actions, and reporting; and rerun the full suite after those changes; plus the readme, GitHub prep, and interview prep.

Done
- Built the JavaScript Playwright suite covering login, sorting, cart, checkout, validation, and external links
- Configured environment-based credentials, saved authentication, browser context isolation, and test tags
- Merged the experiment branch into main and verified that main was the only local branch
- Refactored the tests to use page objects and a shared checkout form method
- Centralized product and customer data for TC09–TC11. All 14 tests passed after the change
Pending
- Add reusable Playwright fixtures, starting with LoginPage
- Review and simplify authentication setup
- Configure cross-browser coverage and GitHub Actions, improve reporting, and rerun the full suite after those changes
- Write the README and prepare the project for GitHub and interviews