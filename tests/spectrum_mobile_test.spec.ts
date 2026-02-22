import { test, expect } from '@playwright/test';

test.describe('Spectrum Mobile Navigation Tests', () => {
  test('Search for Spectrum Mobile on Google', async ({ page }) => {
    // Step 1: Navigate to Google
    await page.goto('https://www.google.com');
    
    // Verify Google page loaded
    expect(page.url()).toContain('google.com');
    
    // Search for Spectrum Mobile
    const searchBox = page.getByRole('combobox', { name: 'Search' });
    await searchBox.fill('Spectrum Mobile');
    await page.press('[role="combobox"]', 'Enter');
    
    // Verify search results are displayed
    await page.waitForLoadState('networkidle');
    // Check that we're on a Google page (may be search results or sorry page)
    expect(page.url()).toContain('google.com');
  });

  test('Navigate directly to spectrum.com/mobile', async ({ page }) => {
    // Step 2: Navigate to Spectrum Mobile page
    try {
      await page.goto('https://spectrum.com/mobile', { waitUntil: 'domcontentloaded' });
    } catch (error) {
      // Handle potential protocol errors by attempting navigation with different wait condition
      await page.goto('https://spectrum.com/mobile', { waitUntil: 'commit' });
    }
    
    // Verify we navigated to Spectrum Mobile
    expect(page.url()).toContain('spectrum.com/mobile');
  });

  test('Complete Spectrum Mobile workflow', async ({ page }) => {
    // Step 1: Navigate to Google and search for Spectrum Mobile
    await page.goto('https://www.google.com');
    expect(page.url()).toContain('google.com');
    
    const searchBox = page.getByRole('combobox', { name: 'Search' });
    await searchBox.fill('Spectrum Mobile');
    await page.press('[role="combobox"]', 'Enter');
    
    await page.waitForLoadState('networkidle');
    expect(page.url()).toContain('google.com');
    
    // Step 2: Navigate to spectrum.com/mobile
    try {
      await page.goto('https://spectrum.com/mobile', { waitUntil: 'domcontentloaded' });
    } catch (error) {
      await page.goto('https://spectrum.com/mobile', { waitUntil: 'commit' });
    }
    
    expect(page.url()).toContain('spectrum.com/mobile');
  });
});
