import { test } from '@playwright/test';

export class BasePage {
  constructor(page) {
    this.page = page;
    this._url = '';
  }

  url() {
    if (this._url) {
      return this._url;
    } else {
      throw Error(`The property '_url' must be implemented`);
    }
  }

  _pageName() {
    return this.constructor.name.replace('Page', '');
  }

  async open() {
    await test.step(`Open ${this._pageName()} page`, async () => {
      await this.page.goto(this.url());
    });
  }

  async reload() {
    await test.step(`Reload the ${this._pageName()} Page`, async () => {
      await this.page.reload();
    });
  }

  async waitForLoading() {
    await test.step(`Wait for ${this._pageName()} page to open`, async () => {
      await this.page.waitForURL(this.url());
    });
  }
}
