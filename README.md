# Srijita Singh · From Silicon to Software

## Files

- index.html — public profile, academic timeline, lab, roadmap and contact information
- css/style.css — responsive layout and colour palette
- js/main.js — persisted colour preference
- js/ne555.js — pulse simulation and bench-reading comparison
- assets/ — portrait, animated chip, favicon and 1200×630 sharing image
- 404.html, robots.txt, sitemap.xml — navigation and discovery
- .github/workflows/portfolio-check.yml — automated browser and Lighthouse checks

## Publish to GitHub Pages

1. Place these files in the root of srijita-singh/srijita-singh.github.io, preserving the directories.
2. Commit to main. Under Settings → Pages select Deploy from a branch, main, / (root), and save.
3. In Actions check the Pages deployment and Portfolio checks runs. Open https://srijita-singh.github.io/ and test the timer.
4. Future edits to main trigger another release. For a local preview, run python -m http.server from the folder and open localhost:8000.

## Editorial placeholders

Supply a public CV at assets/cv.pdf and replace the CV placeholder with a download link. Add Srijita’s two or three sentences on her team role, a permission-cleared schematic, breadboard photos, a verified LinkedIn URL and a public professional email. A Formspree form is optional and currently disabled. Enable it only with a real form ID. For future builds, add the title, summary, tools and link when the work exists.

## Release checklist

- Review the browser checks at 360, 768, 1280 and 1920 pixels with both themes and reduced motion.
- Check keyboard navigation, timer values, no-JavaScript fallback and both colour palettes after any changes.
- Review the four mobile Lighthouse scores in Actions. Aim for 95 or higher.
- Inspect the link preview in a private WhatsApp composer or LinkedIn Post Inspector. Check the portrait, title and text before sharing.

Portfolio implementation and illustrations were prepared with AI assistance. The portrait was supplied for this portfolio. The timer uses an idealised model. Bench readings stay in the current page.
