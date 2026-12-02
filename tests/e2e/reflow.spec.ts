import { test, expect } from '@playwright/test';
import { ROUTES } from './routes.ts';

test.use({ viewport: { width: 320, height: 640 } });

for (const route of ROUTES) {
  test(`reflow 320px: no horizontal scroll on ${route}`, async ({ page }) => {
    await page.goto(route);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
