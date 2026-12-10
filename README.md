# Jiarui Liang — personal site

Everything you post lives in **one file: `content.js`**. You never need to touch the page files (`*.dc.html`).

---

## 1. Put the site live on GitHub Pages (one-time)

1. **Create a GitHub account** at github.com if you don't have one.
2. **Create a repository**: click **+ → New repository**.
   - Name it `<your-username>.github.io` → your site lives at `https://<your-username>.github.io`
   - (Any other name works too → `https://<your-username>.github.io/<repo-name>`)
   - Set it to **Public**, then **Create repository**.
3. **Upload the files**: on the new repo page click **uploading an existing file**, drag in **everything in this project folder** (all `.dc.html` files, `support.js`, `content.js`, `index.html`, `index_cn.html`, and the `images/` and `essays/` folders). Click **Commit changes**.
   - You can skip `uploads/`, `Home (v1 warm).dc.html` and `Series Demos.dc.html` — they're drafts.
4. **Turn on Pages**: repo **Settings → Pages** → *Source*: **Deploy from a branch** → Branch **main**, folder **/ (root)** → **Save**.
5. Wait 1–2 minutes and open the address shown on that page. Done.

> Tip: install **GitHub Desktop** (desktop.github.com) if you'd rather work with a normal folder on your computer: clone the repo once, then edit files locally and press **Commit** + **Push** to publish.

**File names are case-sensitive on GitHub.** `000001.JPG` and `000001.jpg` are different files — the name in `content.js` must match exactly.

---

## 2. How the site is organised

| File | What it is |
|---|---|
| `content.js` | **All your content** — projects, essays, homepage cards, footer notes, social links |
| `essays/*.md` | Essay texts (Markdown) |
| `images/…` | All pictures, one folder per project |
| `Home.dc.html` | Homepage (`?lang=zh` = Chinese version) |
| `More.dc.html` | Catalog of everything, filterable, 10 per page |
| `Series.dc.html` | Shows any photo project |
| `Essay.dc.html` | Shows any essay |
| `index.html` / `index_cn.html` | Forward visitors to the English / Chinese homepage |

The homepage "Latest" list and the catalog update automatically, newest first, based on each entry's `date`.

---

## 3. Add a new photo project

1. Make a folder, e.g. `images/Iceland/`, and put the photos in it.
2. Open `content.js`, find `items: [`, and paste this block right after it:

```js
    {
      type: "photo",
      slug: "iceland",                     // short id, letters/numbers/dashes, unique
      title: "Iceland, Winter",
      date: "2026-02",                     // "YYYY", "YYYY-MM" or "YYYY-MM-DD"
      blurb: "One line shown under the title.",
      cover: "images/Iceland/01.jpg",      // thumbnail in the catalog
      photos: [
        { src: "images/Iceland/01.jpg", caption: "Reykjavík" },
        { src: "images/Iceland/02.jpg", caption: "" }   // caption can be empty
      ]
    },
```

3. Save, upload/commit. That's it.

- The page opens in the single-column view; the **Index** button unfolds the sidebar (captions if you wrote any, thumbnails if not). Add `sidebar: "open"` to start unfolded.
- Vertical and horizontal photos are both fine — they're fitted into the same frame.

## 4. Add a new essay

**Option A — hosted on your site**

1. Write the essay as a text file `essays/my-essay.md` (plain text; blank line between paragraphs).
2. Put any pictures in `images/essays/my-essay/`.
3. Add to `content.js` (after `items: [`):

```js
    {
      type: "essay",
      slug: "my-essay",
      title: "My Essay",
      date: "2026-03-01",
      blurb: "Subtitle under the title.",
      cover: "images/essays/my-essay/cover.jpg",   // top of the essay + catalog thumbnail
      file: "essays/my-essay.md",
      substack: "https://…"                         // optional "Also on Substack" button
    },
```

**Option B — only a link elsewhere**: leave out `file` and add `link: "https://…"` instead. Clicking it in the catalog opens that page.

**Writing in the `.md` file**

| You type | You get |
|---|---|
| `## Heading` | Section heading |
| `![Caption text](images/essays/my-essay/02.jpg)` | Picture with caption underneath |
| `> quoted text` | Indented quote |
| `*italic*`  `**bold**` | *italic*, **bold** |
| `[text](https://…)` | Link |
| `<p class="translation">line 1<br>line 2</p>` | Smaller translation lines in the brush-style Chinese font (as in the haiku essay) |
| `<img class="haiku" src="images/…png" alt="">` | Narrow centred picture (used for the haiku cards) |

Easiest way to convert a Word doc: paste the text into the `.md` file, then add `##` before headings and `![…](…)` where pictures go.

## 5. Videos

Same as an essay with a link: `type: "video"`, plus `link: "https://youtube.com/…"` and a `cover` image. They appear under **Videos** in the catalog and on the homepage card.

## 6. Other things you can change in `content.js`

- `heroImage` — the big picture behind the welcome words.
- `sections` — title / blurb / cover of the three homepage cards (`_zh` versions for the Chinese homepage).
- `notes`, `posts` (+ `notes_zh`, `posts_zh`) — the little footer lines.
- `socials` — footer icons; each has `label`, `url`, `icon` (a Font Awesome brand name, e.g. `instagram`, `x-twitter`, `linkedin`, `facebook`).
- Text on the pages themselves (welcome line, About section) can be changed directly in `Home.dc.html` — search for the sentence and edit it.

## 7. Checklist when something doesn't show up

- Every block in `items` ends with `},` and every line inside ends with `,` (except the last one is optional).
- Text is inside `"double quotes"`; if your text contains a `"`, write `\"` instead.
- File paths and capital letters match exactly.
- After committing, GitHub Pages can take a minute; hard-refresh the browser (Ctrl/Cmd + Shift + R).
- Opening files by double-clicking on your own computer may not load essays — that's a browser restriction; it works once online (or with GitHub Desktop + any local server).
