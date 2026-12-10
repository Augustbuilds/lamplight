# Lamplight

A design by [innocrafted codes](https://codes.innocrafted.com) · [@Augustbuilds](https://x.com/Augustbuilds).

A calm, hand-crafted portfolio template. Warm light and dark themes, a serif-and-sans editorial look, project covers drawn in code, an experience timeline, a live GitHub contribution graph, a floating dock and a <kbd>⌘K</kbd> search.

**No build step and no framework.** You edit one file, `config.js`, and it becomes your site.

![Preview](preview.jpg)

Live example: _add your link here_

## What you get

- **One file to edit.** Your name, bio, projects, experience, links and stack all live in `config.js`.
- **Project covers without screenshots.** Each project gets a drawn cover (`phone`, `graph`, `chart`, `grid` or `waves`) in any colour. Got a real screenshot? Point `cover.image` at it.
- **Light and dark.** It follows the visitor's system setting, has a toggle, and remembers their choice.
- **Live GitHub graph.** Put in your username and your contribution graph shows up, tinted in your accent colour.
- **Your local time** under your name, so people know when you're awake.
- **Highlighter and bold** in your bio: `==like this==` and `**like this**`.
- **Floating dock** that marks the section you're reading, and **⌘K / Ctrl K / `/` search** for sections, projects, posts and links.
- **Fast and private.** Four small files, no tracking, no cookies. Works on phones, respects reduced motion, and can be used with a keyboard.
- Sections you leave empty disappear on their own.

## How it's made

- Plain **HTML, CSS and JavaScript**: `index.html`, `style.css`, `app.js` and `config.js`. No framework, no build step.
- `app.js` reads `config.js` and builds every section. Empty lists remove their section.
- Project covers are drawn in code (`phone`, `graph`, `chart`, `grid`, `waves`) in your accent colour.
- Both themes come from one set of colour tokens written with CSS `light-dark()`.

## Assets and licences

| Part | Source | Licence |
|---|---|---|
| Template code | Original | MIT |
| Newsreader, Geist and Geist Mono fonts | Loaded from Google Fonts | SIL OFL 1.1 |
| Contribution graph | Fetched from your public GitHub profile when the page loads | Your data |
| Images | None, except the avatar and screenshots you add | Yours |

## Controls

| Input | Action |
|---|---|
| ⌘K, Ctrl K or `/` | Search sections, projects, posts and links |
| Theme toggle | Light, dark or follow the system |
| Dock | Jump to a section; it marks the one you're reading |
| **Copy email** | Copies your address |

## Use the skill

[SKILL.md](SKILL.md) describes the Lamplight look for your coding assistant, and [examples/portfolio](examples/portfolio/portfolio.json) is a
branded JSON prompt you can paste into any AI.

## Make it yours

### What you need

- A GitHub account (free). Nothing else. Python or Node is only needed if you want to preview it on your computer.

### 1. Copy the template

Click **Use this template → Create a new repository** at the top of this page. Any name works, for example `portfolio`.

### 2. Fill in `config.js`

Open `config.js` (you can edit it on GitHub with the pencil icon). Every field:

**You**

| Field | What it does | Example |
|---|---|---|
| `name` | Your name, used in the footer and for the avatar's alt text | `"Riya"` |
| `greeting` | The big line at the top | `"hey, Riya here"` |
| `avatar` | Path to a square photo you add to the repo. Leave `""` to show a monogram | `"avatar.jpg"` |
| `initial` | Monogram letter and browser tab icon | `"R"` |
| `bio` | Paragraph under your name. `==text==` highlights, `**text**` bolds | |
| `location` | Shown with your local time | `"Pune"` |
| `timezone` | Your [time zone name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). `""` hides the clock | `"Asia/Kolkata"` |
| `title`, `description` | Browser tab title and search-engine summary | |
| `accent` | The one highlight colour: underlines, highlighter, graph, avatar ring | `"#ff7a45"` |
| `palette` | `"blue"` for navy night, `"warm"` for lamplight brown | `"blue"` |
| `available` | `true` puts a green "available" dot on the Email button | `true` |

**Contact and links**

| Field | What it does |
|---|---|
| `email` | Used by **Email me** and **Copy email**. `""` hides them |
| `socials` | Round icon links under your bio: `{ label, url, icon }`. Icons: `github`, `linkedin`, `x`, `youtube`, `instagram`, `dribbble`, `medium`, `discord`, `globe`, `mail` |
| `stats` | Up to 4 numbers under your bio: `{ value, label, note, url }`. `note` and `url` are optional |

**Selected work**: each item in `projects`:

```js
{
  name: "My App",
  when: "Shipped March 2026",       // small text beside the name
  status: "live",                   // dot colour: live / soon (green), dev (yellow), lab (blue)
  text: "One or two sentences on what it does and who it's for.",
  tags: ["React", "Supabase"],
  cover: { art: "phone", hue: 22 }, // art: phone | graph | chart | grid | waves, hue: 0-360
  // or: cover: { image: "covers/my-app.png" }  (16:10 works best)
  links: [
    { label: "Website", url: "https://example.com", icon: "globe" },
    { label: "Source", url: "https://github.com/you/app", icon: "github" }
  ]
}
```

`moreWork` adds an "All projects" link beside the heading. Remove it to hide the link.

**Experience**: each item in `experience`:

```js
{ when: "2024 – Now", org: "Company", role: "Frontend engineer",
  text: "One line about it.", details: ["Optional bullet", "Another one"], url: "https://company.com" }
```

The first one starts open. The rest open when clicked.

**Behind the scenes**

| Field | What it does |
|---|---|
| `about` | Rows of `{ label, text }`, for example Stack, Now, Currently reading |
| `github` | Your GitHub username for the live contribution graph. `""` hides it |

**Writing** (optional): `posts: [{ title, date: "2026-11-02", url }]`. Leave `[]` to hide the section.

**Closing**: `contactTitle`, `contactText` and `footer`.

Also change the `<title>` and two `description` lines near the top of `index.html`, so link previews show your name.

### 3. Put it online

**Cloudflare Pages (recommended: free, unlimited traffic for static sites, fast everywhere)**

1. Sign in at [dash.cloudflare.com](https://dash.cloudflare.com).
2. Go to **Workers & Pages → Create → Pages → Connect to Git**, and allow Cloudflare to see your repository.
3. Pick the repository. **Framework preset:** None. **Build command:** leave empty. **Build output directory:** `/`.
4. Click **Save and Deploy**. In under a minute you get `https://<project>.pages.dev`.

From then on, every commit to `main` updates the site.

**GitHub Pages**

1. The repository needs to be **public** on a free plan.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**, choose `main` and `/ (root)`, then **Save**.
3. After about a minute, your link shows at the top of that page.

**Netlify / Vercel / any host**: no build command, publish directory `/`. Or just upload the files.

### Custom domain

- Cloudflare Pages: your project → **Custom domains → Set up a domain**.
- GitHub Pages: **Settings → Pages → Custom domain**, then follow [GitHub's DNS guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

## Preview on your computer (optional)

```bash
git clone https://github.com/<you>/<repo>.git
cd <repo>
python3 -m http.server 8000      # or: npx serve .
```

Then open http://localhost:8000.

## Going further

- **Colours:** both palettes are at the top of `style.css` (`--bg`, `--card`, `--ink`, `--dim`, `--line`). The first value in each `light-dark()` is light mode and the second is dark.
- **Fonts:** Newsreader, Geist and Geist Mono from Google Fonts, loaded in `index.html`.
- **Layout:** the sections are in `index.html`, and `app.js` fills them from `config.js`.
- **GitHub graph source:** it uses the free [github-contributions-api](https://github.com/grubersjoe/github-contributions-api). If that service is unreachable, a `contributions.json` file beside `index.html` (same format) is used instead, and if neither is there the graph hides itself.
- **Credit line:** the "Built with Lamplight" line in the footer of `index.html` is optional. Keep it if you'd like to help others find the template.

## Files

```
index.html   page structure
style.css    all styling, both themes
app.js       builds the page from config.js: covers, graph, dock, search, theme
config.js    your content: the only file you need to edit
.nojekyll    tells GitHub Pages to serve the files as they are
```

## License

[MIT](LICENSE). Use it, change it, ship it.
