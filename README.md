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

Until it has a custom domain, the site is served from
https://react-pure-loaders.github.io/react-pure-loaders.js.org/. Set the domain under
**Settings > Pages**, not with a `CNAME` file, then run the workflow again: the base path of every link
depends on it.

## Changing the react-pure-loaders version

Update the dependencies in `package.json`, then the install command, prop defaults and code sample in
`app/release.ts`.

## AI usage

See [AI_USAGE.md](AI_USAGE.md).
