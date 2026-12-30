# Contributing

Thank you for helping. Small fixes are as welcome as big ones. For a large change, please open an issue first so we can agree on it before you spend time.

## Set up

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

## Make a change

1. Fork the repository and create a branch from `main`, such as `fix/menu-focus` or `feat/video-block`.
2. Make one change per branch.
3. Run `npm run check`. It runs the linter, tests and build, the same as GitHub does.
4. Open a pull request to `main` and say what changed and why. Branches are deleted after merging.

## What to keep in mind

- **One place for content.** Every word, image, link and colour belongs in `data/data.json`. When you add a field, add it to `lib/content-schema.mjs`, the README table and, if it has rules, the tests.
- **Fast.** Prefer CSS to JavaScript, and server components to client ones. Explain any new dependency in the pull request.
- **For everyone.** Keep keyboard use, alt text, readable contrast and reduced motion working.
- **Safe.** Do not loosen the rules in `lib/security.mjs` without explaining why.
- **Free to share.** Only add photos, models and fonts whose licence allows anyone to reuse them, and list them in `CREDITS.md`. Use small WebP images.

By contributing, you agree that your work is shared under the [MIT licence](./LICENSE).
