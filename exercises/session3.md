# Exercise 3: Give Copilot Team Decisions

**Session**: 3 — Context Engineering\
**Duration**: 25 minutes, plus a 5-minute closing round\
**Project**: A fresh clone of the BookStore API.

This exercise stands alone. Start from a fresh clone, not a folder used for
another session.

## Goal

You see how instruction files change what Copilot does, by running the same
request without and with team instructions.

## Start here

- In the fresh clone, open your chosen backend folder in VS Code:
  `bookstore-ts`, `bookstore-go`, `bookstore-py`, or `bookstore-kt`. The
  sheet calls this folder `bookstore`.
- Set the agent harness to **Copilot**, not **Local**. Use the same model
  for both runs.
- Keep `AGENTS.md` unchanged. If Copilot asks coaching questions, say
  *just tell me*.

The request for both runs:

```prompt
Add a DELETE /api/reviews/{id} endpoint. Return HTTP 204 when a review is
deleted and HTTP 404 when it does not exist. Add tests.
```

The three team decisions you check:

- An ID that is not a valid integer, such as `abc`, returns HTTP 400.
- New handler tests use the test kit for your language.
- Copilot changes only the files needed for the endpoint.

All paths below are relative to `bookstore`:

| Language | Handler patterns (`applyTo`) | Test kit |
| --- | --- | --- |
| TypeScript | `src/handler/**/*.ts, tests/handler/**/*.ts` | `tests/testkit.ts` |
| Go | `internal/handler/**/*.go` | `internal/handler/testkit_test.go` |
| Python | `bookstore/handler/**/*.py, tests/handler/**/*.py` | `tests/testkit.py` |
| Kotlin | `src/main/kotlin/bookstore/handler/**/*.kt, src/test/kotlin/bookstore/handler/**/*.kt` | `src/test/kotlin/bookstore/testkit/TestKit.kt` |

## 1. Run without instructions

1. Start a new chat and send the request.
2. Check the changed files in the **Source Control** view. Does Copilot
   follow each of the three decisions?
3. Discard all changes in the **Source Control** view, including new files.

**Done when**: you know which decisions Copilot followed, and the project
has no changes.

## 2. Add instructions

1. Create `.github/copilot-instructions.md` with:

   ```text
   Change only files needed for the requested task.
   Before changing an API handler, read .github/instructions/api.instructions.md.
   ```

2. Create `.github/instructions/api.instructions.md` with the template
   below. Replace `<handler-patterns>` and `<test-kit-path>` with the
   values from your language's row in the table:

   ```markdown
   ---
   applyTo: '<handler-patterns>'
   ---
   New endpoints return HTTP 400 when an ID is not a valid integer, such as abc.
   New handler tests use the test kit in <test-kit-path>.
   ```

3. Open **Chat: Open Customizations** from the Command Palette. Select
   **Instructions** and check that both files are listed.

**Done when**: both instruction files are listed.

## 3. Run with instructions

1. Start a new chat and send the same request.
2. Open **Developer: Show Chat Debug View** and check whether both
   instruction files were sent with the request.
3. Check the changed files in the **Source Control** view. Does Copilot
   follow each of the three decisions now?

Instructions guide Copilot; they do not guarantee a result. A file can load
without changing the code Copilot writes. Review still matters.

**Done when**: you can say which decisions changed between the two runs.

## Closing round

Share one instruction you would add to your own project.
