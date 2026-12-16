# MBS Bathrooms

Homeowner site for MBS Bathrooms, a division of MBS Construction Group LLC. The page asks visitors to book a free in-home bathroom estimate. Phone: (609) 908-4407.

Plain HTML, CSS, and JavaScript. No build step. On Cloudflare Pages, set the production output directory to the repository root and leave the build command empty. Canonical host: `https://mbsbathrooms.com/`.

## Edit

- Copy and layout: `index.html`, `404.html`, `assets/css/site.css`
- Form and footer registration line: `assets/js/site.js`
- Photos: `images/` and the credits in `IMAGES.md`
- NJ HIC number: set `window.MBS_HIC_REG` at the top of `assets/js/site.js`. While it is `""`, the footer line stays hidden. When it is set, the footer shows `NJ HIC Reg. #` plus that value.

Service area on the page is the Atlantic County mainland list in `index.html`. Shore and barrier-island towns are intentionally omitted.

The site does not list prices, reviews, or license claims. Do not add those unless Jason supplies them.

## Leads

The estimate form posts to the existing Worker at `https://mbs-cms-api.jasonmarcial95.workers.dev/api/leads`, using the same fields as mbsconstructiongroup.com. Extra answers (project type, timeline, photo note, and `Source: mbsbathrooms.com`) are lines in `project_description`. The lead name sent to the Worker is `Bathroom Estimate — mbsbathrooms.com`.
