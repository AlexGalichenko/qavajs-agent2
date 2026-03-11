import { After, QavajsPlaywrightWorld } from '@qavajs/playwright';

After({ tags: '@debugAgent' }, async function (this: QavajsPlaywrightWorld) {
    const pages = this.context?.pages() ?? [];
    for (const page of pages) {
        const url = page.url();
        console.log(`URL: ${url}`);
        const ariaTree = await page.locator('body').ariaSnapshot();
        console.log(`ARIA Tree: ${ariaTree}`);
        const frames = page.frames().filter(frame => frame !== page.mainFrame());
        for (const frame of frames) {
            const frameUrl = frame.url();
            console.log(`Frame URL: ${frameUrl}`);
            const frameAriaTree = await frame.locator('body').ariaSnapshot();
            console.log(`Frame ARIA Tree: ${frameAriaTree}`);
        }
    }
});