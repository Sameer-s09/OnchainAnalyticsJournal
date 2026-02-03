const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    try {
        console.log("Navigating to http://localhost:3000...");
        await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

        // Get the FULL HTML of the input element
        const inputHTML = await page.evaluate(() => {
            const input = document.querySelector('input[type="text"]');
            return input ? input.outerHTML : 'INPUT NOT FOUND';
        });
        console.log("Input HTML:", inputHTML);

        // Get computed styles
        const styles = await page.evaluate(() => {
            const input = document.querySelector('input[type="text"]');
            if (!input) return {};
            const computed = window.getComputedStyle(input);
            return {
                color: computed.color,
                backgroundColor: computed.backgroundColor,
                className: input.className
            };
        });
        console.log("Computed styles:", JSON.stringify(styles, null, 2));

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await browser.close();
    }
})();
