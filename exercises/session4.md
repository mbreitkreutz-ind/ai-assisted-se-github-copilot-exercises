# Exercise 4: Skills, Hooks, and a Sandbox

**Session**: 4 — Harness Engineering\
**Duration**: 30 minutes, plus a 5-minute closing round\
**Project**: A fresh clone of the BookStore API.

## Goal

Try a skill, a hook, and a terminal sandbox. See what each one does.

## Start here

- In a fresh clone, open your BookStore folder in VS Code:
  `bookstore-ts`, `bookstore-go`, `bookstore-py`, or `bookstore-kt`.
- Set the agent harness to **Copilot**, not **Local**.
- Install Node.js if it is not already available. Check with `node --version`.
- Create `training-private.txt` in your BookStore folder. Put `training data`
  in it; do not use a real secret.

## 1. Try a skill

1. Create `.github/skills/changelog/SKILL.md` with the text below. Create
   the folders if needed.

   ```markdown
   ---
   name: changelog
   description: Use when asked to update CHANGELOG.md from recent Git commits.
   ---
   Read the recent Git history.
   Create or update CHANGELOG.md with a short entry for each relevant change.
   Do not commit or push.
   ```

2. Start a new Copilot chat and ask:

   ```prompt
   Update CHANGELOG.md from recent commits. Do not commit or push.
   ```

3. Open **Developer: Open Agent Debug Logs**. Check whether the `changelog`
   skill loaded, then review `CHANGELOG.md`.
4. Start another new chat and ask:

   ```prompt
   Explain what a changelog is. Do not edit files.
   ```

   Check in the debug log whether the `changelog` skill loaded for this
   request.

**Done when**: you have seen the skill load for its intended task and checked
whether it loads for the unrelated question.

## 2. Try a hook

1. Create `.github/hooks/` in your BookStore folder. Copy
   `deny-training-file.json` and `deny-training-file.cjs` from
   `../exercises/starters/` into it.
2. Type `/hooks` in Copilot Chat and confirm `deny-training-file` is listed.
3. In a new chat, ask Copilot to open `training-private.txt` with the `view`
   tool. The hook should deny the request.
4. Ask Copilot to open `README.md` with the `view` tool. That request should
   be allowed.

The hook checks direct `view` calls only. It does not protect the file from
other tools or terminal commands.

**Done when**: the hook blocks the training file and allows the README.

## 3. Try a terminal sandbox

1. In a new chat, ask Copilot to run this command in the terminal:

   ```bash
   node -e "require('fs').accessSync('training-private.txt'); console.log('READABLE')"
   ```

   Confirm it prints `READABLE`. It checks access without printing the
   file's contents.
2. In VS Code user settings, add the full path of `training-private.txt`
   to `deniedPaths` in
   `chat.agent.sandbox.fileSystem.userConfiguredPaths`. Keep existing
   entries. If the path is already listed, do not add it again.
3. Start a new Copilot chat, turn on **Sandboxing for terminal** in the
   session permissions picker, and run `/sandbox policy`. Confirm the
   sandbox is active and the training file path is denied.
4. Ask Copilot to run the same command again. Do not approve running it
   outside the sandbox. It should report an access error instead of
   `READABLE`.
5. If you added the path in step 2, remove just that path from the setting.

If sandboxing is unavailable or your organization does not allow it, skip
this section.

**Done when**: the command works before sandboxing and is denied inside the
sandbox, or sandboxing is unavailable.

## Closing round

Which layer would you use to guide or restrict an agent, and why?
