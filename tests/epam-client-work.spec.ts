import { test, expect } from '@playwright/test';

test('EPAM - Services -> Explore Our Client Work -> verify Client Work text', async ({ page }) => {
  // Navigate to EPAM homepage
  await page.goto('https://www.epam.com/');

  // Close cookie/banner if present (common selectors)
  const acceptSelectors = [
    'button#onetrust-accept-btn-handler',
    'button[aria-label*="accept"]',
    'button:has-text("Accept")',
    'button:has-text("Agree")',
    'button:has-text("Ok")'
  ];
  for (const sel of acceptSelectors) {
    const el = page.locator(sel);
    if (await el.count()) {
      await el.first().click();
      break;
    }
  }

  // Try to click Services in header or navigate directly
  const services = page.getByRole('link', { name: /Services/i });
  if (await services.count()) {
    await services.first().click();
  } else {
    await page.goto('https://www.epam.com/services');
  }
  await page.waitForLoadState('networkidle');

  // Try to click "Explore Our Client Work" or navigate to our-work
  const explore = page.getByRole('link', { name: /Explore Our Client Work/i });
  if (await explore.count()) {
    await explore.first().click();
  } else {
    const alt = page.getByText(/Client Work/i);
    if (await alt.count()) {
      await alt.first().click();
    } else {
      await page.goto('https://www.epam.com/our-work');
    }
  }

  await page.waitForLoadState('networkidle');

  // Verify that 'Client Work' text is visible
  const clientWork = page.getByText(/Client Work/i);
  await expect(clientWork.first()).toBeVisible();
});
