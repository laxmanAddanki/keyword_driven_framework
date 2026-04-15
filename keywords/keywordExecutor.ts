import { ActionKeywords } from './actionKeywords';

export async function executeStep(
  action: ActionKeywords,
  keyword: string,
  locator: string,
  data: string
) {
  switch (keyword.toLowerCase()) {
    case 'navigate':
      await action.navigate(data);
      break;

    case 'entertext':
      await action.enterText(locator, data);
      break;

    case 'click':
      await action.click(locator);
      break;

    case 'verifytext':
      await action.verifyText(locator, data);
      break;

    case 'verifyurl':
      await action.verifyURL(data);
      break;

    case 'waitforvisible':
      await action.waitForVisible(locator);
      break;

    default:
      throw new Error(`Unknown keyword: ${keyword}`);
  }
}