<meta name="google-site-verification" content="D2FYtqcfzEH1J2SD3Nu86AXnkd9W9YqdoUjABu0Idbw" />

<p align="center">
  <img src="docs/assets/wiki.png" alt="AeternaSMP Wiki" width="760" />
</p>

<p align="center">
  <a href="https://agilstepdino.github.io/AeternaSMP-Wiki/"><strong>Open the wiki site →</strong></a>
</p>

# AeternaSMP Wiki

The unofficial AeternaSMP wiki, written by a member of the staff for players. Guides for nation registration, unions, expansions, custom crafts, server plugins, and more.

> **Unofficial:** This wiki is not published or endorsed by AeternaSMP management. If a rule here conflicts with an announcement in Discord, the Discord announcement wins.

## What's inside

| Section | Description |
| --- | --- |
| [Nations](docs/nations/index.md) | Found a nation, calculate starting land, draw CalcMaps claims, expand, and form unions. |
| [Crafts](docs/crafts/index.md) | Custom rifles, historical uniforms, and the materials or shop keys required. |
| [Plugins](docs/plugins/index.md) | Plugin commands and mechanics (still being written). |
| [About](docs/about.md) | Disclaimer, useful links, license, and attribution. |
| [Live map](https://map.aeternasmp.com) | The AeternaSMP dynamic map. |

Every page is also published as a searchable website with a theme, navigation, and edit links: **[https://agilstepdino.github.io/AeternaSMP-Wiki/](https://agilstepdino.github.io/AeternaSMP-Wiki/)**

## Quick start

1. Read the [nation registration guide](docs/nations/registration.md) for the `2,000 km²` per-member rule, the `45,000 km²` cap, and the `+10,000 km²` media bonus.
2. Draw your borders on [CalcMaps](https://www.calcmaps.com/map-area/) and screenshot it with the size bar visible.
3. Fill in the registration template, attach your flag and claim, and ping `@Nation Manager` in Discord.
4. Browse [crafts](docs/crafts/index.md) and [plugins](docs/plugins/index.md) for the features available in-game.

## Run the wiki locally

The site is built with [MkDocs Material](https://squidfunk.github.io/mkdocs-material/).

```bash
python -m pip install -r requirements.txt
mkdocs serve
```

Then open <http://127.0.0.1:8000>. `mkdocs build --strict` is also run on every push and pull request to catch broken links.

## Contributing

Missing a rule? Found a typo? See [CONTRIBUTING.md](CONTRIBUTING.md) for the page style guide, preview instructions, and how to submit changes. You can also [open an issue](https://github.com/Agilstepdino/AeternaSMP-Wiki/issues/new/choose).

## Publishing

The [`docs.yml`](.github/workflows/docs.yml) workflow builds the site with `mkdocs build --strict` and deploys to the `gh-pages` branch on pushes to `main`. If GitHub Pages is not enabled yet, go to **Settings → Pages → Build and deployment → Source** and choose **Deploy from a branch → gh-pages / (root)**.

## License

Wiki content is licensed under [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/) — see [LICENSE](LICENSE) and the [about page](docs/about.md). You may share it with attribution, but not distribute adapted versions.
