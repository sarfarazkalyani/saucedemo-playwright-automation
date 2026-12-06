import { LoginPage } from "../pages/login-page";
import { getCredentials } from "../utils/getCredentials.js";
import { test, expect } from "@playwright/test";

test("Save login state", async ({ page }) => {
  
    const loginPage = new LoginPage(page);
    const credentials = getCredentials();
    await page.goto("/");
    await loginPage.login(credentials.username, credentials.password);
    await expect(page).toHaveURL("/inventory.html");
    await page.context().storageState({ path: "storagestate/setup-user.json" });
});