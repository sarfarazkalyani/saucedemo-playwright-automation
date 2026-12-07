# Sauce Demo Test Specification

This specification describes what the Sauce Demo tests check and what results to expect. The JavaScript and Playwright suite covers sign-in, login errors, saved sessions, logout, product sorting, and cart changes. It also checks checkout totals, order confirmation, postal code validation, and whether the X footer link opens in a new tab. Locators are defined in the test code.

## URLs and setup

- Sauce Demo storefront: https://www.saucedemo.com/
- Use the standard demo account for successful authentication and the stated test data for the other cases.
- The setup test signs in with the standard demo account and saves the browser state to `storagestate/setup-user.json` for the authenticated storefront tests to reuse.
- Authenticated storefront cases use a saved signed-in browser state. The guest-context case must use a separate context with no saved state.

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

**Expected behavior:** Sign-in is blocked and a username/password mismatch message is shown. The browser remains on the login page.

**Steps:**
1. Navigate to https://www.saucedemo.com/.
2. Locate the username and password fields; enter the standard username and an incorrect password.
3. Locate and click the Login button.
4. Verify the mismatch message is visible and the browser remains on the login page.

### TC03 - Locked-out user cannot log in

**Intention:** Confirm that a locked-out user cannot sign in.

**Expected behavior:** Sign-in is blocked and a locked-out message is shown. The browser remains on the login page.

**Steps:**
1. Navigate to https://www.saucedemo.com/.
2. Locate the username and password fields; enter the locked-out username and standard demo password.
3. Locate and click the Login button.
4. Verify the locked-out message is visible and the browser remains on the login page.

### TC04 - Username is required to log in

**Intention:** Confirm that username is required.

**Expected behavior:** Sign-in is blocked and a username-required message is shown. The browser remains on the login page.

**Steps:**
1. Navigate to https://www.saucedemo.com/.
2. Leave the username field empty and enter the standard demo password in the password field.
3. Locate and click the Login button.
4. Verify the username-required message is visible and the browser remains on the login page.

### TC05 - Authenticated browser state is saved

**Intention:** Verify that the browser’s authentication state can be saved to a file after a successful sign-in.

**Expected behavior:** After a successful sign-in, the browser's authentication state is saved to `test-results/TC05-user.json`.

**Steps:**
1. Navigate to https://www.saucedemo.com/.
2. Locate the username and password fields; enter the standard demo credentials.
3. Locate and click the Login button.
4. Verify the browser is at the inventory URL.
5. Save the browser context storage state to `test-results/TC05-user.json`.

### TC06 - Saved authentication is isolated to its context

**Intention:** Confirm that saved authentication is available only in the context that has it.

**Expected behavior:** The authenticated context reaches the inventory URL and displays the Products heading. A fresh context is redirected to sign-in and shows an authentication-required message.

**Steps:**
1. Open https://www.saucedemo.com/inventory.html using the saved browser state.
2. Verify the inventory URL and confirm the Products heading is visible.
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
3. Start waiting for the popup before clicking the X footer link.
4. Verify the popup URL and confirm the original page remains on inventory.

### TC13 - X footer link opens the live Sauce Labs X page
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
