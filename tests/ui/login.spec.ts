import { test, expect } from "@playwright/test";

test.describe("Login - SauceDemo", () => {
  test("deve logar com usuário válido", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");

    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();

    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText("Products")).toBeVisible();
  });

  test("deve exibir erro com senha inválida", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");

    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("senha_errada");
    await page.getByRole("button", { name: "Login" }).click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });
});