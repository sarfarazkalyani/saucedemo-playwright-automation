// @ts-check
import { getCredentials } from "../utils/getCredentials.js";
import { invalidLogins } from "../test-data/invalid-login-data.js";
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/login-page.js";



test("TC01 - Standard user login reaches inventory - @smoke @regression", async ({ page }) => {
  const credentials = getCredentials();
  const loginPage = new LoginPage(page);
  await page.goto("/");
  await loginPage.login(credentials.username, credentials.password);
  await expect(page).toHaveURL("/inventory.html");
  await expect(page.getByTestId("title").filter({ hasText: "Products" })).toBeVisible();
});

for (let i = 0; i < invalidLogins.length; i++) {
  const invalidLogin = invalidLogins[i];

  test(invalidLogin.testName, async ({ page }) => {
    await page.goto("/");
    await page.getByPlaceholder("Username").fill(invalidLogin.username);
    await page.getByPlaceholder("Password").fill(invalidLogin.password);
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.getByText(invalidLogin.expectedError)).toBeVisible();
    await expect(page).toHaveURL("/");
  });
}


test("TC05 - Authenticated browser state is saved - @setup", async ({ page }) => {
  const credentials = getCredentials();
  await page.goto("/");
  await page.getByPlaceholder("Username").fill(credentials.username);
  await page.getByPlaceholder("Password").fill(credentials.password);
  await page.getByTestId("login-button").click();
  await expect(page).toHaveURL("/inventory.html");
  await page.context().storageState({ path: "storagestate/TC05-user.json" });
});

test.describe("Authenticated UI Tests", () => {
  test.use({ storageState: "storagestate/setup-user.json" });

  test("TC06 - Saved authentication is isolated to its context - @regression", async ({ browser, page }) => {
    await page.goto("/inventory.html");
    await expect(page).toHaveURL("/inventory.html");
    await expect(page.getByTestId("title").filter({ hasText: "Products" })).toBeVisible();

    const context2 = await browser.newContext({ storageState: { cookies: [], origins: [] } });

    try {
      const page2 = await context2.newPage();
      await page2.goto("/inventory.html");
      await expect(page2).toHaveURL("/");
      await expect(page2.getByText("Epic sadface: You can only access '/inventory.html' when you are logged in.")).toBeVisible();
    }
    finally {
      await context2.close();
    }
  });

  test("TC07 - Logout blocks access to inventory - @regression", async ({ page }) => {

    await page.goto("/inventory.html");
    await page.getByRole("button", { name: "Open Menu" }).click();
    await page.getByRole("button", { name: "Logout" }).click();
    await expect(page).toHaveURL("/");
    await expect(page.getByTestId("login-button")).toBeVisible();
    await page.goto("/inventory.html");
    await expect(page.getByText("Epic sadface: You can only access '/inventory.html' when you are logged in.")).toBeVisible();

  })

  test("TC08 - Inventory sorting works in both directions - @regression", async ({ page }) => {

    await page.goto("/inventory.html");
    await page.getByTestId("product-sort-container").selectOption({ label: "Price (low to high)" });
    const ascPriceTexts = await page.getByTestId("inventory-item-price").allInnerTexts();
    const ascPrices = ascPriceTexts.map(text => Number(text.replace("$", "")));
    for (let i = 1; i < ascPrices.length; i++) {
      expect(ascPrices[i]).toBeGreaterThanOrEqual(ascPrices[i - 1])
    }

    await page.getByTestId("product-sort-container").selectOption({ label: "Price (high to low)" });
    const desPriceTexts = await page.getByTestId("inventory-item-price").allInnerTexts();
    const desPrices = desPriceTexts.map(text => Number(text.replace("$", "")));
    for (let i = 1; i < desPrices.length; i++) {
      expect(desPrices[i]).toBeLessThanOrEqual(desPrices[i - 1])
    }

  })

  test("TC09 - Backpack can be added to and removed from cart - @smoke @regression", async ({ page }) => {

    await page.goto("/inventory.html");
    await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
    await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");
    await page.getByTestId("shopping-cart-link").click();
    await expect(page.getByTestId("inventory-item")).toHaveCount(1);
    await expect(page.getByTestId("inventory-item").getByTestId("inventory-item-name")).toHaveText("Sauce Labs Backpack");
    await page.getByTestId("inventory-item").getByTestId("remove-sauce-labs-backpack").click();
    await expect(page.getByTestId("shopping-cart-badge")).not.toBeVisible();
    await expect(page.getByTestId("inventory-item")).toHaveCount(0);
  })

  test("TC10 - Checkout calculates total and confirms order - @smoke @regression", async ({ page }) => {
    await page.goto("/inventory.html");
    await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
    await page.getByTestId("shopping-cart-link").click();
    await page.getByRole("button", { name: "Checkout" }).click();
    await page.getByPlaceholder("First Name").fill("John");
    await page.getByPlaceholder("Last Name").fill("Doe");
    await page.getByPlaceholder("Zip/Postal Code").fill("12345");
    await page.getByTestId("continue").click();
    await expect(page.getByTestId("inventory-item")).toHaveCount(1);
    await expect(page.getByTestId("inventory-item-name")).toHaveText("Sauce Labs Backpack");
    await expect(page.getByTestId("subtotal-label")).toContainText("$29.99");
    await expect(page.getByTestId("tax-label")).toContainText("$2.40");
    await expect(page.getByTestId("total-label")).toContainText("$32.39");
    await page.getByRole("button", { name: "Finish" }).click();
    await expect(page.getByText("Thank you for your order!")).toBeVisible();

  });

  test("TC11 - Checkout requires a postal code - @regression", async ({ page }) => {
    await page.goto("/inventory.html");
    await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
    await page.getByTestId("shopping-cart-link").click();
    await page.getByRole("button", { name: "Checkout" }).click();
    await page.getByPlaceholder("First Name").fill("John");
    await page.getByPlaceholder("Last Name").fill("Doe");
    await page.getByPlaceholder("Zip/Postal Code").fill("");
    await page.getByTestId("continue").click();
    await expect(page.getByTestId("error")).toHaveText("Error: Postal Code is required");
    await expect(page).toHaveURL("/checkout-step-one.html");

  });

  test("TC12 - X footer link opens in a separate tab - @regression", async ({ page }) => {
    await page.goto("/inventory.html");
    await page.context().route("https://x.com/saucelabs", async (route) => {
      await route.fulfill({
        status: 200,
        body: "Mocked X page"
      })
    })
    const popupPromise = page.waitForEvent("popup");
    await page.getByTestId("social-x").click();
    const newPage = await popupPromise;
    await expect(newPage).toHaveURL("https://x.com/saucelabs");
    await expect(page).toHaveURL("/inventory.html");
  });

  test("TC13 - X footer link opens the live Sauce Labs X page - @external", async ({ page }) => {
    await page.goto("/inventory.html");
    const popupPromise = page.waitForEvent("popup");
    await page.getByTestId("social-x").click();
    const newPage = await popupPromise;
    await expect(newPage).toHaveURL("https://x.com/saucelabs");
    await expect(page).toHaveURL("/inventory.html");
  });

});



