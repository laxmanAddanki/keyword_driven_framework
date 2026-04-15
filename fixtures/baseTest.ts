import { test as base, expect } from '@playwright/test';
import { ActionKeywords } from '../keywords/actionKeywords';

// 🔹 Custom fixture type
type MyFixtures = {
  action: ActionKeywords;
};

// 🔹 Extend Playwright test
export const test = base.extend<MyFixtures>({
  action: async ({ page }, use) => {
    const action = new ActionKeywords(page);

    await use(action);
  },
});

// 🔥 Hooks

// ✅ Before each test
test.beforeEach(async ({ page }, testInfo) => {
  console.log(`\n🚀 Starting Test: ${testInfo.title}`);
});

// ✅ After each test
test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    console.log(`❌ Test Failed: ${testInfo.title}`);

    await page.screenshot({
      path: `reports/${testInfo.title.replace(/\s+/g, '_')}.png`,
    });
  } else {
    console.log(`✅ Test Passed: ${testInfo.title}`);
  }
});

export { expect };