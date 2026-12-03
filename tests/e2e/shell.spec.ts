import { expect, test } from "@playwright/test";

test("root redirects to the dashboard and exposes navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { name: /good morning/i })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
});

test("login clearly identifies the disconnected demo", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
  await expect(page.getByText(/authentication is not connected/i)).toBeVisible();
});

test("opens Saphiah Mensah's synthetic patient workflow", async ({ page }) => {
  await page.goto("/patients");
  await page.getByRole("link", { name: "Open patient workflow" }).click();
  await expect(page).toHaveURL(/\/patients\/mock-patient-001$/);
  await expect(page.getByRole("heading", { level: 1, name: "Saphiah Mensah" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Today’s care workflow" })).toBeVisible();
  await expect(page.getByText("Synthetic patient")).toBeVisible();
});

test("searches the synthetic care record by keyword", async ({ page }) => {
  await page.goto("/search");
  await page.getByLabel("Keyword or phrase").fill("cinema");
  await page.getByRole("button", { name: "Search" }).click();
  await expect(page.getByText(/3 results for/i)).toBeVisible();
  await expect(page.getByRole("heading", { name: /21 Nov 2026/ })).toBeVisible();
});

test("shows two safeguarding reports and fourteen daily logs", async ({ page }) => {
  await page.goto("/safeguarding");
  await expect(page.getByRole("heading", { name: "Physical assault resulting in staff injury" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Threat to kill a staff member" })).toBeVisible();
  await page.goto("/daily-logs");
  await expect(page.getByText("14", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("3 Dec 2026", { exact: true })).toBeVisible();
  await expect(page.getByText("20 Nov 2026", { exact: true })).toBeVisible();
});

test("shows the care manual family and support guidance", async ({ page }) => {
  await page.goto("/care-manual");
  await expect(page.getByRole("heading", { name: "Individual therapeutic care manual" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Important family relationships" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Mother", exact: true })).toBeVisible();
  await expect(page.getByText(/No diagnosis has been added/i)).toBeVisible();
});

test("shows two weeks of recurring preferred activities", async ({ page }) => {
  await page.goto("/activities");
  await expect(page.getByRole("heading", { name: "Therapeutic activities planner" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Week 1/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Week 2/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Horse riding" })).toHaveCount(2);
  await expect(page.getByRole("heading", { name: "Swimming" })).toHaveCount(2);
  await expect(page.getByRole("heading", { name: "Cinema" })).toHaveCount(2);
});
