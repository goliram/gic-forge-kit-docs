# GIC Forge Kit – Documentation (Storybook)

Live documentation for **@gic-forge-kit/styles**, **@gic-forge-kit/js-utils** and **@gic-forge-kit/ngx**, plus multi-component **Patterns**.

| Section | Contents |
|---|---|
| Introduction / Getting started | Install, theming & the `gfk.config.json` file, icons |
| Foundations | Colours (read live from the generated tokens), typography, spacing, shape |
| Styles (CSS) | Using the CSS framework without Angular |
| Components | Every Angular component, incl. the full data table reference |
| Patterns | Sign in, data table page, form with validation, confirm destructive action |
| Utilities (js-utils) | Module reference with live demos |

## Run locally

```bash
npm install
npm run storybook          # http://localhost:6006
npm run build-storybook    # static site in storybook-static/
```

## Where the packages come from

During the trial the three packages are installed from tarballs in `vendor/` (no registry needed).
To document unreleased changes from the monorepo:

```bash
# in ../gic-forge-kit
rush build
rush publish --pack --include-all --publish --release-folder dist-packages
# here
npm run sync-kit
```

When the packages are published (npmjs, GitHub Packages or the org's JFrog), replace the `file:vendor/...` entries in `package.json` with versions and delete `vendor/`.

## Hosting

- **Now (free):** GitHub Pages – `.github/workflows/pages.yml` builds and deploys on every push to `main`.
  Enable it once: *Settings → Pages → Source: GitHub Actions*.
- **Later (org):** Linux VM with pm2 – see `docs/12-hosting-with-pm2.md` and `docs/07-storybook-and-patterns.md` in the monorepo; a Jenkinsfile replaces the GitHub workflow.
