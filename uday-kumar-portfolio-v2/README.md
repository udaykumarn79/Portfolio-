# Uday Kumar N. — Personal Portfolio Website (Direct HTML/CSS/JS)

No Node.js, npm, or build tools required! Runs directly in VS Code or any browser.

## Files Included
- `index.html` — Complete semantic HTML structure (all 8 sections)
- `styles.css` — Editorial serif + warm terracotta/peach design system
- `script.js` — Sticky header, active navigation, mobile menu, reversible scroll reveals, and contact form delivery
- `assets/profile.png` — Your uploaded portrait photo

## How to Run in VS Code
1. Extract **`uday-kumar-portfolio-v2.zip`**.
2. Open the extracted **`uday-kumar-portfolio-v2`** folder in **VS Code**.
3. Either:
   - Right-click `index.html` → **Open with Live Server** (recommended), OR
   - Double-click `index.html` to open it directly in Chrome/Edge.

Scroll reveals animate into view again when scrolling in either direction. They respect the device's reduced-motion preference.

The contact form POSTs the visitor's name, email, subject, and message to the configured Google Apps Script web app. The script must be deployed to accept web requests and configured with a valid Google Sheet ID and Gmail notification address. Return an explicit success response (for example, `{"success":true}`) only after saving the row and sending the notification; otherwise the form shows an error.

## Customization
- **Add your CV:** Place your resume PDF at `assets/Uday_Kumar_N_CV.pdf` so the **Download CV** button works immediately.
- **Edit projects or dates:** Open `index.html` and update any card text or links directly.
