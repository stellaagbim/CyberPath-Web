const { JSDOM } = require('jsdom');

test('profile display', () => {
    const dom = new JSDOM(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <title>Security Analyst Profile</title>
            <link href="style.css" rel="stylesheet" type="text/css"/>
        </head>
        <body>
            <div class="profile-container">
                <div class="profile-card">
                    <div class="profile-image">
                        <img src="IMG_5466.JPG" alt="Analyst 1">
                    </div>
                    <div class="profile-info">
                        <span><strong>Name:</strong> Analyst 1</span>
                        <span><strong>Job Title:</strong> Senior Security Analyst</span>
                        <span><strong>Short Biography:</strong> Experienced in cyber security.</span>
                    </div>
                </div>
            </div>
        </body>
        </html>
    `, { runScripts: 'dangerously', resources: 'usable' });

    const profileCard = dom.window.document.querySelector('.profile-card');
    const profileInfo = profileCard.querySelector('.profile-info');

    expect(profileInfo).not.toBeNull();
    expect(profileInfo.textContent).toContain('Analyst 1');
});

