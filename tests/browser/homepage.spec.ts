import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { site } from '../../src/config/site';

test('renders a complete semantic homepage without serious accessibility violations', async ({
  page,
}) => {
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('header')).toHaveCount(1);
  await expect(page.locator('main')).toHaveCount(1);
  await expect(page.locator('footer')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    "Engineering for problems that don't fit a template.",
  );

  const results = await new AxeBuilder({ page }).analyze();
  const reportableViolations = results.violations.filter(
    ({ impact }) => impact === 'serious' || impact === 'critical',
  );

  expect(reportableViolations).toEqual([]);
});

test('navigation targets and native email paths work without client routing', async ({
  page,
}) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'Expertise', exact: true }).click();
  await expect(page).toHaveURL(/#expertise$/);
  await expect(page.locator('#expertise')).toBeInViewport();

  await page.getByRole('link', { name: 'Start a conversation' }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator('#contact')).toBeInViewport();

  const emailLinks = page.locator(`a[href="mailto:${site.email}"]`);
  expect(await emailLinks.count()).toBeGreaterThanOrEqual(3);
  await expect(page.getByText(site.email, { exact: true })).toBeVisible();
});

test('keyboard traversal begins with the skip link and keeps focus visible', async ({
  page,
}) => {
  await page.goto('/');
  await page.keyboard.press('Tab');

  const skipLink = page.getByRole('link', { name: 'Skip to main content' });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();

  const focusStyle = await skipLink.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth,
    };
  });
  expect(focusStyle.outlineStyle).not.toBe('none');
  expect(Number.parseFloat(focusStyle.outlineWidth)).toBeGreaterThan(0);

  const visited: string[] = [];
  for (let index = 0; index < 6; index += 1) {
    await page.keyboard.press('Tab');
    visited.push(
      await page.evaluate(() =>
        (document.activeElement?.textContent ?? '').replace(/\s+/g, ' ').trim(),
      ),
    );
  }

  expect(visited).toContain('Expertise');
  expect(
    visited.some((label) => label.startsWith('Start a conversation')),
  ).toBe(true);

  let reachedCopyButton = false;
  for (let index = 0; index < 12; index += 1) {
    await page.keyboard.press('Tab');
    reachedCopyButton = await page.evaluate(() =>
      Boolean(document.activeElement?.matches('[data-copy-email]')),
    );
    if (reachedCopyButton) break;
  }
  expect(reachedCopyButton).toBe(true);

  await skipLink.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main-content$/);
});

test('all content and contact paths remain available without JavaScript', async ({
  browser,
}, testInfo) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport:
      testInfo.project.name === 'mobile-320'
        ? { width: 320, height: 800 }
        : { width: 1440, height: 1000 },
  });
  const page = await context.newPage();

  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'When to call us' }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', {
      name: 'Capabilities that follow the problem.',
    }),
  ).toBeVisible();
  await expect(page.getByText(site.email, { exact: true })).toBeVisible();
  await expect(page.locator(`a[href="mailto:${site.email}"]`)).not.toHaveCount(
    0,
  );

  await context.close();
});

test('reduced-motion preference removes smooth scrolling and transitions', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const motion = await page.evaluate(() => ({
    preference: matchMedia('(prefers-reduced-motion: reduce)').matches,
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    transitionDurationSeconds: Number.parseFloat(
      getComputedStyle(document.querySelector('.header-action')!)
        .transitionDuration,
    ),
  }));

  expect(motion.preference).toBe(true);
  expect(motion.scrollBehavior).toBe('auto');
  expect(motion.transitionDurationSeconds).toBeLessThanOrEqual(0.00001);
});

test('the page has no horizontal overflow at the target viewport', async ({
  page,
}) => {
  await page.goto('/');

  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));

  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
});

test('the desktop header action stays compact and clear of navigation', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');

  const actionBox = await page.locator('.header-action').boundingBox();
  const navigationBox = await page.locator('.site-nav').boundingBox();

  expect(actionBox).not.toBeNull();
  expect(navigationBox).not.toBeNull();
  expect(actionBox!.height).toBeLessThanOrEqual(48);
  expect(actionBox!.x + actionBox!.width).toBeLessThanOrEqual(navigationBox!.x);
});

test('copy email writes only the configured address and announces success', async ({
  context,
  page,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');

  await page.getByRole('button', { name: 'Copy email' }).click();
  await expect(page.getByRole('status')).toHaveText(
    'Email copied to your clipboard.',
  );
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe(site.email);
});

test('copy denial announces failure and preserves the manual address', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: () =>
          Promise.reject(new DOMException('Denied', 'NotAllowedError')),
      },
    });
  });
  await page.goto('/');

  await page.getByRole('button', { name: 'Copy email' }).click();
  await expect(page.getByRole('status')).toHaveText(
    'Copy failed. Select the email address above to copy it manually.',
  );
  await expect(page.getByText(site.email, { exact: true })).toBeVisible();
});

test('captures the final responsive handoff view', async ({
  page,
}, testInfo) => {
  await page.goto('/');
  await page.screenshot({
    path: `tests/screenshots/homepage-${testInfo.project.name}.png`,
    fullPage: true,
  });
});
