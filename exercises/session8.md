# Exercise 8: One Task, the Whole Harness

**Session**: 8 — Capstone and Check\
**Duration**: 55 minutes, plus a 15-minute showcase

Build the book browser from your Session 6 task list with everything from the
course: a clear request, project guidance, a plan, a test first, and a
review. You reuse the Session 6 spec files, so you do not write them again.
Then decide which part helped. At the end, two of you show the room what you
did.

| Step | Time |
| --- | --- |
| 1. Write the request | 5 min |
| 2. Add guidance | 5 min |
| 3. Plan, test first, build | 30 min |
| 4. Review the result and the usage | 15 min |
| 5. Showcase | 15 min |

## The task

Build the book browser from your Session 6 task list:

- **The list.** A page that lists the titles of the books from
  `GET /api/books`. It shows a message when there are no books, and a safe
  message when the call fails.
- **The details.** When a visitor clicks a title, the page shows that book's
  details, including its author. It shows a message when the book does not
  exist, and a safe message when the call fails. A link takes the visitor back
  to the list.

Plain HTML, CSS and JavaScript, as the constitution requires. Paging is
optional: say in your request whether it is in or out.

## Start here

1. Start the API from your BookStore folder (command in the
   [language reference](README.md#language-reference)) and keep it running.
   Open `http://localhost:8080/api/books` in a browser to check it.
2. Open `bookstore-web` in VS Code, in its own window. This folder is your
   workspace for the whole session. In its terminal, run `npm ci` and then
   `npm run dev`. The page opens at `http://localhost:5173` and is empty for
   now.
3. Set the agent harness to **Copilot**, not **Local**. Turn on
   `chat.agentHost.agentDebugLog.enabled` before your first prompt.
4. Bring in your Session 6 files. In the `bookstore-web` terminal, make a
   branch, copy the files from your Session 6 folder, and commit them. The
   commit gives you a clean starting point. Later, `git diff` and Copilot Code
   Review show only your capstone changes.

   ```bash
   git switch -c capstone
   ```

   Spec Kit:

   ```bash
   cp -r <session6-folder>/bookstore-web/specs .
   mkdir -p .github/instructions
   cp <session6-folder>/bookstore-web/.github/instructions/bookstore-glossary.instructions.md .github/instructions/
   git add specs .github
   git commit -m "Bring in Session 6 spec files"
   ```

   OpenSpec:

   ```bash
   cp -r <session6-folder>/bookstore-web/openspec .
   mkdir -p .github/instructions
   cp <session6-folder>/bookstore-web/.github/instructions/bookstore-glossary.instructions.md .github/instructions/
   git add openspec .github
   git commit -m "Bring in Session 6 spec files"
   ```

   Replace `<session6-folder>` with the folder of your Session 6 clone. In
   PowerShell, use `Copy-Item -Recurse` instead of `cp -r`. Do not copy
   `.specify/`: Spec Kit changed the constitution there.

   No Session 6 files? Use the example in `specs-reference/001-browse-books/`
   and skip the copy. It is hand-written, so check its claims against your
   running backend before you rely on them, as you did in Session 6.
5. Read `.specify/memory/constitution.md`. It holds this project's agreed
   rules. Then read the spec, plan and task list. The constitution allows no
   production code until a person has read them.
6. Keep your notes outside the project. Two people will be picked at the end
   to show their work, so write down as you go: your request, one moment
   where something went wrong or you changed course, and the part of the
   harness that helped.

## 1. Write the request

**Goal:** Write a request that a new colleague could check without asking you
anything.

Write a request to Copilot for the task above: the list of books, and the
details page that opens when a visitor clicks a title. Write it yourself, in
your notes or in a new file outside the project. Do not send it yet. You will
use it in step 3.

Use three headings:

```markdown
## Context
The spec folder and the task list, and the behavior to keep.

## Task
Build the foundation, the list and the details. Say what, not how.

## Outcome
What a visitor sees and can click, and the tests that prove it.
```

Name the spec folder in the request. Do not copy the spec into it. Write only
what the spec leaves open.

Read it as a new colleague. Write down one thing they would still have to
ask, and fix it before you go on. Decide what the visitor sees when the list
is empty, when a book does not exist, and when the backend is down. If your
spec already says, point to it.

**Done when**: you have a request with all three headings, and it answers the
question a new colleague would have asked.

## 2. Add guidance

**Goal:** Record one decision and one review procedure that the next task can
reuse.

1. Create `.github/copilot-instructions.md` in `bookstore-web` with one team
   decision that is not in your spec or in your request. For example:

   ```text
   Keep the code that decides what to show free of the DOM and of fetch calls,
   so a test can run it without a browser.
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

## 3. Plan, test first, build

**Goal:** Review the plan before any code, and see each test fail before the
page it checks exists.

1. Start a new chat and send `/plan` followed by your request. Add: "Write no
   code yet."
2. Check the plan for four things: **Scope**, **Project fit**, **Decisions**
   and **Verification**. Scope: the foundation, the list and the details,
   and nothing else. Project fit: no framework, no hardcoded host or port, no
   raw error text shown to the visitor, and no file that both stories change.
   Decisions: it follows step 2. Ask for one revision if something is missing.
3. Choose **Approve Plan Only**, so you decide when implementation starts.
4. Foundation first. Ask Copilot to do the foundation tasks only: the shared
   code and the empty pages. Open the page. It loads, and each route shows a
   placeholder. No story is built yet.
5. The list, test first. Ask for the test only. Use Node's built-in test
   runner (`node --test`). It is part of Node, not a dependency, and the
   constitution allows only Vite as a dev dependency. Ask for the exact
   command that runs it. Ask Copilot to create the function as an empty stub
   first, so the test fails on an assertion and not on a missing file. Say
   what you expect to see fail and why.
6. Run it. Check that it fails because the behavior is missing. A test that
   fails with "cannot find module" tells you nothing about the page.

   The test should check three cases:

   | Case | The test should check |
   | --- | --- |
   | A list of books | Every title is in the result, and each one links to its details. |
   | An empty list | The empty message, not a blank page. |
   | A failed call | A fixed safe message. Pass in raw error text and check it never appears. |

   A test that only checks that a function exists proves nothing.
7. Ask Copilot to implement the list without weakening the test. Rerun the
   command.
8. The details, test first. Repeat steps 5 to 7 for the details page, with
   these three cases:

   | Case | The test should check |
   | --- | --- |
   | A book that exists | The details your spec lists, including the author, and a link back to the list. |
   | A book that does not exist | A fixed "not found" message and a link back. |
   | A failed call | A fixed safe message. Pass in raw error text and check it never appears. |

   If your task list marks the two stories as parallel, you may build them at
   the same time with `/fleet` or two sessions, as in Session 5. Each one
   still gets its own test first.
9. Check the exact responses of your own backend. Open each address in a
   browser, write down exactly what comes back, and add one test that uses
   that response:

   | Address | What it is |
   | --- | --- |
   | `http://localhost:8080/api/books?page=999` | An empty list. |
   | `http://localhost:8080/api/books/999999` | A book that does not exist. |
   | `http://localhost:8080/api/books/abc` | An ID that is not a number. |

   Run the tests. Then compare your answers with someone who chose another
   language.
10. Check the page yourself in the browser. Click a title. The details show,
    with the author. Use the link back. Reload on a details page. Then stop
    the backend and reload. You should see a short safe message, no raw error
    text, and not a blank page.

## 4. Review the result and the usage

**Goal:** Compare three reviews of the same change, and see what the work
cost.

1. Run `git diff` and `git status --short`. New files only show up in
   `git status`. Look for files outside your task, such as `package.json`,
   `vite.config.js`, your Session 6 spec files or anything in a backend
   folder. If you find one, ask Copilot why it changed.
2. Check two decisions. First, the one from step 2: does the function that
   decides what to show touch the DOM or call fetch? Second, the
   constitution's: did both stories change the same file? Then search the
   changed files for `innerHTML` and check whether any API data goes through
   it.
3. Run `/capstone-review` with your outcome.
4. In **Source Control**, hover over **Changes** and select **Copilot Code
   Review - Uncommitted Changes**.
5. Make a small table in your notes with one row per reviewer: you,
   `/capstone-review`, and Copilot Code Review. Write the real problems each
   one found and the comments that were noise. Which reviewer found
   something the others missed?
6. Optional, if you have time: start `copilot` in the workspace and run
   `/chronicle improve`. All suggestions start selected. Press Space to turn
   off any that your review did not confirm, then press Enter. If it finds no
   history, skip this.
7. Open **Agent Debug Logs** and read the token usage in the session summary.
   Check your Copilot usage page if your plan shows it. Tokens are not a
   price, so do not convert them. Write `unavailable` if you see nothing.
8. Write three lines for the showcase: the moment something went wrong or
   you changed course, the harness part that helped most, and one part you
   would change next time.

## 5. Showcase

**Goal:** Hear how two different runs of the same task went, and take one
idea back to your team.

The trainer picks two people. Each has 5 minutes to show:

- Their request, and the one thing a new colleague would still have asked.
- The page, live: the list, a click on a title, and the page with the backend
  stopped.
- The moment something went wrong or they changed course. For example, a
  plan that needed a revision, a test that failed for the wrong reason, or
  the response their backend gave for a missing book or an empty list.
- What the three reviews found.
- The harness part that helped most, and the one they would change.

Everyone else writes down one thing they would steal.

## Closing round

Share the part that helped most, and one step you will try with your team.
