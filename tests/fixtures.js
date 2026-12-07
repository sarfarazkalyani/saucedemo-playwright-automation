import { test } from "@playwright/test";
import { LoginPage } from "../pages/login-page.js";
import { InventoryPage } from "../pages/inventory-page.js";
import { CartPage } from "../pages/cart-page.js";
import { CheckoutInformationPage } from "../pages/checkoutInformation-page.js";
import { CheckoutOverviewPage } from "../pages/checkout-overview-page.js";


export const customTest = test.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  checkoutInformationPage: async ({ page }, use) => {
    await use(new CheckoutInformationPage(page));
  },
  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});