# Exercise 5: Parallel Work and a Review Gate

**Session**: 5 — Advanced Agentic Workflows\
**Duration**: 30 minutes

Run the exercise in your BookStore folder (`bookstore-ts`, `bookstore-go`,
`bookstore-py` or `bookstore-kt`).

## 1. Two isolated tasks

Start Copilot CLI, send task A, then run `/usage`. Exit with `/exit`.

```bash
copilot
```

```prompt 1
Make GET /api/books/{id} return HTTP 400 for a non-numeric ID. Add a test and run it. Do not commit.
```

Start Copilot CLI again in a fresh session, send task B, then run `/usage`.

```prompt 2
Make GET /api/authors/{id} return HTTP 400 for a non-numeric ID. Add a test and run it. Do not commit.
```

Put the changes aside:

```bash
git stash -u
```

## 2. The same two tasks with `/fleet`

Start Copilot CLI and send:

```prompt
/fleet Use one subagent for GET /api/books/{id} and one for GET /api/authors/{id}. Each one makes the endpoint return HTTP 400 for a non-numeric ID, adds a test and runs it. Do not commit.
```

Run `/usage`. Compare it with step 1.

Put the changes aside again:

```bash
git stash -u
```

## 3. Worktrees in the GitHub Copilot app

Open the BookStore folder in the Copilot app. Start two sessions, each with
**New Worktree**.

Session A:

```prompt
In the file where the routes are registered, add GET /api/health that returns {"status":"ok"}. Put it directly after the /api/authors/{id} route. Only edit that file. Do not commit.
```

Session B:

```prompt
In the file where the routes are registered, add GET /api/version that returns {"version":"1.0"}. Put it directly after the /api/authors/{id} route. Only edit that file. Do not commit.
```

When both are done, select **Merge Changes** in session A, then in session B.
B hits a conflict. Ask Copilot in session B:

```prompt
Resolve the merge conflict and keep both routes.
```

## 4. Review gate

Run it from your BookStore folder. Copilot returns one JSON object per file,
with pass or fail.

```bash
copilot -p "Review each handler file in this project against rule 1 in ../programmatic/team-rules.md. Reply with only a JSON array, one object per file, with the keys file, result (pass or fail) and reason." -s --no-ask-user --add-dir=.. --deny-tool=write
```
