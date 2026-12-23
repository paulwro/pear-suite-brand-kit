# Pear Suite Brand Kit site

Plain HTML, CSS and JavaScript. There is no build step: open `index.html`
in a browser and it works. Upload the whole folder as-is to host it.

## What's in the folder

| Path | What it is |
|---|---|
| `index.html` | Sends visitors straight to the Logo page |
| `logo.html`, `color.html`, `typography.html`, `photography.html`, `illustration.html`, `iconography.html`, `application.html`, `generative-ai.html` | One file per page |
| `css/tokens.css` | **Brand colors, fonts, spacing.** Change a color here and it updates everywhere |
| `css/fonts.css` | Font loading (Typekit line for Neulis Sans goes here) |
| `css/layout.css` | Sidebar, top bar, page header, sections, footer, tablet/phone breakpoints |
| `css/components.css` | Buttons, swatches, tiles, grids, prompt builder… numbered sections |
| `js/links.js` | **Every download, Drive, Canva and Google Slides link in one list** |
| `js/site.js` | Menu, click-to-copy, link filler, footer "garage door" reveal, logo video |
| `js/prompt-builder.js` | Generative AI prompt text and the builder's buttons |
| `img/`, `fonts/`, `video/` | Assets |

Each page has the same shell (sidebar, top bar, header, Next Section card,
footer). Only the part between `<div class="content">` and its closing
`</div>` is unique to the page.

## Common edits

**Add or change a link (Drive folders, Canva templates, downloads).**
Open `js/links.js` and paste the URL between the quotes. Any link still set
to `"#"` shows as "Link coming soon" and can't be clicked. Outside links
open in a new tab automatically.

**Neulis Sans (Adobe Fonts).** Every page's `<head>` has
`<link rel="stylesheet" href="https://use.typekit.net/uit7xkc.css">`, which
loads Neulis Sans (family `neulis-sans`, weights 400–800) from Adobe Fonts
project `uit7xkc`. If it can't load, headings fall back to Outfit, which is
bundled. To switch projects, search and replace `uit7xkc` across the .html
files.

**Logo motion video.** The logo animation lives at `video/logo-motion.mp4` (swap in a new file with the same name). It plays as a
silent loop. `img/logo/logo-motion-still.jpg` shows while it loads and for
people who turn off motion; replace it too if the animation changes.

**PMS values on the Color page.** They're hidden until real values exist.
`color.html` has a comment above the swatches showing the line to add.

**Images.** Images are 2x originals. Photos and flat graphics are JPG;
anything with transparency (illustrations, Pear People, template mockups,
diagrams) is PNG. Don't bake rounded corners into images: the CSS rounds
them. To update one, export it at 2x the size it shows on the page and save
it over the file with the same name. The logo video's still frame
(img/logo/logo-motion-still.jpg) is a frame taken from the video at 4 seconds.

**Alt text.** Every meaningful image has alt text describing what it shows.
Decorative images (logos inside link buttons, template thumbnails that sit
above their name) use alt="" on purpose. When you add an image, describe it
in plain words; start do-not examples with "Incorrect:".

**Page titles and link previews.** The site's address is
https://brand.pearsuite.com/. Each page's <head> has its title, a
one-sentence description, its full web address (canonical and og:url) and
link-preview tags (og: and twitter:) that Slack, Teams and email use. The
preview picture is img/share/og-image.jpg (1200 x 630). If the address ever
changes, find and replace https://brand.pearsuite.com/ in every .html file.
Every page is marked noindex so search engines skip it. For WordPress: serve
these files as they are at the root of brand.pearsuite.com so addresses like
/logo.html work.

**Edit the AI prompts.** Open `js/prompt-builder.js`. At the top,
`PROMPT_TABS` has one entry per tab (Lifestyle imagery, Illustration, Pearl
the Pear): the model name and logo, the how-to sentence, the square picture,
the example subject and the style guide as Markdown lines in `guide`. Paste
your real style markdown there, one line per quoted string. The size and the
person's subject are added at the end automatically, and "Download .md"
saves the same text.

**Reference images for the AI prompts.** The Illustration and Pearl tabs
show a reference image that people paste into the AI tool with the prompt.
Each is one PNG in `img/gen-ai/` (`pearl-reference-sheet.png`,
`illustration-reference-sheet.png`) plus a small `-thumb.jpg` preview. To
update one, save over both files with the same names. If you rearrange the
Pearl sheet, update the "Reference image" lines in the Pearl prompt, which describe
where each view sits. A tab with no `reference` in `js/prompt-builder.js`
doesn't show the row.

**Add a template card, icon, photo, etc.** Find the list in the page's HTML,
copy one item, and change the image, text and `data-link` name. Comments in
the HTML point to the right spot.

## Hosting notes (for the web team)

- Static files only: no server code, database or build tools.
- Works from any folder or sub-path; all links are relative.
- Breakpoints: 1024px (sidebar becomes a menu) and 640px (phone).
- Respects "reduce motion" settings.
- Password protection, if wanted, should be handled by the host (for
  example a WordPress password-protected page or server auth).
- Fonts: Funnel Sans and Outfit are bundled (Open Font License).
  Neulis Sans must come from an Adobe Fonts web project tied to the domain.
