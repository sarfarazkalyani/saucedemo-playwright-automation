import { getCredentials } from "../utils/getCredentials.js";
import { invalidLogins } from "../test-data/invalid-login-data.js";
import { expect } from "@playwright/test";
import { customTest as test } from "./fixtures.js";
import { shopData } from "../test-data/shop-data.js";

test("TC01 - Standard user login reaches inventory - @smoke @regression", async ({ page, loginPage, inventoryPage  }) => {
  const credentials = getCredentials();
  await page.goto("/");
  await loginPage.login(credentials.username, credentials.password);
  await expect(page).toHaveURL("/inventory.html");
  await expect(inventoryPage.productsHeading).toBeVisible();
});

for (let i = 0; i < invalidLogins.length; i++) {
  const invalidLogin = invalidLogins[i];
  test(invalidLogin.testName, async ({ page, loginPage  }) => {
    await page.goto("/");
    await loginPage.login(invalidLogin.username, invalidLogin.password);
    await expect(page.getByText(invalidLogin.expectedError)).toBeVisible();
    await expect(page).toHaveURL("/");
  });
}


test("TC05 - Authenticated browser state is saved - @setup", async ({ page, loginPage  }) => {
  const credentials = getCredentials();
  await page.goto("/");
  await loginPage.login(credentials.username, credentials.password);
  await expect(page).toHaveURL("/inventory.html");
  await page.context().storageState({ path: "test-results/TC05-user.json" });
});

test.describe("Authenticated UI Tests", () => {
  test.use({ storageState: "storagestate/setup-user.json" });

  test("TC06 - Saved authentication is isolated to its context - @regression", async ({ browser, page, inventoryPage }) => {
   
    await page.goto("/inventory.html");
    await expect(page).toHaveURL("/inventory.html");
    await expect(inventoryPage.productsHeading).toBeVisible();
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

  test("TC07 - Logout blocks access to inventory - @regression", async ({ page, loginPage, inventoryPage }) => {

    await page.goto("/inventory.html");
    await inventoryPage.openMenuButton.click();
    await inventoryPage.logoutButton.click();
    await expect(page).toHaveURL("/");
    await expect(loginPage.loginButton).toBeVisible();
    await page.goto("/inventory.html");
    await expect(loginPage.inventoryAccessError).toBeVisible();

  });

  test("TC08 - Inventory sorting works in both directions - @regression", async ({ page, inventoryPage }) => {

    await page.goto("/inventory.html");

    await inventoryPage.sortDropdown.selectOption({ label: "Price (low to high)" });
    const ascPriceTexts = await inventoryPage.itemPrices.allInnerTexts();
    const ascPrices = ascPriceTexts.map(priceText => Number(priceText.replace("$", "")));
    for (let i = 1; i < ascPrices.length; i++) {
      expect(ascPrices[i]).toBeGreaterThanOrEqual(ascPrices[i - 1])
    }

    await inventoryPage.sortDropdown.selectOption({ label: "Price (high to low)" });
    const desPriceTexts = await inventoryPage.itemPrices.allInnerTexts();
    const desPrices = desPriceTexts.map(priceText => Number(priceText.replace("$", "")));
    for (let i = 1; i < desPrices.length; i++) {
      expect(desPrices[i]).toBeLessThanOrEqual(desPrices[i - 1])
    }
  });

  test("TC09 - Backpack can be added to and removed from cart - @smoke @regression", async ({ page, inventoryPage, cartPage  }) => {

    await page.goto("/inventory.html");
    await inventoryPage.addBackpackToCartButton.click();
    await expect(inventoryPage.cartBadge).toHaveText("1");
    await inventoryPage.cartLink.click();
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItemNames).toHaveText(shopData.productName);
    await cartPage.removeBackpackButton.click();
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.cartBadge).not.toBeVisible();
  });

  test("TC10 - Checkout calculates total and confirms order - @smoke @regression", async ({ page, inventoryPage, cartPage, checkoutInformationPage, checkoutOverviewPage }) => {

    await page.goto("/inventory.html");
    await inventoryPage.addBackpackToCartButton.click();
    await inventoryPage.cartLink.click();
    await cartPage.checkoutButton.click();
    await checkoutInformationPage.submitCheckoutInformation(
      shopData.firstName,
      shopData.lastName,
      shopData.zipCode
    );
    await expect(checkoutOverviewPage.orderItems).toHaveCount(1);
    await expect(checkoutOverviewPage.orderItemNames).toHaveText(shopData.productName);
    await expect(checkoutOverviewPage.subtotalLabel).toContainText(shopData.expectedSubtotal);
    await expect(checkoutOverviewPage.taxLabel).toContainText(shopData.expectedTax);
    await expect(checkoutOverviewPage.totalLabel).toContainText(shopData.expectedTotal);
    await checkoutOverviewPage.finishButton.click();
    await expect(checkoutOverviewPage.confirmationMessage).toBeVisible();
  });

  test("TC11 - Checkout requires a postal code - @regression", async ({ page, inventoryPage, cartPage, checkoutInformationPage }) => {

    await page.goto("/inventory.html");
    await inventoryPage.addBackpackToCartButton.click();
    await inventoryPage.cartLink.click();
    await cartPage.checkoutButton.click();
    await checkoutInformationPage.submitCheckoutInformation(shopData.firstName, shopData.lastName, "");
    await expect(checkoutInformationPage.errorMessage).toHaveText("Error: Postal Code is required");
    await expect(page).toHaveURL("/checkout-step-one.html");
  });

  test("TC12 - X footer link opens in a separate tab - @regression", async ({ page, inventoryPage }) => {

    await page.goto("/inventory.html");
    await page.context().route("https://x.com/saucelabs", async (route) => {
      await route.fulfill({
        status: 200,
        body: "Mocked X page"
      })
    })
    const popupPromise = page.waitForEvent("popup");
    await inventoryPage.xFooterLink.click();
    const newPage = await popupPromise;
    await expect(newPage).toHaveURL("https://x.com/saucelabs");
    await expect(page).toHaveURL("/inventory.html");
  });

  test("TC13 - X footer link opens the live Sauce Labs X page - @external", async ({ page, inventoryPage }) => {

    await page.goto("/inventory.html");
    const popupPromise = page.waitForEvent("popup");
    await inventoryPage.xFooterLink.click();
    const newPage = await popupPromise;
    await expect(newPage).toHaveURL("https://x.com/saucelabs");
    await expect(page).toHaveURL("/inventory.html");
  });

});



