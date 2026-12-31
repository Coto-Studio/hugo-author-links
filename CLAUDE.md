# CLAUDE.md

A one-page Hugo site at https://links.ndrc.co that collects Nelson/Roberto's links. It has no theme.

## Commands

```bash
hugo server -D --bind 0.0.0.0
bun run check
```

Run `bun run check` before every commit. It lints the JavaScript and tests the built site. A fresh clone needs `bun install` first, and the gate needs Bun 1.5+, Hugo and Google Chrome.

## Comments

Don't write comments in code, templates or config. Record quirks and workarounds in `docs/front-end-notes.md`, and read it before changing styles or scripts.

## Deployment

A push to `main` runs the gate, builds the image and deploys it to coto-v3. The Hugo version is the tag in the `Dockerfile`. `docker-stack-op.yaml.tpl` reads the 1Password item named by the repo's `ITEM_ID` variable, which needs `deploy/stack`, `deploy/service`, `deploy/image`, `deploy/port` (3000), `deploy/host`, `deploy/user` and `domain/main`.
