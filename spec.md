# Sauce Demo Test Specification

This specification is an overview for implementing the cases directly with JavaScript and Playwright. Use appropriate Playwright locators for page fields, buttons, links, messages, and product or order details; exact selectors are intentionally left to implementation.

## URLs and setup

- Sauce Demo storefront: https://www.saucedemo.com/
- Companion Orders app and API: http://127.0.0.1:4317. JSON money values are in cents.
- Use the standard demo account for successful authentication and the stated test data for the other cases.
- Authenticated storefront cases use a saved signed-in browser state. The guest-context case must use a separate context with no saved state.
- Orders tests use a unique order per test and clean it up afterward.

## Test Sections

1. Authentication and session — TC01–TC07
2. Inventory and cart — TC08–TC09
3. Checkout — TC10–TC11
4. External link — TC12
5. Orders API — TC13–TC19
6. Orders browser and API integration — TC20
7. Orders network behavior — TC21–TC24

## Test Cases

### TC01 - Standard user login reaches inventory

**Intention:** Confirm that a valid user can sign in and reach the inventory.

**Expected behavior:** The inventory page opens and its Products heading is visible.

**Steps:**
1. Navigate to https://www.saucedemo.com/.
2. Locate the username and password fields; enter the username and password.
3. Locate and click the Login button.
4. Verify the inventory page URL and Products heading.

### TC02 - Incorrect password is rejected

**Intention:** Confirm that an incorrect password is rejected.

**Expected behavior:** Sign-in is blocked and a username/password mismatch message is shown.

**Steps:**
1. Navigate to https://www.saucedemo.com/.
2. Locate the username and password fields; enter the standard username and an incorrect password.
3. Locate and click the Login button.
4. Verify the mismatch message is visible.

### TC03 - Locked-out user cannot log in

**Intention:** Confirm that a locked-out user cannot sign in.

**Expected behavior:** Sign-in is blocked and a locked-out message is shown.

**Steps:**
1. Navigate to https://www.saucedemo.com/.
2. Locate the username and password fields; enter the locked-out username and standard demo password.
3. Locate and click the Login button.
4. Verify the locked-out message is visible.

### TC04 - Username is required to log in

**Intention:** Confirm that username is required.

**Expected behavior:** Sign-in is blocked and a username-required message is shown.

**Steps:**
1. Navigate to https://www.saucedemo.com/.
2. Leave the username field empty and enter the standard demo password in the password field.
3. Locate and click the Login button.
4. Verify the username-required message is visible.

### TC05 - Authenticated browser state is saved

**Intention:** Create reusable authenticated state for storefront tests.

**Expected behavior:** After a successful sign-in, browser storage state is saved to storagestate/TC05-user.json.

**Steps:**
1. Navigate to https://www.saucedemo.com/.
2. Locate the username and password fields; enter the standard demo credentials.
3. Locate and click the Login button.
4. Wait for the inventory page to load.
5. Save the browser context storage state to storagestate/TC05-user.json.

### TC06 - Saved authentication is isolated to its context

**Intention:** Confirm that saved authentication is available only in the context that has it.

**Expected behavior:** The saved session can view inventory; a fresh context is redirected to sign-in and shows an authentication-required message.

**Steps:**
1. Open https://www.saucedemo.com/inventory.html using the saved browser state.
2. Verify the Products heading is visible.
3. Create a second browser context with empty cookies and origins.
4. Open the same inventory URL in the second context.
5. Verify it redirects to the login page and shows a sign-in-required message.
6. Close the second context.

### TC07 - Logout blocks access to inventory

**Intention:** Confirm that logout invalidates access to authenticated inventory.

**Expected behavior:** Logout returns to the login page, and revisiting inventory requires sign-in.

**Steps:**
1. Open https://www.saucedemo.com/inventory.html using the saved browser state.
2. Locate and open the menu, then locate and select Logout.
3. Verify the login control is visible.
4. Navigate to the inventory URL again.
5. Verify the user remains unauthenticated and is asked to sign in.

### TC08 - Inventory sorting works in both directions

**Intention:** Confirm that inventory sorting applies to every displayed product.

**Expected behavior:** All displayed prices are in ascending order after low-to-high sorting and descending order after high-to-low sorting.

**Steps:**
1. Open the inventory page using the saved browser state.
2. Locate the product sort control and select price low to high.
3. Read the displayed product prices and verify their order.
4. Select price high to low.
5. Read the displayed prices again and verify their order.

