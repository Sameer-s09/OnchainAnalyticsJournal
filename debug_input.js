const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    try {
        console.log("Navigating to http://localhost:3000...");
        await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

        // Screenshot
        await page.screenshot({ path: 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\f398ffeb-ede2-4fa0-b568-0d24ab75d8d3\\current_landing.png', fullPage: true });
        console.log("Screenshot saved.");

        // Get the actual class of the input container
        const containerClass = await page.evaluate(() => {
            const form = document.querySelector('form');
            if (!form) return 'FORM NOT FOUND';
            const container = form.querySelector('div.w-full');
            return container ? container.className : 'CONTAINER NOT FOUND';
        });
        console.log("Input container classes:", containerClass);

        // Get the input text color
        const inputColor = await page.evaluate(() => {
            const input = document.querySelector('input[type="text"]');
            if (!input) return 'INPUT NOT FOUND';
            return window.getComputedStyle(input).color;
        });
        console.log("Input text color:", inputColor);

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await browser.close();
    }
})();
