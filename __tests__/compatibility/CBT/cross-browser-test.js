
const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');
const chrome = require('selenium-webdriver/chrome');
const firefox = require('selenium-webdriver/firefox');
const safari = require('selenium-webdriver/safari');


const browsers = [
    { browserName: 'chrome', options: new chrome.Options() },
    { browserName: 'firefox', options: new firefox.Options() },
    { browserName: 'safari', options: new safari.Options() }

];

const pages = [
    'file:///Users/acsb/Downloads/Unit6Project/index.html',
    'file:///Users/acsb/Downloads/Unit6Project/profile.html',
    'file:///Users/acsb/Downloads/Unit6Project/job-specification.html',
    'file:///Users/acsb/Downloads/Unit6Project/application.html',
    'file:///Users/acsb/Downloads/Unit6Project/course.html',
    'file:///Users/acsb/Downloads/Unit6Project/contact.html',
    'file:///Users/acsb/Downloads/Unit6Project/info.html'
];

describe('Cross-browser testing', () => {
    jest.setTimeout(30000); // Set timeout to 30 seconds

    browsers.forEach(({ browserName, options }) => {
        test(`Testing on ${browserName}`, async () => {
            let driver = await new Builder().forBrowser(browserName).setChromeOptions(options).build();
            try {
                console.log(`Testing on ${browserName}`);

                for (const page of pages) {
                    await driver.get(page);

                    // Verify page title is not empty (basic check)
                    let title = await driver.getTitle();
                    assert(title.length > 0);

                    console.log(`Passed on ${browserName} for page ${page}`);
                }
            } catch (error) {
                console.error(`Failed on ${browserName}: ${error.message}`);
            } finally {
                await driver.quit();
            }
        });
    });
});



