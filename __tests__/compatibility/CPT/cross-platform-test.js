const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');
const browserstack = require('browserstack-local');
const httpServer = require('http-server');

// Define capabilities for different platforms and devices
const capabilitiesList = [
    // Windows 10 - Desktop
    {
        'bstack:options': {
            'os': 'Windows',
            'osVersion': '10',
            'local': 'true',
            'localIdentifier': 'my-local-identifier',  // Ensure this matches the localIdentifier used to start BrowserStack Local
            'seleniumVersion': '3.14.0',
            'userName': 'sbc_KTjuE5', // Browser stack username
            'accessKey': 'zRZSctwdtmYKpAnsxqsA'  // Browser stack access key
        },
        'browserName': 'Chrome',
        'browserVersion': 'latest',
    },
    // macOS - Desktop
    {
        'bstack:options': {
            'os': 'OS X',
            'osVersion': 'Catalina',
            'local': 'true',
            'localIdentifier': 'my-local-identifier',  // Ensure this matches the localIdentifier used to start BrowserStack Local
            'seleniumVersion': '3.14.0',
            'userName': 'sbc_KTjuE5',  // Browser stack username
            'accessKey': 'zRZSctwdtmYKpAnsxqsA'  // Browser stack access key
        },
        'browserName': 'Safari',
        'browserVersion': 'latest',
    },
    // macOS - Laptop
    {
        'bstack:options': {
            'os': 'OS X',
            'osVersion': 'Monterey',
            'local': 'true',
            'localIdentifier': 'my-local-identifier',  // Ensure this matches the localIdentifier used to start BrowserStack Local
            'seleniumVersion': '3.14.0',
            'userName': 'sbc_KTjuE5',  // Browser stack username
            'accessKey': 'zRZSctwdtmYKpAnsxqsA'  // Browser stack access key
        },
        'browserName': 'Safari',
        'browserVersion': 'latest',
    },
    // iOS - iPhone
    {
        'bstack:options': {
            'os': 'iOS',
            'osVersion': '15',
            'deviceName': 'iPhone 13',
            'realMobile': 'true',
            'local': 'true',
            'localIdentifier': 'my-local-identifier',  // Ensure this matches the localIdentifier used to start BrowserStack Local
            'userName': 'sbc_KTjuE5', // Browser stack username
            'accessKey': 'zRZSctwdtmYKpAnsxqsA' // Browser stack access key 
        },
        'browserName': 'Safari',
    },
    // iOS - iPad
    {
        'bstack:options': {
            'os': 'iOS',
            'osVersion': '15',
            'deviceName': 'iPad Pro 12.9 2021',
            'realMobile': 'true',
            'local': 'true',
            'localIdentifier': 'my-local-identifier',  // Ensure this matches the localIdentifier used to start BrowserStack Local
            'userName': 'sbc_KTjuE5', // Browser stack username
            'accessKey': 'zRZSctwdtmYKpAnsxqsA' // Browser stack access key
        },
        'browserName': 'Safari',
    },
    // Android - Smartphone
    {
        'bstack:options': {
            'os': 'Android',
            'osVersion': '12.0',
            'deviceName': 'Samsung Galaxy S21',
            'realMobile': 'true',
            'local': 'true',
            'localIdentifier': 'my-local-identifier',  // Ensure this matches the localIdentifier used to start BrowserStack Local
            'userName': 'sbc_KTjuE5', // Browser stack username
            'accessKey': 'zRZSctwdtmYKpAnsxqsA' // Browser stack access key
        },
        'browserName': 'Chrome',
    },
    // Android - Tablet
    {
        'bstack:options': {
            'os': 'Android',
            'osVersion': '12.0',
            'deviceName': 'Samsung Galaxy Tab S7',
            'realMobile': 'true',
            'local': 'true',
            'localIdentifier': 'my-local-identifier',  // Ensure this matches the localIdentifier used to start BrowserStack Local
            'userName': 'sbc_KTjuE5', // Browser stack username
            'accessKey': 'zRZSctwdtmYKpAnsxqsA' // Browser stack access key
        },
        'browserName': 'Chrome',
    },
];

const pages = [
    'http://127.0.0.1:5500/index.html',
    'http://127.0.0.1:5500/profile.html',
    'http://127.0.0.1:5500/job-specification.html',
    'http://127.0.0.1:5500/application.html',
    'http://127.0.0.1:5500/course.html',
    'http://127.0.0.1:5500/contact.html',
    'http://127.0.0.1:5500/info.html'
];

// Start the local server and BrowserStack Local
const local = new browserstack.Local();
const localArgs = { 'key': 'zRZSctwdtmYKpAnsxqsA', 'forcelocal': true, 'localIdentifier': 'my-local-identifier', 'port': 45691 };

local.start(localArgs, async function (error) {
    if (error) {
        console.error('Error starting BrowserStack Local:', error);
        return;
    }

    console.log('BrowserStack Local started successfully');

    // Verify local connection
    local.isRunning(function (status) {
        if (status) {
            console.log('BrowserStack Local is running');
        } else {
            console.error('BrowserStack Local failed to start');
            return;
        }
    });

    // Set up the local server
    const server = httpServer.createServer({ root: '/Users/acsb/Downloads/Unit6Project' });
    server.listen(8000, async () => {
        console.log('Local server running at http://localhost:8000');

        try {
            for (const capabilities of capabilitiesList) {
                let driver = await new Builder().usingServer('https://hub-cloud.browserstack.com/wd/hub').withCapabilities(capabilities).build();
                try {
                    for (const page of pages) {
                        await driver.get(page);

                        // Verify page title is not empty (basic check)
                        let title = await driver.getTitle();
                        assert(title.length > 0);

                        console.log(`Passed on ${capabilities['bstack:options'].os} - ${capabilities['bstack:options'].deviceName || 'Desktop'} for page ${page}`);
                    }
                } finally {
                    await driver.quit();
                }
            }
        } catch (err) {
            console.error('Error during testing:', err);
        } finally {
            local.stop(function () {
                console.log("Stopped BrowserStack Local");
                server.close();
            });
        }
    });
});





