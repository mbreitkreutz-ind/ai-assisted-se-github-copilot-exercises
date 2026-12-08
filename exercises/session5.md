# Exercise 5: Parallel Work and a Review Gate

**Session**: 5 — Advanced Agentic Workflows\
**Duration**: 30 minutes

Run the exercise in your BookStore folder (`bookstore-ts`, `bookstore-go`,
`bookstore-py` or `bookstore-kt`).

## 1. Two isolated tasks

**Goal:** See what two small tasks cost when each runs in its own Copilot CLI session. This is your baseline.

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

**Goal:** Run the same two tasks with subagents and compare the cost with step 1.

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

**Goal:** Run two agents at the same time without them touching each other's files, then see what happens when both changes land on the same lines.

Use a repo you can push to, like your own fork. Make a branch to merge into
and push it:

```bash
git switch -c session5-dev
git push -u origin session5-dev
```

Open the BookStore folder in the Copilot app.

**Session A.** Select **New session** next to the BookStore folder.

![New session button next to the BookStore folder](images/session5-1-new-session.png)

Turn on **New worktree** and pick `session5-dev` as the branch.

![Worktree set to New worktree, with the branch list open](images/session5-2-worktree-branch.png)

Send:

```prompt
In the file where the routes are registered, add GET /api/health that returns {"status":"ok"}. Put it directly after the /api/authors/{id} route. Only edit that file.
```

**Session B.** Start another new session, with a new worktree from
`session5-dev`. Send:

```prompt
In the file where the routes are registered, add GET /api/version that returns {"version":"1.0"}. Put it directly after the /api/authors/{id} route. Only edit that file.
```

When a session is done, select **Create PR** at the top right. Both PRs must
target `session5-dev`, not `main`.

![Create PR button in the top right corner](images/session5-3-create-pr.png)

Select **View PR** and open the **Files** tab. Check that only the routes file
changed.

![The open pull request, with its files and description](images/session5-4-view-pr.png)

Merge the PR from session A. The PR from session B now has a conflict.
Select **Update branch** in session B. Copilot merges `session5-dev` into the
branch and resolves the conflict. Check that both routes are still there.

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

**Goal:** Have Copilot CLI review code with nobody watching, and get a result a script could read: pass or fail per file.

Run it from your BookStore folder. Copilot returns one JSON object per file,
with pass or fail.

```bash
copilot -p "Review each handler file in this project against rule 1 in ../programmatic/team-rules.md. Reply with only a JSON array, one object per file, with the keys file, result (pass or fail) and reason." -s --no-ask-user --add-dir=.. --deny-tool=write
```
