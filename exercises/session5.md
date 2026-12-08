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

```Task A prompt
Make GET /api/books/{id} return HTTP 400 for a non-numeric ID. Add a test and run it. Do not commit.
```

Start Copilot CLI again in a fresh session, send task B, then run `/usage`.

```Task B prompt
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

## 3. Worktrees and pull requests in the GitHub Copilot app

Use a repo you can push to, like your own fork. Make a branch to merge into
and push it:

```bash
git switch -c session5-dev
git push -u origin session5-dev
```

Open the BookStore folder in the Copilot app. Start two sessions, each in a
new worktree. Both start from `session5-dev`.

Session A:

```prompt
In the file where the routes are registered, add GET /api/health that returns {"status":"ok"}. Put it directly after the /api/authors/{id} route. Only edit that file.
```

Session B:

```prompt
In the file where the routes are registered, add GET /api/version that returns {"version":"1.0"}. Put it directly after the /api/authors/{id} route. Only edit that file.
```

When both are done, select **Create PR** in session A and in session B. Both
PRs must target `session5-dev`, not `main`.

Merge the PR from session A. The PR from session B now has a conflict. Ask
Copilot in session B:

```prompt
Resolve the merge conflict with session5-dev and keep both routes.
```

Merge the PR from session B.

Clean up:

```bash
git worktree list
git worktree remove <folder-a>
git worktree remove <folder-b>
git switch main
git branch -D session5-dev <branch-a> <branch-b>
git push origin --delete session5-dev <branch-a> <branch-b>
```

## 4. Review gate

Run it from your BookStore folder. Copilot returns one JSON object per file,
with pass or fail.

```bash
copilot -p "Review each handler file in this project against rule 1 in ../programmatic/team-rules.md. Reply with only a JSON array, one object per file, with the keys file, result (pass or fail) and reason." -s --no-ask-user --add-dir=.. --deny-tool=write
```
