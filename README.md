# Ronak Patel — Portfolio
A static portfolio using HTML, CSS and JavaScript. No npm, database or PHP server is required.

The current hero features a forest-green editorial layout, a transparent personal portrait, animated professional roles, pointer parallax, and reduced-motion support. The hero imagery, fonts, project screenshot, and PDF are bundled locally.

## Project structure

- index.html — page content and markup.
- assets/css/style.css — layout, responsive styling and animations.
- assets/js/main.js — interaction, project modals, filters, skill tabs, animated roles and WhatsApp scroll visibility.
- assets/img/ — photos and project images.
- assets/fonts/ — local fonts.
- assets/Ronak-Patel-CV.pdf — downloadable CV.

Edit the relevant file and commit and push the changes to the publishing branch. Keep the folder names and relative paths intact.

## Preview locally
Open index.html in a modern browser, or serve the folder with a static local server.

## GitHub Pages
1. Create a repository (e.g. portfolio).
2. Upload the contents of this folder including index.html and assets/ to the root of the main branch.
3. In Settings > Pages, choose Deploy from a branch, main, /(root), then Save.
4. Wait for the deployment link to become available.

## Before publishing
- Confirm the current CV and contact information should be public, including the phone number inside the PDF.
- Confirm client permissions for images and project attribution. The 2027 concept artwork is marked AI-assisted.
- The new CV gives approximately 8 years of experience (older portfolio says 6+ years). The statistics are based on experience figures you've previously supplied. Verify before publishing.
- Gallery images are served by the original Strikingly CDN but have no outbound gallery hyperlinks. Click any artwork to open a local modal viewer, with next/previous controls, keyboard navigation, swipe, and an image-loading retry. If remote assets become unavailable, replace them with local files and update the arrays/social and logo gallery sources. Local hero artwork and Manki screenshot are bundled.
- Website links are copied from the supplied original projects page and may change.
- The downloadable CV is the PDF you provided. The public bio omits Figma from the skill list based on your earlier preference.
- To change content, edit index.html; for design edit assets/css/style.css; for interactions edit assets/js/main.js. Replace assets/Ronak-Patel-CV.pdf when updating the CV.

## Skills & tools
Two accessible category tabs (Tech and Design), six local icon cards per tab, responsive layout, hover effects and reduced-motion support. Skill descriptions are based on the CV and previous work; no unverified proficiency percentages are asserted.

## About me
Creative responsive editorial bento layout with an animated RP identity monogram, approximate CV experience, three illustrated capability cards, and reduced-motion support. No fabricated profile photograph is used.

## Personal portrait and experience
The original supplied WebP photo is bundled in assets/img/ronak-patel.webp; replace it with a higher-resolution portrait when available. The photo remains visible in the animated hero, with featured projects in a compact slider below. Experience and education use a responsive white-grey timeline and credential layout.

## Signature hero
The hero now uses an original forest-green editorial composition, the supplied portrait in an offset arch, animated role text, reduced-motion controls, and a direct contact/work/CV navigation. The old rotating project showcase has been simplified; the same project details remain accessible in Selected Work.

## WhatsApp contact
An icon-only fixed bottom-left WhatsApp click-to-chat button appears after 160px of scrolling and opens a pre-filled enquiry for the CV contact number. It does not send the message automatically. Update the href on #whatsappFloat in index.html if the WhatsApp number changes.

## Transparent hero portrait
The hero uses assets/img/ronak-patel-transparent.png, a 624 x 972 PNG upscaled six times from the manual cutout, using non-generative resampling and mild sharpening. No new facial features are generated. The exact original-pixel cutout is retained as assets/img/ronak-patel-original-cutout.png and the original WebP is retained as assets/img/ronak-patel.webp. Actual photo detail remains limited by the 150 x 225 source.
