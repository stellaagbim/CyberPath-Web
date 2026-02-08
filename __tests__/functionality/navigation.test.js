const { JSDOM } = require('jsdom');

test('navigation links', () => {
    const dom = new JSDOM(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <title>Test Navigation</title>
            <link href="style.css" rel="stylesheet" type="text/css"/>
        </head>
        <body>
            <nav class="navbar">
                <a href="profile.html" class="nav-item">Security analyst profile</a>
                <a href="job-specification.html" class="nav-item">Job specification</a>
                <a href="application.html" class="nav-item">Online application form</a>
                <a href="course.html" class="nav-item">Course page</a>
            </nav>
        </body>
        </html>
    `);

    const navItems = dom.window.document.querySelectorAll('.nav-item');
    const expectedHrefs = ['profile.html', 'job-specification.html', 'application.html', 'course.html'];

    navItems.forEach((item, index) => {
        expect(item.href).toContain(expectedHrefs[index]);
    });
});



