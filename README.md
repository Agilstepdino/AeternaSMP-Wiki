<meta name="google-site-verification" content="D2FYtqcfzEH1J2SD3Nu86AXnkd9W9YqdoUjABu0Idbw" />

<p align="center">
  <img src="www/assets/logo.png" alt="AeternaSMP" width="96" />
</p>

# AeternaSMP Wiki

The unofficial AeternaSMP wiki, written by a member of the staff for players. Guides for nation registration, unions, expansions, custom crafts, server plugins, and more.

> **Unofficial:** This wiki is not published or endorsed by AeternaSMP management. If a rule here conflicts with an announcement in Discord, the Discord announcement wins.

**[Open the wiki website →](https://agilstepdino.github.io/AeternaSMP-Wiki/)**

## The website

The site is plain static HTML — the same design system as the [AeternaSMP website](https://aeternasmp.com): dark world background, ember gold / fog teal accents, Bricolage Grotesque headings, Figtree body text, and the shared header, navigation and footer. It is built from the files in [`www/`](www/), and GitHub Pages serves that folder directly.

| Page | File |
| --- | --- |
| Home | [`www/index.html`](www/index.html) |
| Nations | [`www/nations/index.html`](www/nations/index.html), [registration](www/nations/registration.html), [expansions](www/nations/expansions.html), [unions](www/nations/unions.html), [edge cases](www/nations/loopholes.html) |
| Crafts | [`www/crafts/index.html`](www/crafts/index.html), [rifles](www/crafts/rifles.html), [uniforms](www/crafts/uniforms.html) |
| Plugins | [`www/plugins/index.html`](www/plugins/index.html), [land plugin](www/plugins/land.html) |
| About | [`www/about.html`](www/about.html) |

## Quick start

1. Read the [nation registration guide](www/nations/registration.html) for the `2,000 km²` per-member rule, the `45,000 km²` cap, and the `+10,000 km²` media bonus.
2. Draw your borders on [CalcMaps](https://www.calcmaps.com/map-area/) and screenshot it with the size bar visible.
3. Fill in the registration template, attach your flag and claim, and ping `@Nation Manager` in Discord.
4. Browse [crafts](www/crafts/index.html) and [plugins](www/plugins/index.html) for the features available in-game.

## Run it locally

No build step, no dependencies:

```bash
python -m http.server 8000 --directory www
```

Then open <http://localhost:8000>. Or just open `www/index.html` in a browser.

## Contributing

Found a typo or a missing rule? Edit the relevant `.html` file in `www/` directly and open a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md) for the shared layout, style rules, and review process. You can also [open an issue](https://github.com/Agilstepdino/AeternaSMP-Wiki/issues/new/choose).

## Publishing

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) publishes `www/` to the `gh-pages` branch on every push to `main`. If GitHub Pages is not enabled yet, go to **Settings → Pages → Build and deployment → Source** and choose **Deploy from a branch → gh-pages / (root)**.

## License

Wiki content is licensed under [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/) — see [LICENSE](LICENSE) and the [about page](www/about.html). You may share it with attribution, but not distribute adapted versions.
