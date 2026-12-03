# CLAUDE.md – GIC Forge Kit docs (Storybook)

Part of GIC Forge Kit. The plan, rules and current state live in the sibling monorepo: read `../gic-forge-kit/CLAUDE.md` and `../gic-forge-kit/docs/16-status-and-handoff.md` first; the `gic-forge-kit` skill is in `../gic-forge-kit/.claude/skills/`.

- Stories in `src/**/*.stories.ts`, guide pages in `src/**/*.mdx` (one per component in `src/components/`). Check every API name, icon name and behaviour claim against the library source.
- The libraries come from `vendor/*.tgz` during the trial: after a library change, repack in the monorepo and run `npm run sync-kit` here.
- Verify: `npm ci && npm run build-storybook`.
