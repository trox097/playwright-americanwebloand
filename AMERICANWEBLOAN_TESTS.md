# American Web Loan - Automated Test Suite

## Executive Summary

Professional Playwright automation framework for testing the American Web Loan application form. Built following enterprise-grade QA practices with Page Object Model architecture.

## Quick Start

```bash
# Run all tests
npm test

# Run with visible browser
npm run test:headed

# Run specific test file
npx playwright test tests/americanWebLoan.spec.ts

# View HTML report
npm run report
```

## Test Suite Details

### Test File
[tests/americanWebLoan.spec.ts](tests/americanWebLoan.spec.ts)

### Test Scenarios (10 Total)

#### Functional Tests
1. **Complete loan application submission** - End-to-end workflow validation
2. **Form fields presence check** - Verifies all required fields are displayed
3. **First name field validation** - Input and retrieval verification
4. **Last name field validation** - Input and retrieval verification
5. **Email field validation** - Input and retrieval verification
6. **SSN field validation** - Input and retrieval verification
7. **Sequential field population** - Multi-field workflow test

#### Validation Tests
8. **Special characters in names** - Handles hyphens and apostrophes
9. **Email format validation** - Accepts complex email formats
10. **SSN digit validation** - Verifies exactly 4 digits

## Architecture

### Page Object Model
```
AmericanWebLoanPage
├── navigateToApplication()
├── enterFirstName(firstName)
├── enterLastName(lastName)
├── enterEmail(email)
├── enterSSNLastFour(ssnLastFour)
├── clickApplyNow()
├── submitLoanApplication()  // Complete workflow
└── verifyFormFieldsPresent()
```

### Test Structure
- **Arrange** - Set up test data
- **Act** - Execute page interactions
- **Assert** - Verify expected outcomes

### Key Files

| File | Purpose |
|------|---------|
| `pages/AmericanWebLoanPage.ts` | Page Object for loan form |
| `tests/americanWebLoan.spec.ts` | Test specifications |
| `fixtures/baseTest.ts` | Test fixtures with page objects |
| `utils/testData.ts` | Centralized test data |
| `playwright.config.ts` | Framework configuration |

## Form Selectors

```typescript
firstName:   #firstName
lastName:    #lastName
email:       #email
ssn:         #ssn
submit:      input[type="submit"].btn-default
```

## Test Data

Located in [utils/testData.ts](utils/testData.ts):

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

## Professional Features

✅ **Page Object Model** - Maintainable and scalable architecture
✅ **TypeScript** - Type safety and IntelliSense
✅ **Custom Fixtures** - Auto-injection of page objects
✅ **Centralized Test Data** - Single source of truth
✅ **Comprehensive Documentation** - JSDoc on all methods
✅ **AAA Pattern** - Clear test structure
✅ **Multi-browser Support** - Chrome, Firefox, Safari, Edge
✅ **Screenshot on Failure** - Automatic debugging artifacts
✅ **Video Recording** - Failure reproduction
✅ **Trace Collection** - Detailed debugging data
✅ **HTML Reports** - Professional test results

## Running Tests

### All Browsers
```bash
npm test
```

### Specific Browser
```bash
npm run test:chrome    # Chromium only
npm run test:firefox   # Firefox only
npm run test:webkit    # WebKit only
```

### Debug Mode
```bash
npm run test:debug     # Step-through debugging
npm run test:ui        # Interactive UI mode
```

### Headed Mode (See Browser)
```bash
npm run test:headed
```

## Test Results

All 10 tests passing:
- ✅ Form submission workflow
- ✅ Field presence validation
- ✅ Individual field inputs
- ✅ Sequential operations
- ✅ Special character handling
- ✅ Email format validation
- ✅ SSN digit validation

**Average Execution Time**: ~39 seconds for full suite

## Reporting

### HTML Report
```bash
npm run report
```
Opens interactive HTML report with:
- Test results by browser
- Screenshots and videos
- Execution traces
- Error details

### Artifacts Location
- Screenshots: `test-results/`
- Videos: `test-results/`
- Traces: `test-results/`
- HTML Report: `reports/html-report/`

## Configuration

### Playwright Config
- **Base URL**: https://www.americanwebloan.com/
- **Timeout**: 30 seconds per test
- **Navigation Timeout**: 30 seconds
- **Retries**: 0 local, 2 on CI
- **Parallel Execution**: Enabled
- **Screenshots**: On failure
- **Videos**: On failure
- **Traces**: On first retry

### Supported Browsers
- Chromium (Desktop & Mobile)
- Firefox
- WebKit
- Microsoft Edge
- Google Chrome

## Best Practices Implemented

### Code Quality
- Type-safe TypeScript implementation
- ESLint-compliant code structure
- Comprehensive JSDoc documentation
- Consistent naming conventions

### Test Design
- Single responsibility per test
- Independent test execution
- No test interdependencies
- Reusable helper methods

### Maintainability
- Page Object Model pattern
- Centralized test data
- Configuration management
- Clear separation of concerns

### Debugging
- Automatic screenshots on failure
- Video recording on failure
- Execution traces available
- Detailed error messages

## Extending Tests

### Add New Test
```typescript
test('should validate new scenario', async ({ loanPage }) => {
    // Arrange
    const testData = { /* ... */ };

    // Act
    await loanPage.submitLoanApplication(/* ... */);

    // Assert
    expect(/* ... */).toBe(/* ... */);
});
```

### Add New Page Object Method
```typescript
async newMethod(): Promise<void> {
    // Implementation
}
```

### Update Test Data
Edit [utils/testData.ts](utils/testData.ts) to add new test scenarios.

## Troubleshooting

### VPN Required
Ensure VPN is active when running tests if the site requires it.

### Test Timeout
Increase timeout in [playwright.config.ts](playwright.config.ts):
```typescript
timeout: 60 * 1000,
```

### Element Not Found
Verify selectors match current site structure using:
```bash
npx playwright codegen https://www.americanwebloan.com/
```

## CI/CD Integration

Ready for CI/CD pipelines:
- GitHub Actions
- GitLab CI
- Jenkins
- Azure DevOps

Example GitHub Actions:
```yaml
- name: Run Playwright tests
  run: npm test

- name: Upload test results
  uses: actions/upload-artifact@v3
  if: always()
  with:
    name: playwright-report
    path: reports/
```

## Contact & Support

For issues or questions:
1. Check [tests/README.md](tests/README.md) for detailed test documentation
2. Review [README.md](README.md) for framework documentation
3. Examine HTML reports for failure details
4. Review screenshots/videos in test-results

---

**Framework Version**: 1.0.0
**Last Updated**: 2026-01-20
**Playwright Version**: 1.57.0
**Node Version**: 16+
