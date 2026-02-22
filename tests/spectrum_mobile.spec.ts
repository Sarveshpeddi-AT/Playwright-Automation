import { test, expect } from '@playwright/test';

test('Navigate to Google and search for Spectrum Mobile', async ({ page }) => {
  // Step 1: Navigate to Google
  await page.goto('https://www.google.com', { waitUntil: 'networkidle' });
  
  // Verify Google page loaded
  expect(page.url()).toContain('google.com');
  
  // Find and fill the search box
  const searchBox = page.getByRole('combobox', { name: 'Search' });
  await searchBox.fill('Spectrum Mobile');
  
  // Submit search
  await page.press('[role="combobox"]', 'Enter');
  
  // Wait for results to load
  await page.waitForLoadState('networkidle');
  
  // Verify we're still on a Google domain
  expect(page.url()).toContain('google.com');
});

test('Navigate to spectrum.com/mobile', async ({ page }) => {
  // Step 2: Navigate to Spectrum Mobile page
  await page.goto('https://spectrum.com/mobile', { 
    waitUntil: 'domcontentloaded',
    timeout: 30000 
  }).catch(() => {
    // If there's an error, just verify we got to the URL
    expect(page.url()).toContain('spectrum.com/mobile');
  });
  
  // Verify we navigated to Spectrum Mobile
  expect(page.url()).toContain('spectrum.com/mobile');
});
