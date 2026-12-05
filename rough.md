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
UI wit network Interception - 21,22,23


## 6 December 2026

- Reviewed TC05–TC07 against the spec and confirmed the remaining fixes.
- Updated TC05’s Expected behavior and step 5 to match the saved-state path: `storagestate/TC05-user.json`.
- Added an explicit login redirect assertion to TC06’s fresh browser context and kept the sign-in error assertion.
- Added a Login button visibility assertion after logout in TC07. Confirmed in DevTools that Logout has the button role.
- Implemented TC08 in the authenticated test group and selected both price sort options directly from the dropdown.
- Read all displayed prices after each sort using the price test ID and converted the dollar-prefixed strings to numbers.
- Compared adjacent prices starting at index 1. The ascending check allows equal or higher prices and the descending check allows equal or lower prices.
- Ran the Playwright suite and confirmed all nine tests passed, including TC08.
Continue Sauce Demo from TC09, the backpack add-and-remove test, and our notes are in rough dot MD.