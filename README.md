# American Web Loan - Playwright Test Automation

Professional test automation framework for American Web Loan application using Playwright, TypeScript, and Page Object Model design pattern.

## 🎯 Project Overview

This repository contains automated end-to-end tests for the American Web Loan application form. The framework validates the loan application workflow including form field population and submission.

**Live Application**: https://www.americanwebloan.com/

## 📋 Test Coverage

- ✅ Complete loan application submission workflow
- ✅ Individual field validation (First Name, Last Name, Email, SSN)
- ✅ Form presence verification
- ✅ Sequential field population
- ✅ Special character handling in name fields
- ✅ Email format validation
- ✅ SSN last 4 digits validation

**Total Tests**: 10 comprehensive test cases

## 🏗️ Project Structure

```
playwright-americanwebloand/
├── pages/                          # Page Object Model
│   ├── BasePage.ts                # Base page with reusable methods
│   └── AmericanWebLoanPage.ts     # Loan application page object
├── tests/                          # Test specifications
│   └── americanWebLoan.spec.ts    # American Web Loan test suite
├── fixtures/                       # Test fixtures
│   └── baseTest.ts                # Custom fixture with page objects
├── utils/                          # Utilities and test data
│   ├── helpers.ts                 # Helper functions
│   └── testData.ts                # Centralized test data
├── reports/                        # Test reports (auto-generated)
├── test-results/                   # Test results (auto-generated)
├── playwright.config.ts            # Playwright configuration
├── package.json                    # Dependencies and scripts
└── README.md                       # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/trox097/playwright-americanwebloand.git
cd playwright-americanwebloand
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

### Running Tests

```bash
# Run all tests (headless mode)
npm test

# Run with visible browser
npm run test:headed

# Run in debug mode
npm run test:debug

# Run in UI mode (interactive)
npm run test:ui
```

### View Test Results

```bash
# Open HTML report
npm run report
```

## 🎨 Framework Features

### Page Object Model (POM)
- **Separation of Concerns**: UI interactions separated from test logic
- **Reusability**: Page methods reused across multiple tests
- **Maintainability**: Easy to update when UI changes

### Key Components

**AmericanWebLoanPage** - Page object with methods:
- `navigateToApplication()` - Navigate to the loan application page
- `enterFirstName(firstName)` - Fill first name field
- `enterLastName(lastName)` - Fill last name field
- `enterEmail(email)` - Fill email field
- `enterSSNLastFour(ssnLastFour)` - Fill SSN last 4 digits
- `clickApplyNow()` - Submit the application
- `submitLoanApplication(...)` - Complete end-to-end workflow
- `verifyFormFieldsPresent()` - Validate form fields visibility

## 📊 Test Scenarios

### Functional Tests
1. **Complete Application Submission** - Full workflow validation
2. **Form Fields Presence** - Verifies all required fields exist
3. **First Name Field** - Input and retrieval test
4. **Last Name Field** - Input and retrieval test
5. **Email Field** - Input and retrieval test
6. **SSN Field** - Input and retrieval test
7. **Sequential Population** - Multi-field workflow test

### Validation Tests
8. **Special Characters** - Handles hyphens and apostrophes in names
9. **Email Formats** - Validates complex email addresses
10. **SSN Validation** - Ensures exactly 4 digits

## ⚙️ Configuration

**Browser**: Chromium (Desktop Chrome)

**Key Settings** ([playwright.config.ts](playwright.config.ts)):
- Base URL: https://www.americanwebloan.com/
- Timeout: 30 seconds per test
- Navigation Timeout: 30 seconds
- Screenshots: Captured on failure
- Videos: Recorded on failure
- Traces: Collected on first retry

## 🧪 Test Data

Test data is centralized in [utils/testData.ts](utils/testData.ts):

```typescript
loanApplicants: {
    validApplicant: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        ssnLastFour: '1234',
    }
}
```

## 📝 Best Practices Implemented

✅ **Page Object Model** - Clean architecture for maintainability
✅ **TypeScript** - Type safety and better IDE support
✅ **Custom Fixtures** - Automatic page object injection
✅ **AAA Pattern** - Arrange, Act, Assert test structure
✅ **Centralized Test Data** - Single source of truth
✅ **JSDoc Documentation** - Comprehensive method documentation
✅ **Descriptive Naming** - Clear, intention-revealing names
✅ **Error Handling** - Screenshots and videos on failure
✅ **Professional Structure** - Enterprise-grade organization

## 🔍 Form Selectors

The application uses the following selectors:

```typescript
firstName:  #firstName
lastName:   #lastName
email:      #email
ssn:        #ssn
submit:     input[type="submit"].btn-default
```

## 📦 NPM Scripts

```bash
npm test              # Run all tests (headless)
npm run test:headed   # Run with visible browser
npm run test:debug    # Debug mode with breakpoints
npm run test:ui       # Interactive UI mode
npm run report        # View HTML report
npm run codegen       # Generate test code
```

## 📈 CI/CD Ready

This framework is ready for integration with:
- GitHub Actions
- GitLab CI
- Jenkins
- Azure DevOps

## 🛠️ Technology Stack

- **Playwright**: 1.57.0
- **TypeScript**: Via @types/node
- **Node.js**: 16+
- **Test Runner**: Playwright Test
- **Reporter**: HTML, JSON, List

## 📄 Documentation

- **[AMERICANWEBLOAN_TESTS.md](AMERICANWEBLOAN_TESTS.md)** - Detailed test documentation
- **[tests/README.md](tests/README.md)** - Test-specific guide
- **[pages/AmericanWebLoanPage.ts](pages/AmericanWebLoanPage.ts)** - Page object with JSDoc

## 🤝 Contributing

This is a demonstration project for interview purposes.

## 📧 Contact

For questions or feedback about this automation framework, please refer to the documentation files or examine the code structure.

---

**Framework Version**: 1.0.0
**Last Updated**: January 2026
**Built with**: Playwright + TypeScript + Page Object Model
