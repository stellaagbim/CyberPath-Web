// __tests__/ui.test.js
const { JSDOM } = require('jsdom');

describe('UI Layout Tests', () => {
    let dom;
    beforeAll(() => {
        dom = new JSDOM(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>National Cyber Security Centre</title>
                <link href="style.css" rel="stylesheet" type="text/css"/>
            </head>
            <body>
                <div class="container">
                    <header class="header">
                        <a href="index.html"><img src="Logo_of_National_Cyber_Security_Centre_Ireland.jpeg" alt="NCSC Logo" class="logo"></a>
                        <nav class="navbar">
                            <a href="profile.html" class="nav-item">Security analyst profile</a>
                            <a href="job-specification.html" class="nav-item">Job specification</a>
                            <a href="application.html" class="nav-item">Online application form</a>
                            <a href="course.html" class="nav-item">Course page</a>
                        </nav>
                    </header>
                    <main class="main-content">
                        <h1>National Cyber Security Centre</h1>
                        <p class="info"><a href="info.html" class="info-link">Info</a></p>
                    </main>
                    <footer class="footer">
                        <div class="contact-wrapper">
                            <img src="messages-icon.png" alt="Message Icon" class="contact-icon">
                            <a href="contact.html" class="contact-us">Contact us</a>
                        </div>
                    </footer>
                </div>
                <script src="script.js"></script>
            </body>
            </html>
        `);
    });

    test('navigation menu links', () => {
        const navItems = dom.window.document.querySelectorAll('.nav-item');
        expect(navItems.length).toBe(4);

        const expectedHrefs = ['profile.html', 'job-specification.html', 'application.html', 'course.html'];
        navItems.forEach((item, index) => {
            expect(item.href).toContain(expectedHrefs[index]);
        });
    });

    test('header layout', () => {
        const header = dom.window.document.querySelector('header.header');
        expect(header).not.toBeNull();
        const logo = header.querySelector('.logo');
        expect(logo).not.toBeNull();
        expect(logo.src).toContain('Logo_of_National_Cyber_Security_Centre_Ireland.jpeg');
        expect(logo.alt).toBe('NCSC Logo');
    });

    test('main content layout', () => {
        const main = dom.window.document.querySelector('main.main-content');
        expect(main).not.toBeNull();
        const mainHeading = main.querySelector('h1');
        expect(mainHeading).not.toBeNull();
        expect(mainHeading.textContent).toBe('National Cyber Security Centre');
        const infoLink = main.querySelector('.info-link');
        expect(infoLink).not.toBeNull();
        expect(infoLink.href).toContain('info.html');
    });

    test('footer layout', () => {
        const footer = dom.window.document.querySelector('footer.footer');
        expect(footer).not.toBeNull();
        const contactWrapper = footer.querySelector('.contact-wrapper');
        expect(contactWrapper).not.toBeNull();
        const contactIcon = contactWrapper.querySelector('.contact-icon');
        expect(contactIcon).not.toBeNull();
        expect(contactIcon.src).toContain('messages-icon.png');
        const contactUsLink = contactWrapper.querySelector('.contact-us');
        expect(contactUsLink).not.toBeNull();
        expect(contactUsLink.href).toContain('contact.html');
    });
});
