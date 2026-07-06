import {Before, After, BeforeAll, AfterAll, AfterStep} from '@cucumber/cucumber';
import {Browser, chromium} from "@playwright/test";
import { pageFixture } from './browserContextFixtures';
import * as fs from "fs";
import * as allure from 'allure-js-commons';

let browser: Browser;

BeforeAll(async function(){
    console.log("Creating folders...");
    const folders = ["reports/allure-results", "reports/allure-report", "reports/screenshots", "reports/videos"];
    folders.forEach(folder => {
        if (!fs.existsSync(folder)) {
            fs.mkdirSync(folder, { recursive: true });
            console.log(`Created folder: ${folder}`);
        }
    });
});

AfterAll(async function() {
    console.log("All tests completed");
});

Before({timeout: 60000}, async function() {
    console.log("Starting browser...");
    try {
        browser = await chromium.launch({ 
            headless: false,
            timeout: 30000
        });
        pageFixture.context = await browser.newContext({
            viewport: {width: 1920, height: 1080}
        });
        pageFixture.page = await pageFixture.context.newPage();
        console.log("Browser started successfully");
    } catch (error) {
        if (error instanceof Error) {
            console.error("❌ Error in Before hook:", error.message);
        } else {
            console.error("❌ Unknown error in Before hook:", error);
        }
        throw error;
    }
});

After(async function({result}) {
    console.log("Cleaning up...");
    
    // Take screenshot on failure - ONLY if page exists
    if(result?.status === 'FAILED' && pageFixture.page) {
        try {
            const screenshotPath = `reports/screenshots/Failure-${Date.now()}.png`;
          
            // Attach to report
            const screenshot = await pageFixture.page.screenshot({
                path:screenshotPath,
                fullPage:true
            });
            await this.attach(screenshot, 'image/png');
        } catch (error) {
            if (error instanceof Error) {
                console.log("❌ Could not save screenshot:", error.message);
            } else {
                console.log("❌ Could not save screenshot - Unknown error");
            }
        }
    }
    
    // Close browser
    try {
        if (pageFixture.page) {
            await pageFixture.page.close();
            console.log("✅ Page closed");
        }
        if (pageFixture.context) {
            await pageFixture.context.close();
            console.log("✅ Context closed");
        }
        if (browser) {
            await browser.close();
            console.log("✅ Browser closed");
        }
        console.log("✅ Cleanup completed");
    } catch (error) {
        if (error instanceof Error) {
            console.log("❌ Error during cleanup:", error.message);
        } else {
            console.log("❌ Unknown error during cleanup");
        }
    }
});

AfterStep(async function (step) {
    const page = pageFixture.page;
    if (!page) return;

    try {
        const screenshot = await page.screenshot({ fullPage: true });

        const stepName = step.pickleStep?.text ?? 'step';
        const safeName = stepName
            .replace(/[^a-z0-9]/gi, '_')
            .substring(0, 80);

        await this.attach(screenshot, 'image/png');

    } catch (err) {
        console.log('Step screenshot failed:', err);
    }
});