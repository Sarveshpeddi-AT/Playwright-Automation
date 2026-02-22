# Playwright Automation

A comprehensive Playwright test automation suite for testing web applications including Spectrum Mobile and other websites.

## Project Structure

```
├── tests/
│   ├── spectrum_mobile_test.spec.ts      # Spectrum Mobile navigation tests
│   ├── spectrum_mobile.spec.ts           # Additional Spectrum Mobile tests  
│   ├── spectrum_phones_positive_negative.spec.ts  # Positive & Negative test cases
│   ├── zara_positive_negative.spec.ts    # Zara website tests
│   └── example.spec.ts                   # Example test file
├── test-results/                         # Test execution results
├── playwright.config.ts                  # Playwright configuration
├── package.json                          # Project dependencies
└── README.md                             # This file
```

## Features

- ✅ Positive and Negative test cases
- ✅ Spectrum Mobile product page testing
- ✅ Spectrum phones page validation
- ✅ E-commerce website automation (Zara)
- ✅ Multi-browser support (Chromium, Firefox, WebKit)
- ✅ Comprehensive error handling
- ✅ HTML test reports

## Prerequisites

- Node.js 14+ installed
- npm installed
- Git installed

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Sarveshpeddi-AT/Playwright-Automation.git
cd Playwright-Automation
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run specific test file
```bash
npx playwright test tests/spectrum_phones_positive_negative.spec.ts
```

### Run tests in headed mode (see browser)
```bash
npx playwright test --headed
```

### Run tests for specific browser
```bash
npx playwright test --project=chromium
```

### Debug mode
```bash
npx playwright test --debug
```

### View HTML report
```bash
npx playwright show-report
```

## Test Cases

### Spectrum Mobile Tests
- **Positive Test**: Navigate to phones page and verify product listings
- **Negative Test**: Invalid product page path returns error/redirect

### Google Search Test
- Search for "Spectrum Mobile" on Google
- Verify search results display

### Spectrum Mobile Navigation
- Navigate to spectrum.com/mobile
- Verify page loads successfully

## Configuration

Edit `playwright.config.ts` to customize:
- Browser configurations
- Test timeout settings
- Screenshot/video capture
- Reporter options
- Base URL

## Example Test Structure

```typescript
import { test, expect } from '@playwright/test';

test('Positive - Load phones page', async ({ page }) => {
  await page.goto('https://www.spectrum.com/mobile/products/phones');
  expect(page.url()).toContain('/mobile/products/phones');
});

test('Negative - Invalid path handling', async ({ page }) => {
  const response = await page.goto('https://www.spectrum.com/mobile/products/invalid');
  expect(response.status()).toBeGreaterThanOrEqual(400);
});
```

## Project Status

✅ Initial test suite created
✅ Positive/Negative test cases implemented
✅ Multi-browser support configured
✅ Test reports enabled

## Future Enhancements

- CI/CD integration with GitHub Actions
- Additional e-commerce website tests
- Performance testing
- Accessibility testing
- Cross-browser visual regression tests

## Support

For issues or questions, please open an issue on the GitHub repository.

## License

MIT License

## Author

Sarvesh Peddi
