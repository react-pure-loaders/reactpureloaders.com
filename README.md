# react-pure-loaders.js.org

The website for [react-pure-loaders](https://github.com/react-pure-loaders/react-pure-loaders): a static
Next.js site hosted on GitHub Pages.

## Development

Node.js and pnpm versions are pinned in `mise.toml`.

```sh
mise install
pnpm install
pnpm dev
```

`pnpm check`, `pnpm typecheck`, `pnpm test` and `pnpm build` all run on pull requests.

## Deployment

Every push to `master` builds the site and publishes it to GitHub Pages
(`.github/workflows/pages.yml`).

The custom domain is set under **Settings > Pages**, not with a `CNAME` file, and is registered in
[js-org/js.org](https://github.com/js-org/js.org/blob/master/cnames_active.js). After changing the custom
domain, run the workflow again: the base path of every link depends on it.
