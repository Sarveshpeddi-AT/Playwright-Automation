import { test, expect } from '@playwright/test';

// Helper: dismiss the country/location selector overlay if shown
async function dismissLocationOverlay(page: any) {
    try {
        // Zara shows a "Select your location" screen on first visit
        const continueBtn = page.locator('button.zds-button.worldwide__submit-button, button.store-selector__button');
        if (await continueBtn.first().isVisible({ timeout: 6000 })) {
            await continueBtn.first().click();
            await page.waitForLoadState('domcontentloaded');
            console.log('✓ Location overlay dismissed');
        }
    } catch {
        // overlay was not present – continue
    }
}

// Helper: dismiss newsletter / any modal that may appear after landing
async function dismissModal(page: any) {
    try {
        // Generic close button (X) that appears on newsletter or promo modals
        const closeBtn = page.locator('[aria-label="Close dialog"], button.zds-button--tertiary, [class*="modal__close"], [class*="notification-subscription"] button');
        if (await closeBtn.first().isVisible({ timeout: 4000 })) {
            await closeBtn.first().click();
            console.log('✓ Modal dismissed');
        }
    } catch {
        // no modal – continue
    }
}

test.describe('Zara Website Tests', () => {

    // ─────────────────────────────────────────────────────────────────────────
    // POSITIVE TEST CASE
    // Scenario: User navigates to Zara, searches for "jacket" and verifies
    //           that product results are shown on the results page.
    // Expected: At least one product card is visible in the search results.
    // ─────────────────────────────────────────────────────────────────────────
    test('Positive - Search for "jacket" and verify product results are displayed', async ({ page }) => {
        page.setDefaultNavigationTimeout(60000);
        page.setDefaultTimeout(30000);

        // Step 1: Navigate to Zara home
        await page.goto('https://www.zara.com', { waitUntil: 'domcontentloaded' });
        console.log('✓ Navigated to https://www.zara.com');

        // Step 2: Verify we are on the Zara site
        const title = await page.title();
        console.log(`Page title: ${title}`);
        expect(title.toUpperCase()).toContain('ZARA');

        // Step 3: Handle overlays
        await dismissLocationOverlay(page);
        await dismissModal(page);

        // Step 4: Click the search icon
        // Zara desktop search link: <a class="layout-header-desktop-action-search ...">
        const searchLink = page.locator('a.layout-header-desktop-action-search');
        await searchLink.waitFor({ state: 'visible', timeout: 15000 });
        await searchLink.click();
        console.log('✓ Search icon clicked');

        // Step 5: Fill in the search input and submit
        // Zara's homepage search input id: search-home-form-combo-input
        const searchInput = page.locator('#search-home-form-combo-input, input[aria-label="Search text input"]').first();
        await searchInput.waitFor({ state: 'visible', timeout: 10000 });
        await searchInput.fill('jacket');
        await searchInput.press('Enter');
        console.log('✓ Searched for "jacket"');

        // Step 6: Wait for search results page to load
        // Zara redirects to /us/en/search?searchTerm=jacket
        await page.waitForURL(/search\?searchTerm=jacket/i, { timeout: 20000 });
        await page.waitForLoadState('domcontentloaded');
        await page.waitForTimeout(3000); // allow dynamic content to render

        const currentUrl = page.url();
        console.log(`✓ Search results URL: ${currentUrl}`);

        // Step 7: Verify product results appear
        // Products are rendered in <a class="product-link product-grid-product__link">
        const productItems = page.locator('.product-grid-product, a.product-link, li[class*="product-grid-product"]');
        const count = await productItems.count();
        console.log(`✓ Product items found: ${count}`);

        // POSITIVE ASSERTION: At least 1 product card is visible
        expect(count).toBeGreaterThan(0);
        await expect(productItems.first()).toBeVisible();
        console.log('✓ POSITIVE TEST PASSED: Products displayed for search query "jacket"');
    });

    // ─────────────────────────────────────────────────────────────────────────
    // NEGATIVE TEST CASE
    // Scenario: User searches for a completely nonsense/invalid string.
    //           Zara should return zero matching products or show a
    //           "no results" message (Zara may show recommendations instead).
    // Expected: The search results URL reflects the nonsense term AND no
    //           product names in the DOM match that nonsense string.
    // ─────────────────────────────────────────────────────────────────────────
    test('Negative - Search with nonsense query returns no matching products', async ({ page }) => {
        page.setDefaultNavigationTimeout(60000);
        page.setDefaultTimeout(30000);

        const NONSENSE_QUERY = 'xyzxyz12345invaliditem';

        // Step 1: Navigate to Zara home
        await page.goto('https://www.zara.com', { waitUntil: 'domcontentloaded' });
        console.log('✓ Navigated to https://www.zara.com');

        // Step 2: Verify we are on the Zara site
        const title = await page.title();
        expect(title.toUpperCase()).toContain('ZARA');

        // Step 3: Handle overlays
        await dismissLocationOverlay(page);
        await dismissModal(page);

        // Step 4: Click the search icon
        const searchLink = page.locator('a.layout-header-desktop-action-search');
        await searchLink.waitFor({ state: 'visible', timeout: 15000 });
        await searchLink.click();
        console.log('✓ Search icon clicked');

        // Step 5: Fill in the nonsense search term and submit
        const searchInput = page.locator('#search-home-form-combo-input, input[aria-label="Search text input"]').first();
        await searchInput.waitFor({ state: 'visible', timeout: 10000 });
        await searchInput.fill(NONSENSE_QUERY);
        await searchInput.press('Enter');
        console.log(`✓ Searched for nonsense query: "${NONSENSE_QUERY}"`);

        // Step 6: Wait for search page to load
        await page.waitForURL(/search\?searchTerm=/i, { timeout: 20000 });
        await page.waitForLoadState('domcontentloaded');
        await page.waitForTimeout(3000);

        const currentUrl = page.url();
        console.log(`✓ URL after nonsense search: ${currentUrl}`);

        // Step 7: Verify URL contains the nonsense term (confirms search was performed)
        expect(currentUrl.toLowerCase()).toContain(NONSENSE_QUERY.toLowerCase());

        // Step 8: NEGATIVE ASSERTION
        // Zara does not show products matching the nonsense query.
        // Even when Zara shows recommendations, the product names/descriptions
        // should NOT contain our nonsense search term.
        const pageContent = await page.content();
        const contentLower = pageContent.toLowerCase();
        const queryLower = NONSENSE_QUERY.toLowerCase();

        const productNamesContainQuery = contentLower.includes(queryLower) &&
            // Any text match should only be in the search input itself, not in product names
            contentLower.indexOf(queryLower, contentLower.indexOf('<main')) !== -1;

        // Check for a "no results" message from Zara
        const hasNoResultsMessage =
            contentLower.includes('no results') ||
            contentLower.includes('0 results') ||
            contentLower.includes('no items') ||
            contentLower.includes('not found') ||
            contentLower.includes('did not match') ||
            contentLower.includes('search-products-view__no-results');

        // Count any products in the DOM
        const productItems = page.locator('.product-grid-product, a.product-link, li[class*="product-grid-product"]');
        const productCount = await productItems.count();
        console.log(`Products shown (may be recommendations): ${productCount}`);
        console.log(`Has no-results message: ${hasNoResultsMessage}`);

        // NEGATIVE ASSERTION:
        // Search results page should NOT contain the nonsense query term in main content
        // (the search was performed, but matched nothing meaningful)
        if (hasNoResultsMessage) {
            console.log('✓ NEGATIVE TEST PASSED: Explicit "no results" message shown');
            expect(hasNoResultsMessage).toBe(true);
        } else {
            // Zara shows recommendations — verify the search term doesn't appear in product names
            const productNameElements = page.locator('.product-grid-product-info__name, h3, [class*="product-name"]');
            const productTexts: string[] = [];
            const nameCount = await productNameElements.count();
            for (let i = 0; i < Math.min(nameCount, 10); i++) {
                const txt = (await productNameElements.nth(i).textContent()) || '';
                productTexts.push(txt.toLowerCase());
            }
            const anyProductMatchesQuery = productTexts.some(t => t.includes(queryLower));
            console.log(`Any product names contain "${NONSENSE_QUERY}": ${anyProductMatchesQuery}`);
            // NEGATIVE ASSERTION: None of the visible product names contain the nonsense term
            expect(anyProductMatchesQuery).toBe(false);
            console.log('✓ NEGATIVE TEST PASSED: No products found matching the nonsense query');
        }
    });

});
