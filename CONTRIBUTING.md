# Contributing to the AeternaSMP Wiki

Thanks for helping. The wiki is a plain static HTML site styled like the AeternaSMP website. You do not need a build tool — just edit the HTML.

## Ways to help

- **Report a problem:** [open an issue](https://github.com/Agilstepdino/AeternaSMP-Wiki/issues/new/choose) if a rule is wrong, a link is broken, or something is missing.
- **Fix it yourself:** edit the relevant file in `www/` and open a pull request.

## Site structure

```text
www/
  index.html              Home
  about.html              Disclaimer, links, license
  nations/                Registration, expansions, unions, loopholes
  crafts/                 Rifles, uniforms, and other custom items
  plugins/                Plugin commands and mechanics
  assets/
    style.css             Shared AeternaSMP site styles
    wiki.css              Wiki-only additions (tables, notes, cards, tabs)
    main.js               Shared interactions: fog background, nav, theme
    logo.png              AeternaSMP logo
    claims/               Example CalcMaps claim diagrams
    crafts/               Craft recipe screenshots
```

GitHub Pages serves `www/` directly. There is no generator and no Markdown step — the `.html` files are the source.

## Preview locally

```bash
python -m http.server 8000 --directory www
```

Open <http://localhost:8000>. Relative links and images only work correctly when served over HTTP, so use the server rather than opening a nested page as a bare file.

## Editing a page

Every page follows the same shape:

1. `<head>` with the Aeterna fonts, `assets/style.css` and `assets/wiki.css`.
2. `<canvas id="bg">` for the animated fog background, plus a skip link.
3. A shared `.site-header` with `.brand`, `.nav-toggle` and `.site-nav`.
4. `<main id="main">` with a `.page-hero` (eyebrow + title) and a `.section .wiki-content` body.
5. The shared `.site-footer` and `<script src="assets/main.js">`.

When adding a page:

- Copy an existing page at the same folder depth so the `assets/` paths stay correct (`assets/...` at the root, `../assets/...` one folder deep).
- Add the page to the header nav **and** the footer of every page, with `aria-current="page"` on the active link.
- Keep `<title>` as `Page name — AeternaSMP Wiki`.
- Use the existing CSS classes: `.eyebrow`, `.lead`, `.note`, `.btn`, `.btn-alt`, `.grid`/`.card`, `.quick-links`, `.steps`, `.admonition`, `.rule-callout`.
- Use the shared CSS variables for colour: `--amber`, `--teal`, `--plum`, `--ink`, `--fg`, `--mut`, `--line`.

`assets/style.css` and `assets/main.js` come from the main AeternaSMP website. Change them only if the same change should appear there too; otherwise put wiki-specific rules in `assets/wiki.css`.

## Content rules

- **Verify before publishing.** Only document commands, costs, and rules you have tested in-game or seen in an official staff announcement. If unsure, say so clearly instead of guessing.
- **Cite your source** in the pull request description: a staff announcement, a staff member's name, or a screenshot.
- **Do not publish personal information** (Discord user IDs, real names, DMs). Keep role mentions in the readable `@Nation Manager` form.
- **Mark missing information honestly.** "Not documented yet" is better than invented rules.
- **Do not link to Discord CDN attachments.** Those URLs expire. Save images under `www/assets/` and link them locally.
- **Always add alt text** to images.
- **Keep the unofficial disclaimer** and the CC BY-ND 4.0 license notice.

## Pull requests

1. Fork the repository and create a branch, for example `fix/expansion-wording`.
2. Preview your change with the local server and check every link you touched.
3. Commit with a clear message, e.g. `docs: clarify media bonus penalty`.
4. Push and open a pull request against `main`.
5. In the description, say **what changed, why, and where you verified the information**.

Merged changes to `main` are published automatically by the GitHub Actions workflow.

## License

By contributing, you agree that your contribution may be published under [CC BY-ND 4.0](LICENSE), the same license as the rest of the wiki content. Keep attribution and the disclaimer intact.