### TC09 - Backpack can be added to and removed from cart

**Intention:** Confirm that a product can be added to and removed from the cart.

**Expected behavior:** The cart badge shows one after adding the Backpack; after removing it, the cart is empty and the badge is gone.

**Steps:**
1. Open the inventory page using the saved browser state.
2. Locate the Sauce Labs Backpack product and select its add-to-cart button.
3. Verify the cart badge shows one item.
4. Open the cart and verify the Backpack is the only item.
5. Locate the Backpack's remove button and select it.
6. Verify the cart has no items and no badge is displayed.

### TC10 - Checkout calculates total and confirms order

**Intention:** Confirm a complete checkout calculates the expected total and produces an order confirmation.

**Expected behavior:** The Backpack subtotal is $29.99, tax is $2.40, total is $32.39, and the completion message confirms the order.

**Steps:**
1. Open inventory using the saved browser state.
2. Add the Sauce Labs Backpack to the cart, open the cart, and select Checkout.
3. Locate the first name, last name, and postal code fields; enter John, Doe, and 12345.
4. Locate and select Continue.
5. Verify the order summary contains only the Backpack and displays the expected subtotal, tax, and total.
6. Locate and select Finish.
7. Verify the order confirmation message is displayed.

### TC11 - Checkout requires a postal code

**Intention:** Confirm that checkout cannot continue without a postal code.

**Expected behavior:** A postal-code-required message appears and the browser remains on the checkout information page.

**Steps:**
1. Open inventory using the saved browser state.
2. Add the Sauce Labs Backpack to the cart, open the cart, and select Checkout.
3. Enter John and Doe in the first and last name fields; leave the postal code field empty.
4. Locate and select Continue.
5. Verify the postal-code error and confirm the checkout information page remains open.

### TC12 - X footer link opens in a separate tab

**Intention:** Confirm that the X footer link opens Sauce Labs in a separate tab.

**Expected behavior:** The link targets https://x.com/saucelabs, a new tab opens at that destination, and the original tab remains on inventory.

**Steps:**
1. Open inventory using the saved browser state.
2. Stub the X destination at browser-context level so the test does not depend on the external site.
3. Locate the X footer link and verify its destination.
4. Start waiting for the popup before clicking the link.
5. Verify the popup URL and confirm the original page remains on inventory.

### TC13 - Order creation calculates total and supports retrieval

**Intention:** Confirm that an order is created with a server-calculated total and can be retrieved.

**Expected behavior:** Creation returns HTTP 201 with a generated ID, pending status, two Backpacks at 2999 cents each, and total 5998; retrieval returns the same order with HTTP 200.

**Steps:**
1. Use Playwright's API request fixture to POST one Backpack line with quantity two to /api/orders.
2. Verify the creation status and returned order fields, including the generated ID and total.
3. Use the returned ID to GET /api/orders/{id}.
4. Verify HTTP 200, JSON content type, and a response matching the created order.

### TC14 - Cancelled order status persists

**Intention:** Confirm that an order can be cancelled and the updated status persists.

**Expected behavior:** The cancellation request succeeds, and a later retrieval returns the same order with cancelled status.

**Steps:**
1. Create a fresh order through /api/orders.
2. PATCH /api/orders/{id} with status cancelled.
3. Verify HTTP 200 and that the returned order contains cancelled status.
4. GET the same order.
5. Verify HTTP 200 and that cancelled status remains saved.

### TC15 - Order without items is rejected

**Intention:** Confirm that an order request without items is rejected.

**Expected behavior:** The API returns HTTP 400 with the invalid-items error.

**Steps:**
1. POST an empty JSON object to /api/orders.
2. Verify HTTP 400 and the invalid-items error response.

### TC16 - Zero item quantity is rejected

**Intention:** Confirm that a zero item quantity is rejected.

**Expected behavior:** The API returns HTTP 400 with the invalid-items error.

**Steps:**
1. POST a Backpack line with quantity zero to /api/orders.
2. Verify HTTP 400 and the invalid-items error response.

### TC17 - Negative item quantity is rejected

**Intention:** Confirm that a negative item quantity is rejected.

**Expected behavior:** The API returns HTTP 400 with the invalid-items error.

**Steps:**
1. POST a Backpack line with quantity negative one to /api/orders.
2. Verify HTTP 400 and the invalid-items error response.

