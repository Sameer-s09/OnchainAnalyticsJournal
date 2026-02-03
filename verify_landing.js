const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    try {
        console.log("Navigating to http://localhost:3000...");
        await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

        // Screenshot 1: Initial State (Breathing Text)
        await page.screenshot({ path: 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\f398ffeb-ede2-4fa0-b568-0d24ab75d8d3\\landing_initial.png', fullPage: true });
        console.log("Captured Initial State.");

        // Fill Input and Submit to trigger Wave Animation
        await page.getByPlaceholder('Enter Solana Address...').fill('8xF4...j9Lq');
        await page.getByRole('button').click();
        console.log("Clicked Submit...");

        // Wait for transition start (approx 500ms)
        await page.waitForTimeout(500);

        // Screenshot 2: Wave Animation State
        await page.screenshot({ path: 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\f398ffeb-ede2-4fa0-b568-0d24ab75d8d3\\landing_wave.png', fullPage: true });
        console.log("Captured Wave Animation State.");

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await browser.close();
    }
})();
