import { test as base } from '@playwright/test';
import { AmericanWebLoanPage } from '../pages/AmericanWebLoanPage';

/**
 * Custom test fixtures for American Web Loan automation
 * Extends Playwright's base test with page object injection
 */
type Pages = {
    loanPage: AmericanWebLoanPage;
};

export const test = base.extend<Pages>({
    loanPage: async ({ page }, use) => {
        const loanPage = new AmericanWebLoanPage(page);
        await use(loanPage);
    },
});

export { expect } from '@playwright/test';
