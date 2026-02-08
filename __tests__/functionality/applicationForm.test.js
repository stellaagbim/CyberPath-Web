const { JSDOM } = require('jsdom');

test('form submission alert', () => {
    const dom = new JSDOM(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <title>Test Form</title>
        </head>
        <body>
            <form id="applicationForm"></form>
            <script>
                document.getElementById('applicationForm').addEventListener('submit', function(event) {
                    alert('Form submitted successfully!');
                });
            </script>
        </body>
        </html>
    `, { runScripts: 'dangerously', resources: 'usable' });

    const form = dom.window.document.getElementById('applicationForm');

    dom.window.alert = jest.fn(); // Mock alert

    const event = new dom.window.Event('submit');
    form.dispatchEvent(event);

    expect(dom.window.alert).toHaveBeenCalledWith('Form submitted successfully!');
});





