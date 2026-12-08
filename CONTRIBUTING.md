# Contributing to the AeternaSMP Wiki

Thanks for helping make this wiki better. You do not need to be a programmer — corrections to a single sentence are just as valuable as a whole new guide.

## Ways to help

- **Report a problem:** [open an issue](https://github.com/Agilstepdino/AeternaSMP-Wiki/issues/new/choose) if a rule is wrong, a link is broken, or something is missing.
- **Fix it yourself:** edit a page and open a pull request. Use the *Edit* button on the website to jump straight to the right file.

## Local setup

The site is built with [MkDocs Material](https://squidfunk.github.io/mkdocs-material/).

```bash
git clone https://github.com/Agilstepdino/AeternaSMP-Wiki.git
cd AeternaSMP-Wiki
python -m pip install -r requirements.txt
mkdocs serve
```

Open <http://127.0.0.1:8000> to preview. The server reloads when you save a file.

Before opening a pull request, check the build:

```bash
mkdocs build --strict
```

`--strict` turns warnings (for example, broken internal links) into errors. The CI workflow runs the same check.

## Where files go

```text
docs/
  index.md              Home page
  about.md              Disclaimer, links, license
  nations/              Registration, expansions, unions, loopholes
  crafts/               Rifles, uniforms, and other custom items
  plugins/              Plugin commands and mechanics
  assets/               Images and custom CSS
mkdocs.yml              Site name, theme, navigation and plugins
```

Add pages to `docs/` and register them in the `nav:` section of `mkdocs.yml`, or they will not appear in the site menu.

## Page style guide

1. Start with **one** `#` heading. Use `##` and `###` underneath. Keep heading text short and descriptive — it becomes the anchor link.
2. Put the most important rule near the top. Follow with numbered steps or a table.
3. Use Markdown, not raw HTML, for navigation. Internal links use relative paths such as `[Registration](registration.md)` or `[Home](../index.md)`.
4. Use admonitions for things that must not be missed:

    ```markdown
    !!! warning "Penalty"
        Missing the posting conditions shrinks your land.
    ```

5. Use tables for repeated data (costs, colours, rules) and `- [ ]` task lists for checklists.
6. Put copyable templates in fenced code blocks (` ```text ... ``` `) so nothing is lost when copying to Discord.
7. Name files in lowercase with hyphens (`registration.md`, not `Registration-Final.md`).
8. Add a short "Back" or "Next" link at the bottom of a page when it helps navigation.

## Content rules

- **Verify before publishing.** Only document commands, costs, and rules you have tested in-game or seen in an official staff announcement. If you are unsure, mark it clearly as unconfirmed instead of guessing.
- **Cite your source** in the pull request description: a moderation announcement, a staff member's name, or a screenshot.
- **Do not publish personal information** (Discord user IDs, real names, DMs). Role pings are fine; keep them in the plain `@Nation Manager` form in wiki text.
- **Mark missing information honestly.** A page that says "not documented yet" is more useful than one with invented rules.
- **Do not link to Discord CDN attachments.** Those URLs expire. Save the image under `docs/assets/` and link it locally.
- **Always add alt text** to images so screen readers and search engines can understand them.
- **Keep the unofficial disclaimer.** This wiki is not an official AeternaSMP publication.

## Images

Place images in `docs/assets/` (or a subfolder such as `docs/assets/crafts/`) and reference them relative to the Markdown file:

```markdown
![Rifle recipe](../assets/crafts/riflecraft.png)
```

Use PNG for recipes and diagrams. Keep files reasonably small; large images slow down the site for everyone.

## Pull requests

1. Fork the repository and create a branch, for example `fix/expansion-wording`.
2. Make your change and run `mkdocs build --strict`.
3. Commit with a clear message, e.g. `docs: clarify media bonus penalty`.
4. Push your branch and open a pull request against `main`.
5. In the description, say **what changed, why, and where you verified the information**.

A maintainer reviews for accuracy, style, and broken links before merging. Merged changes to `main` are published automatically to GitHub Pages.

## License

By contributing, you agree that your contribution may be published under [CC BY-ND 4.0](LICENSE), the same license as the rest of the wiki content. Keep attribution and the disclaimer intact.
