# Exercise 6: From Idea to Task List

**Session**: 6 — Spec-Driven Development and DDD\
**Duration**: 30 minutes

Pick **Spec Kit** or **OpenSpec**. The feature and the steps are the same:
a visitor browses books, opens one and sees its author. Do not write
application code.

An agent that gets a vague request fills the gaps with guesses. Specs give it
files to work from, and you review each file before the next step. A mistake
costs less in a one-page spec than in 400 lines of code. You stop before the
code and review the files only.

| File | Question it answers |
| --- | --- |
| Glossary | What do we mean by these words? |
| Spec | What does the visitor need, and why? |
| Plan | How will we build it? |
| Task list | In which steps? |

## Start

1. Start the BookStore API from your BookStore folder (start command in the
   [language reference](README.md#language-reference)). Check
   `http://localhost:8080/api/books` in a browser.
2. Open the `bookstore-web` folder in a second VS Code window. Open a
   terminal there and set the agent harness to **Copilot**.
3. Read `.specify/memory/constitution.md`. It holds the web project's agreed
   rules. The spec, plan and tasks must follow them.
4. Set up your tool:

   | | Spec Kit | OpenSpec |
   | --- | --- | --- |
   | Set up | `specify init --here --force --integration copilot` | `openspec init --tools github-copilot --no-copilot-cloud` |
   | Spec | `/speckit-specify` | `/opsx-propose` |
   | Plan | `/speckit-plan` | made by `/opsx-propose` (`design.md`) |
   | Tasks | `/speckit-tasks` | made by `/opsx-propose` (`tasks.md`) |
   | Fix | ask in chat, `/speckit-clarify` | ask in chat, `/opsx-update` |
   | Check | `/speckit-analyze` | `openspec validate <change>` |
   | Files in | `specs/` | `openspec/changes/<change>/` |

   Spec Kit overwrites the constitution when it initializes. Put it back:

   ```bash
   git restore .specify/memory/constitution.md
   ```

5. Start a new Copilot chat and type `/`. You see `speckit-specify` or
   `opsx-propose`.

## 1. Glossary

**Goal:** Give Copilot one meaning for each word, so the spec does not mix them
up.

Words like `book`, `author` or `review` can mean different things to you, to
the API and to the agent. A glossary fixes that. Copilot adds this file on its
own when it works on the spec files.

Create `.github/instructions/bookstore-glossary.instructions.md`:

```markdown
---
applyTo: "{specs,openspec}/**"
---
# BookStore glossary
```

Define `book`, `author`, `visitor`, `review` and `rating`, one line each.
Check each one against `http://localhost:8080/api/books/1`. If you cannot
confirm a meaning, write it as a question.

## 2. Spec

**Goal:** Describe what the visitor needs and why, without saying how to build
it.

You can check a good spec by looking at the running app: "the visitor sees the
title of each book". A line like "use a fetch call in a function" is a how. It
belongs in the plan, where you can review it on its own.

Spec Kit:

```prompt
/speckit-specify Build a BookStore web app where a visitor can browse books, open a book, and see its author. Cover empty results and failures. Describe what the visitor needs and why. Do not write application code.
```

OpenSpec:

```prompt
/opsx-propose Build a BookStore web app where a visitor can browse books, open a book, and see its author. Cover empty results and failures. Use vanilla HTML, CSS and JavaScript with the existing Vite proxy. Follow .specify/memory/constitution.md. List every API path, response shape and error response you assume. Do not write application code.
```

1. In the response, open **References**. Is `bookstore-glossary.instructions.md`
   there? If not, add it with **Add Context** > **Instructions**.
2. Open the spec: `spec.md` in `specs/` (Spec Kit) or the files in
   `openspec/changes/<change>/specs/` (OpenSpec).
3. Mark every line that says how the code works. Remove those lines.
4. Spec Kit only: run `/speckit-clarify` and answer the questions.

## 3. Plan

**Goal:** Catch wrong assumptions about the API before they turn into code.

The plan says how to build the feature. It will also assume things about the
API: paths, response shapes, errors. The agent can assume wrong. The running
API is the evidence.

Spec Kit:

```prompt
/speckit-plan Use vanilla HTML, CSS, and JavaScript with the existing Vite proxy. Check the BookStore constitution. List every assumed API path, response shape, and error response. Do not implement the application.
```

OpenSpec: the plan is `design.md` in the change folder. It already exists.

Then, for both:

1. Open the plan and list the API paths, response shapes and error responses
   it assumes.
2. Open `http://localhost:8080/api/books/1` in the browser. Open a book ID
   that does not exist.
3. Ask Copilot to fix every claim that does not match (OpenSpec:
   `/opsx-update`). Mark what you cannot check as unconfirmed.

## 4. Task list

**Goal:** Check the work breakdown before anything is built.

Tasks that can run in parallel can go to separate agents, like in session 5.
Two tasks that change the same file will conflict, so check that now.

Spec Kit:

```prompt
/speckit-tasks
```

OpenSpec: the list is `tasks.md` in the change folder. It already exists.

Then, for both:

1. Open `tasks.md`. Spec Kit marks tasks that can run at the same time with
   `[P]`. OpenSpec does not, so look for them yourself.
2. Two parallel tasks must not change the same file. Remove the `[P]` mark,
   or the idea, if they do.
3. Run the check: `/speckit-analyze` (Spec Kit) or `openspec validate <change>`
   in the terminal (OpenSpec).

## Keep these files

Session 8 builds the book browser from your task list, so keep your Session 6
folder. You will copy `specs/` (or `openspec/`) and the glossary from it. Do not copy
`.specify/`.
