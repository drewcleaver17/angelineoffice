# Angeline Office

[angelineoffice.com](https://angelineoffice.com/) is a static GitHub Pages site. The published files live at the root of the main branch. Preserve the CNAME file. No build step is required.

## Contact

All booking links go to Drew’s [30-minute phone event](https://calendly.com/drewcleaver/phone-chat). Calendly handles availability, details and confirmation. Schedule an extra half hour personally when appropriate.

Email Drew opens the visitor’s email application with drew@drewcleaver.com and the subject “[Angeline Office] Inquiry”. The visitor sends the message. The address is visible and copyable for webmail users. The site collects no form data and displays no receipt. Both links work without JavaScript. The script adds copying, an email fallback and legacy fragment navigation.

## Updating the page

Serve the directory locally with `python3 -m http.server` and check the homepage at 320, 390, 768 and 1440 CSS pixels. Check the booking destination, email recipient and subject, copy fallback, focus order, zoom and images. Confirm that #received never displays a receipt. Refresh the version strings on styles.css and script.js when changing them.

Keep the Hanken Grotesk font with its SIL Open Font License in assets. The local portrait and site seal support offline rendering. The 1200 × 630 image is the social sharing card.

After a release, check the GitHub Pages build, the root domain, the metadata and asset responses. To roll back, revert the release commit and let Pages redeploy.