### TC18 - Unknown product order is rejected

**Intention:** Confirm that an unknown product cannot be ordered.

**Expected behavior:** The API returns HTTP 400 with the invalid-items error.

**Steps:**
1. POST a line with product ID unknown and quantity one to /api/orders.
2. Verify HTTP 400 and the invalid-items error response.

### TC19 - Unknown order lookup and cancellation return not found

**Intention:** Confirm that lookup and cancellation of an unknown order return not found.

**Expected behavior:** Both requests return HTTP 404 with the order-not-found error.

**Steps:**
1. GET /api/orders/nonexistent.
2. PATCH /api/orders/nonexistent with status cancelled.
3. Verify both responses have HTTP 404 and the order-not-found error.

### TC20 - Browser order details, receipt, and cancellation reflect API state

**Intention:** Confirm that browser order details and receipt reflect API data, and UI cancellation persists through the API.

**Expected behavior:** The page and receipt show the API-created order; cancellation sends a successful PATCH, updates the page, and is persisted by the API.

**Steps:**
1. Create a sample order with two Backpacks through the API and keep its returned ID.
2. Open http://127.0.0.1:4317/orders?order={id} with that ID.
3. Locate the order details and verify its ID, pending status, Backpack quantity, and $59.98 total.
4. Locate and select View receipt.
5. Locate the receipt iframe and verify it contains the matching order ID, item, and total.
6. Intercept the order API route, then locate and select Cancel order.
7. Capture and forward the browser's cancellation request; verify it is a PATCH with cancelled status and returns HTTP 200.
8. Verify the page shows cancelled status and no longer offers the cancel button.
9. GET the order through the API and verify the cancellation persisted.

### TC21 - Empty order list shows the empty state

**Intention:** Confirm that the orders page handles an empty order list.

**Expected behavior:** The page displays “No orders found.” and no order cards.

**Steps:**
1. Intercept GET /api/orders and return a successful response containing an empty orders array.
2. Open http://127.0.0.1:4317/orders.
3. Verify the empty-state message is visible and no order cards are rendered.

### TC22 - Orders page recovers from an HTTP server error

**Intention:** Confirm that the orders page recovers from an HTTP server error.

**Expected behavior:** An error appears after the first failed lookup; Retry loads the real order and hides the error.

**Steps:**
1. Create a sample order and keep its ID.
2. Intercept only the first lookup for that order and return HTTP 500.
3. Open the order URL at http://127.0.0.1:4317/orders?order={id}.
4. Verify the load-error message appears.
5. Locate and select Retry.
6. Verify the order loads and the error message is hidden.

### TC23 - Orders page recovers from a network failure

**Intention:** Confirm that the orders page recovers from a network connection failure.

**Expected behavior:** An error appears after the failed connection; Retry loads the real order and hides the error.

**Steps:**
1. Create a sample order and keep its ID.
2. Abort only the first lookup for that order as a connection failure.
3. Open the order URL at http://127.0.0.1:4317/orders?order={id}.
4. Verify the load-error message appears.
5. Locate and select Retry.
6. Verify the order loads and the error message is hidden.

### TC24 - Modified network response does not change saved API data

**Intention:** Confirm that the page renders values from a modified network response without changing saved API data.

**Expected behavior:** The browser displays the modified $45.00 total, while the API still returns the original total of 5998 cents.

**Steps:**
1. Create a sample order and keep its ID.
2. Intercept its browser lookup, fetch the actual response, change the response total to 4500 cents, and return the modified response to the page.
3. Open the order URL at http://127.0.0.1:4317/orders?order={id}.
4. Verify the page displays $45.00.
5. Retrieve the order directly through the API.
6. Verify the saved order still has the original total of 5998 cents.


### TC25 - X footer link opens the live Sauce Labs X page
**Intention:** Confirm that the X footer link navigates to the actual Sauce Labs X page in a separate tab without mocking.

**Expected behavior:** A new tab opens at https://x.com/saucelabs, and the original tab remains on inventory.

**Steps:**
1. Open inventory using the saved browser state.
2. Locate the X footer link.
3. Start waiting for the popup before clicking the link.
4. Click the X footer link and capture the newly opened tab.
5. Verify that the popup URL matches the actual Sauce Labs X URL.
6. Confirm that the original page remains on inventory.
Note: This test depends on the external website and verifies navigation, not the successful rendering of the profile content.
