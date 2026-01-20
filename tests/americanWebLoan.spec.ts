import { test, expect } from '../fixtures/baseTest';
import { testData } from '../utils/testData';

/**
 * Test Suite: American Web Loan Application
 *
 * Purpose: Validates the loan application form submission workflow
 * Author: QA Automation Team
 * Last Updated: 2026-01-20
 */

test.describe('American Web Loan - Application Form', () => {

    test.beforeEach(async ({ loanPage }) => {
        // Navigate to the application page before each test
        await loanPage.navigateToApplication();
    });

    test('should successfully submit loan application with valid data', async ({ loanPage }) => {
        // Arrange
        const applicant = testData.loanApplicants.validApplicant;

        // Act
        await loanPage.submitLoanApplication(
            applicant.firstName,
            applicant.lastName,
            applicant.email,
            applicant.ssnLastFour
        );

        // Assert
        // Note: Add assertions based on expected behavior after submission
        // Examples:
        // - await expect(page).toHaveURL(/.*confirmation.*/);
        // - await expect(successMessage).toBeVisible();
    });

    test('should display all required form fields on page load', async ({ loanPage }) => {
        // Act
        const allFieldsPresent = await loanPage.verifyFormFieldsPresent();

        // Assert
        expect(allFieldsPresent).toBeTruthy();
    });

    test('should correctly populate first name field', async ({ loanPage }) => {
        // Arrange
        const testFirstName = 'John';

        // Act
        await loanPage.enterFirstName(testFirstName);
        const actualValue = await loanPage.getFirstNameValue();

        // Assert
        expect(actualValue).toBe(testFirstName);
    });

    test('should correctly populate last name field', async ({ loanPage }) => {
        // Arrange
        const testLastName = 'Doe';

        // Act
        await loanPage.enterLastName(testLastName);
        const actualValue = await loanPage.getLastNameValue();

        // Assert
        expect(actualValue).toBe(testLastName);
    });

    test('should correctly populate email field', async ({ loanPage }) => {
        // Arrange
        const testEmail = 'test.user@example.com';

        // Act
        await loanPage.enterEmail(testEmail);
        const actualValue = await loanPage.getEmailValue();

        // Assert
        expect(actualValue).toBe(testEmail);
    });

    test('should correctly populate SSN last 4 digits field', async ({ loanPage }) => {
        // Arrange
        const testSSN = '1234';

        // Act
        await loanPage.enterSSNLastFour(testSSN);
        const actualValue = await loanPage.getSSNValue();

        // Assert
        expect(actualValue).toBe(testSSN);
    });

    test('should fill all form fields sequentially', async ({ loanPage }) => {
        // Arrange
        const applicant = testData.loanApplicants.validApplicant;

        // Act
        await loanPage.enterFirstName(applicant.firstName);
        await loanPage.enterLastName(applicant.lastName);
        await loanPage.enterEmail(applicant.email);
        await loanPage.enterSSNLastFour(applicant.ssnLastFour);

        // Assert - Verify all values are correctly set
        expect(await loanPage.getFirstNameValue()).toBe(applicant.firstName);
        expect(await loanPage.getLastNameValue()).toBe(applicant.lastName);
        expect(await loanPage.getEmailValue()).toBe(applicant.email);
        expect(await loanPage.getSSNValue()).toBe(applicant.ssnLastFour);
    });
});

test.describe('American Web Loan - Form Validation', () => {

    test.beforeEach(async ({ loanPage }) => {
        await loanPage.navigateToApplication();
    });

    test('should handle special characters in name fields', async ({ loanPage }) => {
        // Arrange
        const firstNameWithHyphen = 'Mary-Jane';
        const lastNameWithApostrophe = "O'Brien";

        // Act
        await loanPage.enterFirstName(firstNameWithHyphen);
        await loanPage.enterLastName(lastNameWithApostrophe);

        // Assert
        expect(await loanPage.getFirstNameValue()).toContain(firstNameWithHyphen);
        expect(await loanPage.getLastNameValue()).toContain(lastNameWithApostrophe);
    });

    test('should accept valid email formats', async ({ loanPage }) => {
        // Arrange
        const validEmail = 'user.name+tag@example.co.uk';

        // Act
        await loanPage.enterEmail(validEmail);

        // Assert
        expect(await loanPage.getEmailValue()).toBe(validEmail);
    });

    test('should handle exactly 4 digits for SSN', async ({ loanPage }) => {
        // Arrange
        const fourDigitSSN = '9876';

        // Act
        await loanPage.enterSSNLastFour(fourDigitSSN);

        // Assert
        expect(await loanPage.getSSNValue()).toBe(fourDigitSSN);
        expect((await loanPage.getSSNValue()).length).toBe(4);
    });
});
