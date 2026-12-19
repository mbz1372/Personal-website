# MBZ portfolio

Bilingual static site for mbzolfaghari.ir. Serve the repository root with
`python -m http.server 4173 --bind 127.0.0.1` and visit http://127.0.0.1:4173/.
Edit scripts/build.mjs for the shared layout and homepage, or content/ for page bodies. Run node scripts/build.mjs before committing. The generated HTML is served directly. Re-export both PDFs in assets/ after changing the resume.

The homepage links to four project studies, a practical article and a printable resume.
Capacity monitoring uses fictional data only. Keep both data-en and data-fa translations
in sync and update sitemap.xml for new public pages. The videos placeholder is noindex.

See .github/workflows/portfolio-qa.yml for browser dependencies and run
`node scripts/qa-browser.mjs` with the server running. The check also contacts production.
