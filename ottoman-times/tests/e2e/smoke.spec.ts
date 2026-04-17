import { test, expect } from "@playwright/test";

test.describe("Ottoman Times — smoke tests", () => {
    test("homepage renders header and hero", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("banner")).toBeVisible();
    });

    test("admin login page is reachable", async ({ page }) => {
        await page.goto("/admin/login");
        await expect(page.getByRole("button", { name: /einloggen/i })).toBeVisible();
    });

    test("reader signup page is reachable", async ({ page }) => {
        await page.goto("/signup");
        await expect(page.getByRole("button", { name: /account erstellen/i })).toBeVisible();
    });
});
