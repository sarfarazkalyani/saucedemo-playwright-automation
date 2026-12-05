import "dotenv/config";
import { test, expect } from "@playwright/test";

test("save login state", async ({ page }) => {
    const username = process.env.SAUCEDEMO_USERNAME;
    const password = process.env.SAUCEDEMO_PASSWORD;

    if (!username || !password) {
        throw new Error("Check that your SauceDemo username and password are set.")
    }
    await page.goto("/");
    await page.getByPlaceholder("Username").fill(username);
    await page.getByPlaceholder("Password").fill(password);
    await page.getByTestId("login-button").click();
    await expect(page).toHaveURL("/inventory.html");
    await page.context().storageState({ path: "storagestate/setup-user.json" });
});