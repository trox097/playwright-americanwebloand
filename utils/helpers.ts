import { Page } from '@playwright/test';

export class TestHelpers {
    static async waitForTimeout(ms: number): Promise<void> {
        await new Promise(resolve => setTimeout(resolve, ms));
    }

    static generateRandomEmail(): string {
        const timestamp = Date.now();
        return `test_${timestamp}@example.com`;
    }

    static generateRandomString(length: number = 10): string {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        return result;
    }

    static async clearAllCookies(page: Page): Promise<void> {
        const context = page.context();
        await context.clearCookies();
    }

    static formatDate(date: Date): string {
        return date.toISOString().split('T')[0];
    }

    static async scrollToBottom(page: Page): Promise<void> {
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    }

    static async scrollToTop(page: Page): Promise<void> {
        await page.evaluate(() => window.scrollTo(0, 0));
    }
}
