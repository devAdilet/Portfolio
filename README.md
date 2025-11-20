# DevAdilet Portfolio

Modern single-page portfolio built with HTML, CSS, and vanilla JavaScript. It showcases one flagship project, ongoing practice work, and a responsive contact section with email delivery via Formspree.

## Project Structure

- `index.html` – semantic markup for hero, about, projects, contact, footer.
- `styles.css` – dark-theme design system (glassmorphism, responsive grids, animations).
- `script.js` – navigation interactions, smooth scrolling, active-link syncing, mobile menu, Formspree submission handler.
- `resume.pdf` – downloadable résumé referenced in the hero CTA (`Download resume` button). Replace with your actual PDF.

## Local Preview

```bash
cd /Users/azhusupov/Desktop/Portfolio
open index.html   # macOS preview
```

On other systems, use any static server (e.g., `npx serve` or `python -m http.server`) and open the served URL.

## Contact Form (Formspree)

- Current endpoint: `https://formspree.io/f/mvglwlvy`
- Form fields: `name`, `_replyto` (email), `message`, `_subject`
- Submission flow: `script.js` intercepts the form submit, sends a `fetch` request with `Accept: application/json`, shows status messages, and resets the form on success.

### Changing the Recipient Email

1. Log in to [Formspree](https://formspree.io/).
2. Create a new form to obtain a unique endpoint (e.g., `https://formspree.io/f/abcdxyz`).
3. Update the `action` attribute in `index.html` and redeploy.
4. Verify the form by submitting once and confirming Formspree’s verification email.

## Customizing Content

- **Hero/About/Projects:** Edit the text blocks in `index.html` to reflect new achievements or project details.
- **Skills & Chips:** Update the chip lists under “Currently mastering” or project tags.
- **Resume Download:** Replace `resume.pdf` with your real résumé file (keep the same filename or update the link in `index.html`).
- **Social Links:** Update GitHub/LinkedIn URLs in both the hero cards and contact section.

## Deployment Tips

- Host on GitHub Pages, Netlify, Vercel, or any static site host.
- Ensure `resume.pdf` is uploaded alongside the HTML file so the download button works.
- After deployment, test the Formspree form from the live URL (Formspree enforces domain-based spam filtering).

## Troubleshooting

- **Form shows error:** Check the browser console for CORS or network errors; verify the Formspree endpoint and that your account is confirmed.
- **Emails not delivered:** Confirm the verification email from Formspree and check spam folders.
- **Styles not loading:** Make sure `styles.css` is in the same directory as `index.html` and that the `<link>` tag path is correct.

---

Need to extend the site (blog, additional sections, backend)? Open an issue or continue iterating in this repo. Enjoy building! 

