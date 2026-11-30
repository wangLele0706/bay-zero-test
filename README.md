# bay-zero-test

This is a test repository used to verify the GitHub PR review workflow.

## Purpose

The project exists solely as an acceptance-test fixture for the pull request
review pipeline. It contains no production code, and nothing here is intended
for real use.

## Contents

- `pull-number.mjs` — exports `isValidPullNumber(value)`, a small validation
  helper used by the test suite.
- `polling.test.mjs` — `node:test` coverage for pull number validation.

## Running the tests

```sh
node --test polling.test.mjs
```
