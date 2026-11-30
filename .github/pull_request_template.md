## Screenshots
Not applicable: this change adds a CI workflow and does not change the user interface.

## Recordings
Not applicable: this change adds a CI workflow and does not change interactions or animations.

## What changed
Added a GitHub Actions workflow that runs `npm test` for pull requests and pushes to `main`. It uses Node 22, read-only repository permissions, pinned action versions, and a 10-minute timeout. The Ubuntu runner includes `unzip`, which the package test uses.

## Before / After
Before: tests ran only when someone ran them locally.
After: GitHub Actions runs the existing test suite for pull requests and pushes to `main`.

## Alignment
This closes the repository's missing CI check so changes to the audited photo logic and bundled download are checked automatically.

## Changelog
- Added pull request and `main` push test automation.

## Testing
- `npm test`: 13 tests passed.
- Confirmed the package test's `unzip` dependency exists on the GitHub-hosted Ubuntu runner.
- `git diff --check`: passed.
