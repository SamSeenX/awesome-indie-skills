# Project Rules

1. **Zero Star Gate, Strict Quality Gate:** Every entry in `entries/<slug>.json` must pass `node scripts/validate.mjs` (schema, uniqueness, public HTTP 200 repo, `LICENSE`, `README.md`, and `SKILL.md` for `type: "skill"`).
2. **200-Line Limit:** All `.js`, `.mjs`, and `.css` files must remain strictly under 200 lines.
3. **VanillaSSG Design Contract:** All UI in `web/` must follow `web/docs/UI_UX_PLAYBOOK.md` and `web/src/styles/tokens.css` (`paper` | `expressive` | `graphite` themes, segmented pill controls, no raw `<select>` or native dialogs).
4. **Generated Files:** Never manually edit `README.md` or `data/catalog.json`; run `node scripts/build-catalog.mjs`.
