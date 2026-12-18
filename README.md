# Kabitha — Premium Developer Portfolio

A responsive React + Vite portfolio with a dark cinematic visual system, animated hero, skills filters, project detail modals, filterable image gallery/lightbox, experience timeline and validated contact form.

## 1. Requirements
- Node.js (LTS recommended)
- npm
- VS Code (recommended)

## 2. Install and run
Open this project folder in VS Code. In the terminal, run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

If PowerShell blocks `npm` scripts on Windows, use the Windows command shim:

```powershell
npm.cmd install
npm.cmd run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## 3. Update your personal information
Edit `src/data/siteData.js`. This is the central place for:
- Name, role, headline and introduction
- Email, GitHub and LinkedIn URLs
- Resume file path
- Profile image
- Skills, projects, gallery entries, timeline and achievements

Replace the placeholder links and email before publishing.

## 4. Add your resume
Copy your resume into the `public` folder and name it `Kabitha_P_Resume.docx`, or change `profile.resume` in `src/data/siteData.js` to match the filename. The hero button downloads this file.

## 5. Replace gallery and project photos
In `src/data/siteData.js`, change each `image` value to:
- A path such as `/images/your-photo.jpg` after placing the image in `public/images/`, or
- A public image URL.

Use your own photographs/screenshots before publishing. The current Unsplash images are visual placeholders and are not personal photographs.

## 6. Add project links
For each project in `projects`, update `live` and `github` with real URLs. Empty links are intentionally not shown as active buttons. Project descriptions and detail text are editable in the same file.

## 7. Contact form
The form validates all fields and the email format.
- Without EmailJS configuration, it opens the visitor's default email application using a `mailto:` link. Replace `profile.email` first.
- For direct in-page sending, create an EmailJS account and install the optional package:

```bash
npm install @emailjs/browser
```

Copy `.env.example` to `.env`, fill in the three EmailJS values, and configure your EmailJS template with these variables:
- `from_name`
- `reply_to`
- `subject`
- `message`

Restart the Vite server after changing `.env`. Never put a private email-service secret in frontend code. EmailJS public keys are intended for browser use; configure spam protection in the EmailJS dashboard.

## 8. Publish
Run `npm run build`, then deploy the generated `dist` folder to a static host such as Vercel, Netlify or GitHub Pages. Add the correct base path if deploying under a repository subpath.

## Notes
- The design uses Framer Motion and Lucide icons.
- All project and gallery placeholder imagery is remote. Replace with your own optimized images for a final personal portfolio.
- The contact form cannot send directly until you configure EmailJS; the mailto fallback works without a backend.


## 9. Your photos are already included
Four of your uploaded photos are included in `public/images/` and wired into the profile and gallery:
- `kabitha-profile.jpeg` — hero/profile portrait
- `technical-event-award.webp` — technical event gallery
- `datasphere-runner-up.webp` — DATASPHERE achievement gallery
- `datasphere-hackathon-work.webp` — hackathon work gallery

To change a photo later, replace the corresponding file in `public/images/` while keeping the same filename, or update the image path in `src/data/siteData.js`.

## Personal photos included
All seven supplied photographs are included in `public/images/` and connected to the profile and interactive gallery.

## Run locally on Windows PowerShell
```powershell
npm.cmd install
npm.cmd run dev
```
Open the local URL printed by Vite (usually `http://localhost:5173/`).

Update profile details, skills, projects, and gallery captions in `src/data/siteData.js`.
