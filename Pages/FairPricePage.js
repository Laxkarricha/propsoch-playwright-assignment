import { expect } from '@playwright/test';

export class FairPricePage {
    constructor(page) {
    this.page = page;
    this.selectPropertyButton = page.getByRole('button', {
        name: 'Select a Property'
    });
}
async clickSelectProperty() {
    await this.selectPropertyButton.click();
}
}