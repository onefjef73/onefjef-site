# onefjef.com — portfolio site

A plain HTML/CSS/JS copy of the Fabrik portfolio. Nothing to install: edit files, commit, and GitHub publishes them.

## What to edit

| To change… | Edit |
|---|---|
| Projects, which page they appear on, their order, tagline, footer links | `content.js` |
| Contact menu link, homepage credentials strip, page intros | `content.js` (`contact`, `highlights`, and `intro` on a section) |
| About text and photo | `about/index.html`. Edit the paragraphs; to add your photo, follow the comment at the top |
| Email address on the Contact page | `contact/index.html` |
| Thumbnails | add images to `media/thumbs/` |
| Looping video previews (optional) | add short silent `.mp4` files to `media/previews/` |
| Colors and fonts | the top of `assets/style.css` |

You can do all of it in the GitHub website: open the file, click the ✏️ pencil, edit, then **Commit changes**.
The live site updates about a minute later.

## Add a new project

1. **Upload a thumbnail.** Open the `media/thumbs` folder on GitHub, then **Add file → Upload files**.
   Use a 16:9 JPG about 1280px wide, with a simple lowercase name like `new-ad.jpg`.
2. **Add the project to `content.js`.** Copy any block in the `PROJECTS` list and change the values:
   ```js
   { id: "new-ad", title: "New Ad", client: "Brand Name",
     description: "Optional line shown under the video.",
     video: "https://vimeo.com/123456789",
     thumb: "new-ad.jpg" },
   ```
   - `video` accepts any normal Vimeo or YouTube link, including private Vimeo links like `vimeo.com/123/abc123`.
   - `client` and `description` are optional, so you can delete those lines.
   - Each block ends with `},` (the comma matters).
3. **Put it on one or more pages.** Under `sections` at the top of `content.js`, add `"new-ad"` to each page's
   `projects` list where you want it. The list order is the display order. Add it to `home` to show it on the homepage.

## Optional: a looping video thumbnail

Export a short (5–10s), silent, small (under ~5 MB) `.mp4`. Upload it to `media/previews/` and add
`preview: "new-ad.mp4"` to the project. The still `thumb` is still used as the poster frame while the video loads.

## Remove or reorder

- **Hide a project from a page:** delete its id from that page's `projects` list. The project block can stay.
- **Reorder:** move ids around in the list.

## Add a new menu page

1. Copy the `podcasting` folder and rename it, for example to `music`.
2. In `music/index.html`, change `data-page="podcasting"` to `data-page="music"`, and update the `<title>` and `<h1>`.
3. In `content.js`, add a section: `{ id: "music", title: "Music", layout: "grid", projects: [ ... ] },`
   The menu builds itself from this list, in this order.

`layout` can be `"grid"` (3 across) or `"spotlight"` (first one large, then 2 across).

## Sharing a specific video

Every project has a direct link that opens its video: `https://onefjef.com/commercial/#the-denim-edit`.

## Publishing on GitHub Pages

1. Create a new repository on GitHub, for example `onefjef-site`, and upload the contents of this folder.
   You can drag the files into **Add file → Upload files**, or push them with git.
2. In the repo, go to **Settings → Pages**. Under **Source**, pick **GitHub Actions**. The included
   `.github/workflows/publish.yml` then publishes the site every time you commit, and refreshes the search tags first.
3. The site appears at `https://<your-username>.github.io/onefjef-site/` within a minute or two.

### Pointing onefjef.com at it

1. In **Settings → Pages → Custom domain**, enter `onefjef.com` and save. GitHub adds a `CNAME` file to the repo.
2. At your domain registrar, set these DNS records:
   - `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www`: `<your-username>.github.io`
3. Once the DNS check passes, tick **Enforce HTTPS**. Cancel Fabrik only after the new site is live.

## Search engines and AI (SEO)

`tools/build-seo.js` writes everything search engines and AI assistants read, using what's in `content.js`,
`about/index.html` and `contact/index.html`:

- the title, description and link-preview image tags at the top of every page (between `SEO START` and `SEO END`)
- structured data describing you and every video (upload date, length, thumbnail, client)
- a plain-HTML copy of each page's video list, for crawlers that don't run JavaScript
- `sitemap.xml` (including a video sitemap), `robots.txt` (which welcomes AI crawlers) and `llms.txt` (a plain-text
  summary of you and your work, written for AI assistants)
- redirect pages so old Fabrik links like `/portfolio/regeneron` still land on the right video (see `tools/old-links.json`)

On GitHub this runs automatically when you commit. When editing on your computer, run `node tools/build-seo.js`
afterwards. Don't edit the parts between `SEO START` and `SEO END` by hand; they get rewritten.

After the site is live on onefjef.com, add it to [Google Search Console](https://search.google.com/search-console)
and [Bing Webmaster Tools](https://www.bing.com/webmasters), and submit `https://onefjef.com/sitemap.xml` in each.
Bing's index also feeds ChatGPT search and Copilot.

## Preview locally

Opening `index.html` directly in a browser works. To test it exactly as GitHub serves it, run this from this folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

If a change doesn't show up, your browser is showing a saved copy. Press **Cmd+Shift+R** to force a fresh reload.
After editing `assets/style.css` or `assets/site.js`, change `?v=3` to `?v=4` (and so on) in the page files
so visitors' browsers fetch the new version.

## Notes

- The Umami analytics script from the old site is kept in each page's `<head>`. If you don't use Umami, delete that line.
- Old Fabrik URLs like `/portfolio/regeneron` redirect to the same video on the new site. The section pages keep
  the same paths (`/commercial`, `/narrative`, and so on). The About page moved to `/about`, and `/pages/about` redirects there.
