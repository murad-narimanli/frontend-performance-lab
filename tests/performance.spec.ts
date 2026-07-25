import { expect, test } from "@playwright/test";

test("performance lab exposes table and worker experiments", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Frontend Performance Lab" })).toBeVisible();
  await page.getByRole("button", { name: "Run worker filter" }).click();
  await expect(page.getByText(/rows in/)).toBeVisible();
});

