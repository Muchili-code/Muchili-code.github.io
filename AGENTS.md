# Repository Guidelines (AGENTS.md)

This file applies to all AI coding agents (Antigravity, Codex, etc.) working in `Muchili-code.github.io`.

## 1. Pre-Commit Changelog Rule (Required)

Before running `git commit` or publishing a site/configuration update, **always pause and ask the user whether to update the changelog** (`docs/changelog.yml` and `docs/changelog.md`):

1. Inspect the pending `git diff` / staged changes first.
2. Follow the policy noted in `docs/changelog.md`:
   - **Recommend recording**: major website architecture/UI redesigns, new pages or sections, notable new features, or completed course note collections.
   - **Recommend skipping**: tiny typo fixes, minor CSS tweaks, or routine maintenance.
3. Ask the user directly before committing, and **always include**:
   - Your clear recommendation (whether this change is worth recording and why).
   - A ready-to-use draft entry for `docs/changelog.yml` (date `YYYY-MM-DD`, type `pageupdate` / `function` / `newpage`, concise Chinese `text`, and `href`).
4. If the user confirms updating the changelog:
   - Add the entry at the top of the matching year in `docs/changelog.yml`.
   - If the entry starts a new year not yet present in `docs/changelog.md`, add `## YYYY` and `{{ YYYY }}` at the top of the year list in `docs/changelog.md`.
   - Rebuild and verify before committing the changelog together with the changes.

### `docs/changelog.yml` Format Reference

```yaml
- "2027":
  - "2027-01-02":
    - "pageupdate":
        text: 简明描述本次页面或功能更新
        href: /Navigation/navigation.html
```

## 2. Build & Verification Workflow

- Build command: `python -m mkdocs build`
- Offline link & anchor verification: `python scripts/check_site.py` (must pass with `0 errors`).
- Do **not** run `git commit` or `git push` until the user has reviewed the result or explicitly asked to commit/push.

## 3. Navigation Page Conventions

- `docs/Navigation/sites.json` is the single source of truth rendered by `hooks/navigation.py` and `overrides/partials/navigation.html`.
- Keep the `cat-research` category ID intact (`hooks/navigation.py` reuses it to generate `docs/research/index.md`).
- Keep `glightbox: false` in `docs/Navigation/navigation.md` and avoid heavy full-screen `backdrop-filter` or continuous idle animations in `docs/Navigation/nav_style.css`.
