import { test } from '../fixtures/baseTest';
import { runTest } from '../utils/testExecutor';

test('TC_LOGIN - AI Driven', async ({ action }) => {
  await runTest(action, 'TC_LOGIN');
});