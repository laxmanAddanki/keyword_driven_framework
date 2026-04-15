import { readExcel } from './excelReader';
import { ActionKeywords } from '../keywords/actionKeywords';
import { executeStep } from '../keywords/keywordExecutor';
import { locators } from '../locators/objectRepository';
import { log } from './logger';

export async function runTest(
  action: ActionKeywords,
  testCaseName: string,
) {
  const steps: any[] = readExcel(
    'test-data/testCases.xlsx',
    'Sheet1'
  );

  const testSteps = steps
    .filter(row => row.TestCase === testCaseName)
    .sort((a, b) => a.Step - b.Step);

for (const step of testSteps) {
  if (!step.Keyword) {
    throw new Error(`Keyword missing at step ${step.Step}`);
  }

  const keyword: string = step.Keyword;
  const objectKey: string = step.Object ?? '';
  const rawData: string = step.TestData ?? '';
  const description: string = step.Description ?? '';

  let locator = '';

  if (objectKey) {
    const found = locators[objectKey];
    if (!found) {
      throw new Error(`Locator not found for key: ${objectKey}`);
    }
    locator = found;
  }

  const finalData = parseTestData(rawData);

  log(`➡️ Step ${step.Step}: ${description}`);
  log(`Keyword: ${keyword}`);
  log(`Data: ${JSON.stringify(finalData)}`);

  try {
    await executeStep(action, keyword, locator, finalData);
  } catch (error: any) {
    log(`❌ Failed at step ${step.Step}`);
    await action.takeScreenshot(`error_step_${step.Step}`);
    throw error;
  }
}
}
function parseTestData(data: string): any {
  if (!data) return '';

  if (data.includes('|')) {
    return data.split('|');
  }

  if (data.startsWith('{') && data.endsWith('}')) {
    try {
      return JSON.parse(data);
    } catch {
      return data;
    }
  }

  return data;
}