// @ts-check
import "dotenv/config";
import { getCredentials } from "../utils/getCredentials.js";
import { test, expect } from "@playwright/test";


test("TC01 - Standard user login reaches inventory - @ui", async ({ page }) => {
  const { username, password } = getCredentials();
  await page.goto("/");
  await page.getByPlaceholder("Username").fill(username);
  await page.getByPlaceholder("Password").fill(password);
  await page.getByTestId("login-button").click();
  await expect(page).toHaveURL("/inventory.html");
  await expect(page.getByTestId("title").filter({ hasText: "Products" })).toBeVisible();
});

test("TC02 - Incorrect password is rejected - @ui", async ({ page }) => {
  const { username } = getCredentials();
  await page.goto("/");
  await page.getByPlaceholder("Username").fill(username);
  await page.getByPlaceholder("Password").fill("incorrectPassword");
  await page.getByTestId("login-button").click();
  await expect(page.getByText("Epic sadface: Username and password do not match any user in this service")).toBeVisible();
  await expect(page).toHaveURL("/");

});

test("TC03 - Locked-out user cannot log in - @ui", async ({ page }) => {
  const { password } = getCredentials();
  await page.goto("/");
  await page.getByPlaceholder("Username").fill("locked_out_user");
  await page.getByPlaceholder("Password").fill(password);
  await page.getByTestId("login-button").click();
  await expect(page.getByText("Epic sadface: Sorry, this user has been locked out.")).toBeVisible();
  await expect(page).toHaveURL("/");
});

test("TC04 - Username is required to log in - @ui", async ({ page }) => {
  const { password } = getCredentials();
  await page.goto("/");
  await page.getByPlaceholder("Username").fill("");
  await page.getByPlaceholder("Password").fill(password);
  await page.getByTestId("login-button").click();
  await expect(page.getByText("Epic sadface: Username is required")).toBeVisible();
  await expect(page).toHaveURL("/");
});

test("TC05 - Authenticated browser state is saved - @uisetup", async ({ page }) => {
  const { username, password } = getCredentials();
  await page.goto("/");
  await page.getByPlaceholder("Username").fill(username);
  await page.getByPlaceholder("Password").fill(password);
  await page.getByTestId("login-button").click();
  await expect(page).toHaveURL("/inventory.html");
  await page.context().storageState({ path: "storagestate/TC05-user.json" });
});

test.describe("Authenticated Tests", () => {
  test.use({ storageState: "storagestate/setup-user.json" });

  test("TC06 - Saved authentication is isolated to its context - @uisetup", async ({ browser, page }) => {
    await page.goto("/inventory.html");
    await expect(page).toHaveURL("/inventory.html");
    await expect(page.getByTestId("title").filter({ hasText: "Products" })).toBeVisible();

    const context2 = await browser.newContext({ storageState: { cookies: [], origins: [] } });

    try {
      const page2 = await context2.newPage();
      await page2.goto("https://www.saucedemo.com/inventory.html");
      await expect(page2.getByText("Epic sadface: You can only access '/inventory.html' when you are logged in.")).toBeVisible();
    }
    finally {
      await context2.close();
    }

  });

});


