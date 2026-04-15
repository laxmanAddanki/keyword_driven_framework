import { Page, expect } from '@playwright/test';

export class ActionKeywords {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // 🔹 Browser Controls
  async openBrowser(url: string) {
    await this.page.goto(url);
  }

  async closeBrowser() {
    await this.page.close();
  }

  async navigate(url: string) {
    await this.page.goto(url);
  }

  async maximizeWindow() {
    await this.page.setViewportSize({ width: 1920, height: 1080 });
  }

  async refresh() {
    await this.page.reload();
  }

  async goBack() {
    await this.page.goBack();
  }

  async goForward() {
    await this.page.goForward();
  }

  // 🔹 Mouse Actions
  async click(locator: string) {
    await this.page.click(locator);
  }

  async doubleClick(locator: string) {
    await this.page.dblclick(locator);
  }

  async rightClick(locator: string) {
    await this.page.click(locator, { button: 'right' });
  }

  async hover(locator: string) {
    await this.page.hover(locator);
  }

  async dragAndDrop(source: string, target: string) {
    await this.page.dragAndDrop(source, target);
  }

  async mouseMove(x: number, y: number) {
    await this.page.mouse.move(x, y);
  }

  async mouseDown() {
    await this.page.mouse.down();
  }

  async mouseUp() {
    await this.page.mouse.up();
  }

  // 🔹 Scroll
  async scrollToElement(locator: string) {
    await this.page.locator(locator).scrollIntoViewIfNeeded();
  }

  async scrollBy(x: number, y: number) {
    await this.page.mouse.wheel(x, y);
  }

  // 🔹 Input Actions
  async enterText(locator: string, value: string) {
    await this.page.fill(locator, value);
  }

  async clearText(locator: string) {
    await this.page.fill(locator, '');
  }

  async pressKey(locator: string, key: string) {
    await this.page.press(locator, key);
  }

  async uploadFile(locator: string, filePath: string) {
    await this.page.setInputFiles(locator, filePath);
  }

  async focus(locator: string) {
    await this.page.focus(locator);
  }

  async blur(locator: string) {
    await this.page.locator(locator).evaluate(el => (el as HTMLElement).blur());
  }

  // 🔹 Waits
  async waitForElement(locator: string) {
    await this.page.waitForSelector(locator);
  }

  async waitForVisible(locator: string) {
    await this.page.waitForSelector(locator, { state: 'visible' });
  }

  async waitForHidden(locator: string) {
    await this.page.waitForSelector(locator, { state: 'hidden' });
  }

  async waitForTimeout(ms: number) {
    await this.page.waitForTimeout(ms);
  }

  // 🔹 Validations
  async verifyElementVisible(locator: string) {
    await expect(this.page.locator(locator)).toBeVisible();
  }

  async verifyElementHidden(locator: string) {
    await expect(this.page.locator(locator)).toBeHidden();
  }

  async verifyText(locator: string, expected: string) {
    await expect(this.page.locator(locator)).toHaveText(expected);
  }

  async verifyAttribute(locator: string, attr: string, value: string) {
    await expect(this.page.locator(locator)).toHaveAttribute(attr, value);
  }

  async verifyURL(expected: string) {
    await expect(this.page).toHaveURL(expected);
  }

  async verifyTitle(expected: string) {
    await expect(this.page).toHaveTitle(expected);
  }

  async verifyEnabled(locator: string) {
    await expect(this.page.locator(locator)).toBeEnabled();
  }

  async verifyDisabled(locator: string) {
    await expect(this.page.locator(locator)).toBeDisabled();
  }

  async verifyChecked(locator: string) {
    await expect(this.page.locator(locator)).toBeChecked();
  }

  async verifyUnchecked(locator: string) {
    await expect(this.page.locator(locator)).not.toBeChecked();
  }

  // 🔹 Getters
  async getText(locator: string) {
    return await this.page.textContent(locator);
  }

  async getAttribute(locator: string, attr: string) {
    return await this.page.getAttribute(locator, attr);
  }

  async getValue(locator: string) {
    return await this.page.inputValue(locator);
  }

  async getURL() {
    return this.page.url();
  }

  async getTitle() {
    return await this.page.title();
  }

  // 🔹 Dropdown
  async selectByText(locator: string, text: string) {
    await this.page.selectOption(locator, { label: text });
  }

  async selectByValue(locator: string, value: string) {
    await this.page.selectOption(locator, { value });
  }

  async selectByIndex(locator: string, index: number) {
    await this.page.selectOption(locator, { index });
  }

  async deselectAll(locator: string) {
    await this.page.selectOption(locator, []);
  }

  // 🔹 Checkbox
  async check(locator: string) {
    await this.page.check(locator);
  }

  async uncheck(locator: string) {
    await this.page.uncheck(locator);
  }

  async toggle(locator: string) {
    const isChecked = await this.page.isChecked(locator);
    isChecked ? await this.uncheck(locator) : await this.check(locator);
  }

  // 🔹 Alerts
  async handleAlert(action: 'accept' | 'dismiss') {
    this.page.once('dialog', async dialog => {
      action === 'accept' ? await dialog.accept() : await dialog.dismiss();
    });
  }

  async handlePrompt(text: string) {
    this.page.once('dialog', async dialog => {
      await dialog.accept(text);
    });
  }

  // 🔹 Frames & Windows
  async switchToFrame(locator: string) {
    return this.page.frameLocator(locator);
  }

  async switchToDefault() {
    return this.page.mainFrame();
  }

  async switchToWindow(index: number) {
    const pages = this.page.context().pages();
    return pages[index];
  }

  async openNewTab(url: string) {
    const newPage = await this.page.context().newPage();
    await newPage.goto(url);
    return newPage;
  }

  async closeTab() {
    await this.page.close();
  }

  async switchTab(index: number) {
    return this.page.context().pages()[index];
  }

  // 🔹 Screenshots
 async takeScreenshot(name: string) {
  const timestamp = new Date()
    .toISOString()
    .replace(/[:.]/g, '-');

  await this.page.screenshot({
    path: `reports/${name}_${timestamp}.png`,
  });
}

  async takeElementScreenshot(locator: string, name: string) {
    await this.page.locator(locator).screenshot({ path: `reports/${name}.png` });
  }

  // 🔹 Misc
  async setViewport(width: number, height: number) {
    await this.page.setViewportSize({ width, height });
  }

  async executeJS(script: string) {
    return await this.page.evaluate(script);
  }

  async clearCookies() {
    await this.page.context().clearCookies();
  }

  async setCookie(cookie: any) {
    await this.page.context().addCookies([cookie]);
  }

  async getCookies() {
    return await this.page.context().cookies();
  }

  async pause() {
    await this.page.pause();
  }

  async log(message: string) {
    console.log(message);
  }
}