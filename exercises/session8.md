# Exercise 8: One Task, the Whole Harness

**Session**: 8 — Capstone and Check\
**Duration**: 40 minutes

Pick one small BookStore task and run it with everything from the course:
a clear request, project guidance, a plan, a test first, and a review. Then
decide which part helped.

Start from a clean copy of BookStore. Open your BookStore folder (`bookstore`)
in VS Code, set the agent harness to **Copilot**, not **Local**, and turn on
`chat.agentHost.agentDebugLog.enabled` before your first prompt. Say *just
tell me* if `AGENTS.md` makes Copilot ask coaching questions.

## 1. Choose a task and write the request

**Goal:** Write a request that a new colleague could check without asking you
anything.

Pick one task:

| Task | What to build | Setup |
| --- | --- | --- |
| API | `GET /api/books/{id}` returns HTTP 400 for a non-numeric ID. Valid and missing IDs behave as before. | None. The test needs no running server. |
| Web | A page in `bookstore-web` that lists book titles from `GET /api/books`, with an empty state and a safe error message. Vanilla HTML, CSS and JavaScript. | Open `bookstore-web` in a second VS Code window and follow its README. Start the backend in a separate terminal. |
| MCP | A tool in `../mcp-sqlite/server.py` that returns `title` and `review_count` for each book, and nothing else. | Start the backend once to create `store.db`. Review access to the shared server file before approving it. |

Write the request with three headings:

```markdown
## Context
The files or area, and the behavior to keep.

## Task
One change. Say what, not how.

## Outcome
What a visitor, caller or tool user sees, and the test that proves it.
```

Read it as a new colleague. Write down one thing they would still have to
ask, and fix it before you go on. For the MCP task, decide what a book with
zero reviews returns.

## 2. Add guidance

**Goal:** Record one decision and one review procedure that the next task can
reuse.

1. Create `.github/copilot-instructions.md` with one team decision that fits
   your task and is not already in your request. For example:

   ```text
   New API error responses must not expose internal exception text.
   ```

2. Create `.github/skills/capstone-review/SKILL.md`:

   ```markdown
   ---
   name: capstone-review
   description: Review a BookStore change against its stated outcome and tests. Use when asked to review the capstone change.
   disable-model-invocation: true
   ---
   # Capstone review
   Compare the diff with the requested outcome.
   Report missing evidence and unrelated changes. Do not edit files.
   ```

3. Start a new chat so Copilot picks up both files.

The skill only runs when you call `/capstone-review`.

## 3. Plan, then test first

**Goal:** Review the plan before any code, and see the test fail before the
fix.

1. Start a new chat and send `/plan` followed by your request. Add: "Write a
   failing test before changing production code."
2. Check the plan for four things: **Scope**, **Project fit**, **Decisions**
   and **Verification**. Ask for one revision if one is missing.
3. Choose **Approve Plan Only**, so you decide when implementation starts.
4. Web task only: before the test, ask Copilot to save `spec.md`, `plan.md`
   and `tasks.md` under `specs/capstone/` in `bookstore-web`. Check them
   against the constitution, as in [Session 6](session6.md).
5. Ask for the test only, and for the exact command that runs it. Say what
   you expect to see fail and why.
6. Run it. Check that it fails because the behavior is missing, not because
   of a missing dependency.

   | Task | The test should check |
   | --- | --- |
   | API | The status for an invalid ID. |
   | Web | A visible state, or the behavior that produces it. |
   | MCP | The returned fields and the review count. |

   A test that only checks that a function exists proves nothing.
7. Ask Copilot to implement the change without weakening the test. Rerun the
   command.
8. Check the result yourself. API: also try a valid and a missing ID. Web:
   open the page against the running backend. MCP: call the tool on the
   training database.

The project has one failing review validation test on purpose. Leave it
alone and note it as a baseline failure.

## 4. Review the result and the usage

**Goal:** Compare three reviews of the same change, and see what the work
cost.

1. Run `git diff` and `git status --short`. New files only show up in
   `git status`. If a file is outside your task, ask Copilot why it
   changed.
2. Run `/capstone-review` with your outcome. Compare its findings with yours.
3. In **Source Control**, hover over **Changes** and select **Copilot Code
   Review - Uncommitted Changes**. Compare its comments with the first two
   reviews.
4. Start `copilot` in the workspace and run `/chronicle improve`. All
   suggestions start selected. Press Space to turn off any that your review
   did not confirm, then press Enter. If it finds no history, skip this.
5. Open **Agent Debug Logs** and read the token usage in the session summary.
   Check your Copilot usage page if your plan shows it. Tokens are not a
   price, so do not convert them. Write `unavailable` if you see nothing.
6. Write two lines: the harness part that helped most, and one part you
   would change next time.

## Closing round

Share your task, the part that helped most, and one step you will try with
your team.
