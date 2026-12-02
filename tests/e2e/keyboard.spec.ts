import { test, expect } from '@playwright/test';
import { ROUTES } from './routes.ts';

for (const route of ROUTES) {
  test(`keyboard: skip link is the first stop on ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.keyboard.press('Tab');
    const skip = page.locator('a[href="#main"]').first();
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport({ ratio: 1 });
  });
}
