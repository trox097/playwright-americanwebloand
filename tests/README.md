# American Web Loan - Test Suite

## Overview
Professional automation test suite for the American Web Loan application form. Tests validate the loan application workflow including form field population and submission.

## Test Coverage

### Core Functionality
- ✅ Complete loan application submission
- ✅ Individual field validation (First Name, Last Name, Email, SSN)
- ✅ Form field presence verification
- ✅ Sequential field population

### Validation Tests
- ✅ Special characters handling in name fields
- ✅ Email format validation
- ✅ SSN last 4 digits validation

## Running Tests

### Run All Tests
```bash
npm test
```

### Run in Headed Mode (Visible Browser)
```bash
npm run test:headed
```

### Run Specific Test File
```bash
npx playwright test tests/americanWebLoan.spec.ts
```

### Run in Debug Mode
```bash
npm run test:debug
```

### Run in UI Mode (Interactive)
```bash
npm run test:ui
```

### Run Only Chromium
```bash
npm run test:chrome
```

## Test Data

Test data is centralized in [utils/testData.ts](../utils/testData.ts):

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

## Page Object Model

The test suite follows POM best practices:

- **AmericanWebLoanPage** - Encapsulates all loan form interactions
- **BasePage** - Provides common page operations
- **Fixtures** - Auto-inject page objects into tests

## Architecture

```
tests/
├── americanWebLoan.spec.ts    # Main test suite
└── README.md                   # This file

pages/
└── AmericanWebLoanPage.ts     # Loan form page object

fixtures/
└── baseTest.ts                 # Test fixtures with page objects
```

## Key Features

1. **Maintainable**: Page Object Model separates UI logic from tests
2. **Reusable**: Fixtures auto-inject page objects
3. **Readable**: AAA pattern (Arrange, Act, Assert)
4. **Professional**: Enterprise-grade structure and documentation
5. **Comprehensive**: Multiple validation scenarios covered

## Viewing Results

### HTML Report
```bash
npm run report
```

### Screenshots & Videos
- Screenshots: `test-results/` (on failure)
- Videos: `test-results/` (on failure)
- Traces: `test-results/` (on retry)

## Troubleshooting

### Test Timeout
If tests timeout, increase the timeout in [playwright.config.ts](../playwright.config.ts):
```typescript
timeout: 60 * 1000,  // 60 seconds
```

### Element Not Found
Verify VPN is active if accessing the site requires it. The form uses these selectors:
- First Name: `#firstName`
- Last Name: `#lastName`
- Email: `#email`
- SSN: `#ssn`
- Submit: `input[type="submit"].btn-default`

## Best Practices Implemented

✅ **Separation of Concerns** - UI interactions in Page Objects, logic in tests
✅ **DRY Principle** - Reusable methods and fixtures
✅ **Clear Test Structure** - AAA pattern with descriptive names
✅ **Type Safety** - Full TypeScript implementation
✅ **Documentation** - JSDoc comments on all public methods
✅ **Data Management** - Centralized test data
✅ **Error Handling** - Screenshots and traces on failure
