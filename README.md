# EnnyUnlimited V3 — owner maintenance guide

## Install or upgrade
1. Back up your existing portfolio folder (or commit it in Git). Extract the ZIP.
2. Copy the **contents** of `EnnyUnlimited-v3` into the existing website root, alongside your existing assets and any older projects. Replace the matching files; do not delete other folders. You do not need a new repository.
3. Open `index.html` with VS Code Live Server. Open the Journey, Projects and individual project pages, and test the menu at mobile widths.
4. When satisfied, commit and push to your existing GitHub Pages repository.

## Files and responsibilities
- `index.html`: homepage, chapter teasers, Apex Creators, current focus and social links.
- `journey.html`: full first-person narrative; edit or add chapters as your story evolves.
- `projects.html`: archive layout, search and filters.
- `project.html`: reusable detail page. Do not duplicate it for each project.
- `projects.js`: the central public project database. All cards, counts and project details read from this file.
- `script.js`: rendering, filters, navigation, scroll reveals and counters. Usually leave alone.
- `style.css`: shared design and responsive rules. Usually leave alone.
- `assets/projects/`: place your future project pictures here (create this folder if needed).

## Add a new project
Open `projects.js`. Copy an existing record and add it inside the array, after another record, separated by a comma. Do not duplicate IDs. For example:

```js
{
  "id": "my-new-project",
  "title": "My New Project",
  "category": "Electronics",
  "status": "Concept",
  "year": "2027",
  "summary": "One sentence describing the problem and solution.",
  "story": ["What inspired this project.", "What I tried and what I learned."],
  "technologies": ["Technology name"],
  "image": "",
  "url": "",
  "featured": false,
  "spotlight": false,
  "notes": ["Next step or limitation."],
  "gallery": [],
  "resources": []
}
```

The archive automatically lists the project, creates its category/status filters if needed, updates the homepage count and produces a detail page at `project.html?id=my-new-project`. Set `featured: true` to make it eligible for the homepage. Only the first three eligible software and first three eligible engineering records are shown; reorder records to control priority. Set `spotlight: true` on the first eligible record to use the wide layout. `Engineering` is a combined filter for all non-software categories, not a category to assign by default.

Use consistent category spelling: `Software`, `Embedded systems`, `Electronics`, `Robotics`, `Instrumentation & control`. You can add more categories. Keep stage labels accurate; a concept is not a completed product.

## Add real photos and videos
1. Save your own photo as, for example, `assets/projects/verity-front.webp`. Use short lowercase filenames and optimize large images. Never expose student names, fingerprints, registration numbers, private records, credentials, faces without permission or other sensitive information in public screenshots.
2. Find the `apex-verity` record. Change `"image": ""` to `"image": "assets/projects/verity-front.webp"`. This updates the thumbnail everywhere and the hero photo on the detail page.
3. Add more pictures using `gallery`:

```js
"gallery": [
  {"src": "assets/projects/verity-front.webp", "alt": "Verity prototype front", "caption": "Front view of the prototype."},
  {"src": "assets/projects/verity-display.webp", "alt": "Prototype display", "caption": "Display during a test."}
]
```

Use real paths (case-sensitive on GitHub Pages). Missing photos show a fallback. Blank image fields are intentionally labelled photo-pending, not presented as real hardware pictures.

4. Add a public YouTube demonstration or career-day TikTok link in `resources`, e.g. `"resources": [{"title":"Career-day video", "url":"https://..."}]`. Replace the example URL with a real public HTTPS link. A `url` field is for the project's main live website, if applicable. Leave it blank if none exists.
5. For older career-day photos, use the `early-builds` record. For repair photos, use `repair-log`. You can split a collection into separate project records later.

## Update your story and competitions
Edit `journey.html` to add a chapter (unique `id`, link in `.chapter-nav`, number, date, heading and paragraphs). Update the chapter count in `.hero-mark` if needed. Keep project milestones in `projects.js` and personal chronology in `journey.html`. The archive does not automatically rewrite your narrative. The Microscale result is accurately recorded as not reaching the top ten/no buyer. Instructables is a future aim, not a completed competition. The latest name used here is Apex Hydra; earlier documentation called it Apex Hydro (AC-002). Check your journal branding before final publication.

## Social and brand
Your supplied Apex Creators wordmark and monogram are under `assets/`. EnnyUnlimited retains its own logo. The YouTube and Instagram links are in `index.html`, and use @realapexcreators. The GitHub account link and existing software URLs are carried over; confirm they are correct and public before deployment. There is no public personal email or phone number in this version.

## Verification and limitations
JavaScript syntax, dataset integrity, local files and static anchor references were checked. Chromium blocked local navigation in this environment, so end-to-end rendering and interaction testing must be completed using your own Live Server. External websites were not live-tested. This is a static site: no backend or paid database is required; JavaScript must be enabled for generated project cards and details. Future additions still need valid JavaScript and correct image paths. No claims of independently validated engineering performance, competition wins or product sales are made.
