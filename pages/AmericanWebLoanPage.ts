import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object Model for American Web Loan application form
 * Represents the main loan application page and its interactions
 */
export class AmericanWebLoanPage extends BasePage {
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;
    readonly ssnInput: Locator;
    readonly submitButton: Locator;

    constructor(page: Page) {
        super(page);

        // Locators based on actual form structure
        this.firstNameInput = page.locator('#firstName');
        this.lastNameInput = page.locator('#lastName');
        this.emailInput = page.locator('#email');
        this.ssnInput = page.locator('#ssn');
        this.submitButton = page.locator('input[type="submit"].btn-default');
    }

    /**
     * Navigates to the American Web Loan application page
     */
    async navigateToApplication(): Promise<void> {
        await this.navigate('https://www.americanwebloan.com/');
        await this.waitForPageLoad();
    }

    /**
     * Fills the first name field
     * @param firstName - Applicant's first name
     */
    async enterFirstName(firstName: string): Promise<void> {
        await this.fillInput(this.firstNameInput, firstName);
    }

    /**
     * Fills the last name field
     * @param lastName - Applicant's last name
     */
    async enterLastName(lastName: string): Promise<void> {
        await this.fillInput(this.lastNameInput, lastName);
    }

    /**
     * Fills the email address field
     * @param email - Applicant's email address
     */
    async enterEmail(email: string): Promise<void> {
        await this.fillInput(this.emailInput, email);
    }

    /**
     * Fills the last 4 digits of SSN field
     * @param ssnLastFour - Last 4 digits of Social Security Number
     */
    async enterSSNLastFour(ssnLastFour: string): Promise<void> {
        await this.fillInput(this.ssnInput, ssnLastFour);
    }

    /**
     * Clicks the Apply Now button to submit the application
     */
    async clickApplyNow(): Promise<void> {
        await this.clickElement(this.submitButton);
    }

    /**
     * Complete loan application workflow - fills all fields and submits
     * @param firstName - Applicant's first name
     * @param lastName - Applicant's last name
     * @param email - Applicant's email address
     * @param ssnLastFour - Last 4 digits of SSN
     */
    async submitLoanApplication(
        firstName: string,
        lastName: string,
        email: string,
        ssnLastFour: string
    ): Promise<void> {
        await this.waitForElement(this.firstNameInput);

        await this.enterFirstName(firstName);
        await this.enterLastName(lastName);
        await this.enterEmail(email);
        await this.enterSSNLastFour(ssnLastFour);
        await this.clickApplyNow();
    }

    /**
     * Verifies all required form fields are visible
     * @returns boolean indicating if all fields are present
     */
    async verifyFormFieldsPresent(): Promise<boolean> {
        const fields = [
            this.firstNameInput,
            this.lastNameInput,
            this.emailInput,
            this.ssnInput,
            this.submitButton
        ];

        for (const field of fields) {
            const isVisible = await field.isVisible();
            if (!isVisible) {
                return false;
            }
        }
        return true;
    }

    /**
     * Gets the current value of the first name field
     */
    async getFirstNameValue(): Promise<string> {
        return await this.firstNameInput.inputValue();
    }

    /**
     * Gets the current value of the last name field
     */
    async getLastNameValue(): Promise<string> {
        return await this.lastNameInput.inputValue();
    }

    /**
     * Gets the current value of the email field
     */
    async getEmailValue(): Promise<string> {
        return await this.emailInput.inputValue();
    }

    /**
     * Gets the current value of the SSN field
     */
    async getSSNValue(): Promise<string> {
        return await this.ssnInput.inputValue();
    }
}
