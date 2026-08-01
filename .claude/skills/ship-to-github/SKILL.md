---
name: ship-to-github
description: Push a local repo to GitHub (optionally under a different account, cleanly), create a dev branch from main, and add a PR quality-gate Actions workflow adapted to the repo's actual stack
trigger: /ship-to-github
---

# /ship-to-github

Takes a local git repo from "not on GitHub yet" (or "on GitHub but missing CI gating") to: pushed, with a `dev` branch, and a required-status-check PR pipeline — without leaving stray credentials or lint debt behind. This is not a copy-paste template; every step adapts to what's actually in the repo.

Pairs with `setup-code-checks` (local pre-commit pipeline). If the repo has no `.husky/pre-commit`, ESLint/Biome config, or test runner yet, run that skill first — this skill assumes those checks already exist and re-purposes them for CI.

## Step 1 — Name the repo (only if not already named)

Read `package.json`'s `name` field. If it's already a sane lowercase-hyphenated name, propose using it as-is for the GitHub repo name — don't invent a new one just to be different. Only propose alternatives if the field is missing, generic (`app`, `project`), or the user asks for options. Ask via `AskUserQuestion`, don't assume.

## Step 2 — Confirm target repo & account

Ask (don't assume):
- Repo URL — and whether it already exists on GitHub or needs creating.
- Which account owns it: the one `gh auth status` already shows active, or a different one.

If it's a **different account**, see "Credential switch" below before touching git. If it's the current account, skip straight to Step 3.

### Credential switch (temporary account for this push only)

Two independent things can change — ask which:
1. **Push authentication** (whose token authorizes the push) — always reversible, no trace left after cleanup.
2. **Commit author identity** (`user.name`/`user.email` baked into the commit objects) — if changed, this is **permanent public history** once pushed. Local cleanup afterward cannot undo it. Confirm explicitly before amending authorship.

Procedure:
```bash
gh auth status                                            # see who's active now
gh auth login --hostname github.com --git-protocol https --web --scopes repo,workflow
# ^ run in background (run_in_background: true) — it prints a one-time code + URL.
#   Read the task output file to get the code, tell the user to authorize it
#   in their browser, then continue once the background task notification arrives.
#   Include --scopes repo,workflow up front — a token missing `workflow` scope
#   will push code fine but get REJECTED on any .github/workflows/*.yml file
#   ("refusing to allow an OAuth App to create or update workflow ... without
#   `workflow` scope"). Cheaper to ask for it now than to gh auth refresh later.
```
After login, **git will still silently use the OLD account** even though `gh auth status` shows the new one active — Git Credential Manager (or whatever `credential.helper` is set) caches the previous token ahead of gh's own credential source. Fix:
```bash
gh auth setup-git     # adds a github.com-scoped credential.helper pointing at `gh auth git-credential`
```
Then, if authorship should change (per the question above):
```bash
git config user.name "<New Name>"
git config user.email "<new-email>"
git commit --amend --reset-author --no-edit    # only if a commit already exists locally under the old identity
```
Push. If it's rejected with a 403 "Permission denied to <old-account>", the credential helper fix above didn't take — re-run `gh auth setup-git` and retry; do not fall back to embedding a token in the remote URL.

**Cleanup — do this immediately after the push succeeds, every time:**
```bash
gh auth logout --hostname github.com --user <new-account>
gh auth switch --hostname github.com --user <original-account>
git config --global --unset-all credential.https://github.com.helper
git config user.name "<original name>"
git config user.email "<original email>"
```
Verify with `gh auth status` (only original account listed) and `git config --global --get-all credential.https://github.com.helper` (empty output). Tell the user plainly: local credential trace is gone, but the commit authorship and GitHub's own sign-in audit log for the other account are **not** erasable from here — that's expected and fine, just don't imply otherwise.

## Step 3 — Get local checks green before the first push

Before `git add -A && git commit`, assume the pre-commit hook (husky/lint-staged/gitleaks/trufflehog/tests/audit — whatever's configured) will run and may fail on pre-existing lint/format issues in code that's never been committed before. When it fails:
- Fix the **actual reported errors** (unused imports, unescaped JSX entities, `a11y` anchor-without-href issues, etc.) — don't reach for `--no-verify`.
- Re-run the specific failing tool directly (e.g. `npx eslint .`) to confirm clean before re-attempting the commit, instead of re-running the full hook repeatedly.
- Common a11y fix pattern: a placeholder `<a href="#">` with no real navigation target → convert to `<button type="button">` with `bg-transparent border-none p-0 cursor-pointer` to neutralize default button chrome, rather than inventing a fake href.
- Common unescaped-entity fix: replace literal `"`/`'` in JSX text with `&ldquo;`/`&rdquo;`/`&apos;`.

Commit only after the hook passes on its own merits.

## Step 4 — Create `dev` from `main`

```bash
git checkout -b dev main
git push -u origin dev
git checkout main && git push -u origin main   # if main wasn't pushed yet
```
If `dev` needs the CI workflow file too (it will, per Step 5), add that file before or right after branch creation, then fast-forward `main` to match:
```bash
git checkout main && git merge dev --ff-only && git push origin main
```

## Step 5 — Generate the PR quality-gate workflow

Don't reuse a generic template blindly — detect the repo's **actual** tooling first and map every job to what's really there:

| Check | Detect via | Node example | If Python instead |
|---|---|---|---|
| Secret scan | any `.husky/pre-commit` line running trufflehog/gitleaks | `trufflesecurity/trufflehog@main` action + `gitleaks/gitleaks-action@v2` | same actions |
| Lint/format/test | `package.json` scripts (`lint`, `format:check`, `test`) | `npm run lint` (ESLint), `npm run format:check` (Biome/Prettier), `npm run test` (**check whether it's actually Jest or Vitest** — don't assume Jest just because a sample mentions it; `@testing-library/jest-dom` alone does NOT mean Jest is the runner, it's a matcher library usable with Vitest too) | `pre-commit/action@v3.0.1` + explicit `pytest` step (pytest is commonly pinned to the `pre-push` git hook stage locally and gets silently skipped by `pre-commit/action`'s default stage — run it as its own CI step, not through the hook) |
| Dependency audit | `package.json` `audit` script | `npm run audit` (`npm audit --audit-level=high`) | `pip-audit` after `uv sync`/`pip install` |
| SonarQube | `sonar-project.properties` | scan + quality-gate actions; if `sonar.javascript.lcov.reportPaths` points at `coverage/lcov.info`, add a `test:coverage` step **before** the scan step so that file exists | same actions, no coverage step needed unless configured |
| Gatekeeper | always | `needs: [...]`, `if: always()`, summarizes each job's `result`, exits 1 if anything isn't `success` | same |

Structure:
```yaml
on:
  workflow_dispatch:
  pull_request:
    branches: [dev, main]   # match this repo's actual branch names, not a generic staging/demo/main list
permissions:
  contents: read
  pull-requests: read
jobs:
  <secret-scan-job>:
  <lint-test-job>:
  <audit-job>:
  <sonarqube-job>:
  gatekeeper:
    needs: [<all four job ids>]
    if: always()
    steps:
      - run: |
          # loop over needs.<job>.result, print PASSED/FAILED/CANCELLED/NOT RUN
          # per entry, write a $GITHUB_STEP_SUMMARY table, exit 1 on any non-success
```
Write the file to `.github/workflows/<name>.yml`, commit, and push to whichever branch(es) can be a PR base (usually both `dev` and `main` — GitHub needs the workflow file present in the branch a PR targets to evaluate it there).

## Step 6 — Tell the user what CI alone can't do

The workflow makes checks run and fail; it does **not** by itself disable the merge button. Always say explicitly: go to repo **Settings → Branches → branch protection rule** (for each protected branch) → enable "Require status checks to pass before merging" → select the **Gatekeeper** check specifically (not the individual sub-jobs). Also flag any secrets the workflow needs (`SONAR_TOKEN`, `SONAR_HOST_URL`, etc.) that must exist as repo secrets or that job fails immediately on first run.

If checks appear to "not be running" after all this, the two most common causes, in order of likelihood:
1. No PR has been opened yet — `pull_request` triggers don't fire on direct pushes, only on actual PRs (or `workflow_dispatch`).
2. Branch protection hasn't been configured yet — checks can run and even fail while the merge button stays enabled regardless.

Ask the user what they're actually observing before diagnosing further; this needs their eyes on the Actions tab / PR page, not a guess.
