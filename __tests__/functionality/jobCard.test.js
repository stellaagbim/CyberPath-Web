const { JSDOM } = require('jsdom');

test('job card expansion', () => {
    const dom = new JSDOM(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <title>Test Job Card</title>
        </head>
        <body>
            <div class="job-card" ondblclick="expandCard(this)">
                <h2>Job Title</h2>
                <p>Job Description</p>
            </div>
            <script>
                function expandCard(card) {
                    if (card.style.width === "30%") {
                        card.style.width = "100%";
                    } else {
                        card.style.width = "30%";
                    }
                }
            </script>
        </body>
        </html>
    `, { runScripts: 'dangerously', resources: 'usable' });

    const jobCard = dom.window.document.querySelector('.job-card');
    jobCard.style.width = "30%"; // Initial width

    jobCard.dispatchEvent(new dom.window.MouseEvent('dblclick', {
        bubbles: true,
        cancelable: true,
        view: dom.window
    }));

    expect(jobCard.style.width).toBe("100%");

    jobCard.dispatchEvent(new dom.window.MouseEvent('dblclick', {
        bubbles: true,
        cancelable: true,
        view: dom.window
    }));

    expect(jobCard.style.width).toBe("30%");
});
