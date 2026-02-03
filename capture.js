const { chromium } = require('playwright');
const path = require('path');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    try {
        console.log("Navigating to http://localhost:3000...");
        await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
        console.log("Page loaded.");

        // Take Screenshot
        const screenshotPath = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\f398ffeb-ede2-4fa0-b568-0d24ab75d8d3\\debug_screenshot.png';
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Screenshot saved to ${screenshotPath}`);

        // Diagnostics
        const title = await page.title();
        console.log(`Page Title: ${title}`);

        // Check for Sidebar (Assuming it has a specific class or role, looking for "nav" or text "Dashboard")
        const sidebar = await page.$('nav'); // Sidebar usually is a nav or contains nav
        const sidebarVisible = sidebar ? await sidebar.isVisible() : false;
        console.log(`Sidebar Element Found: ${!!sidebar}`);
        console.log(`Sidebar Visible: ${sidebarVisible}`);

        // Check for "SolEdge" text (Landing Page Header)
        const header = await page.getByText('SolEdge').first();
        const headerVisible = await header.isVisible();
        console.log(`"SolEdge" Header Visible: ${headerVisible}`);

        // Check for "Connect" or "Enter" button
        const button = await page.getByRole('button', { name: /Whale/i }).first(); // The demo button
        const buttonVisible = await button.isVisible();
        console.log(`"Whale Wallet" Button Visible: ${buttonVisible}`);

        // Check DOM for verification
        const bodyClass = await page.eval('body', el => el.className);
        console.log(`Body Classes: ${bodyClass}`);

    } catch (error) {
        console.error('Error identifying page:', error);
    } finally {
        await browser.close();
    }
})();
