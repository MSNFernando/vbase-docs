---
title: Use vBase with an AI agent
description: Connect Claude Code or another AI agent to your tenancy, safely.
---

An AI agent such as Claude Code can look at, create and manage your servers, networks, storage and databases, within the role you give it.

You need:

- a vBase sign-in for your tenancy;
- Claude Code (or [another tool](#using-a-different-ai-tool));
- Python 3.8 or newer;
- a macOS or Linux terminal (on Windows, use WSL).

Replace `https://<your console>` below with your console's address.

## 1. Install the vBase skill

The skill teaches Claude how vBase works. Run this in your terminal:

```bash
export VBASE_URL="https://<your console>"
mkdir -p ~/.claude/skills/vbase/scripts
curl -fsS -o ~/.claude/skills/vbase/SKILL.md "$VBASE_URL/skills/vbase/SKILL.md"
curl -fsS -o ~/.claude/skills/vbase/scripts/vbase.py "$VBASE_URL/skills/vbase/scripts/vbase.py"
```

## 2. Create an API token

1. Sign in and open the tenancy you want the agent to work in.
2. Go to **Settings › API tokens** and select **Create token**.
3. Name it after what will use it, such as `claude-code`.
4. Choose the lowest role that does the job:

| Role | What the agent can do |
|---|---|
| Viewer | Look only, change nothing |
| Operator | Also create and change things: launch, start, stop, attach, snapshot, publish |
| Admin | Also delete VMs and data, restore, and manage databases |

5. Choose a short expiry, create the token and copy it. A token works only in that one tenancy.

Start with **Viewer** until you're comfortable with how the agent works.

## 3. Save the token

This keeps the token in a file only you can read. Run these two lines, paste the token and press Enter (nothing appears as you paste):

```bash
mkdir -p ~/.config/vbase && chmod 700 ~/.config/vbase
read -rs VBT
```

Then run:

```bash
(umask 077; printf '%s' "$VBT" > ~/.config/vbase/token); unset VBT
export VBASE_TOKEN_FILE=~/.config/vbase/token
```

**Never paste the token into the chat with the agent.**

## 4. Check that it works

```bash
python3 ~/.claude/skills/vbase/scripts/vbase.py me
```

You should see your name and your tenancy. Start Claude Code from the same terminal and try:

> Show me what's running in my vBase tenant.

For each new terminal, set the two values again, or add these lines to `~/.zshrc` or `~/.bashrc`:

```bash
export VBASE_URL="https://<your console>"
export VBASE_TOKEN_FILE=~/.config/vbase/token
```

## Using a different AI tool

Point it at your console's full guide for AI agents, which covers the actions, the limits and the safety rules: `https://<your console>/llms.txt`.

## Staying safe

- **Read before you approve.** The skill tells the agent to show its plan and ask before deleting, restoring or making anything public. Check what it's about to do, because deletes are permanent.
- **Use one token per agent.** The [activity log](/guides/activity/) then shows which agent did what, and you can stop one without affecting the others.
- **If a token leaks,** revoke it under **Settings › API tokens**. It stops working straight away.
- **Passwords and keys** that vBase shows only once are saved to a `vbase-secrets` folder where the agent is working. Move them somewhere safe, and keep that folder out of Git.

## If something goes wrong

| What you see | What to do |
|---|---|
| "The API token was refused" | The token has expired, been revoked or been copied wrongly. Create a new one |
| "Set VBASE_URL to the vBase console address" | Run the `export VBASE_URL` line again in this terminal |
| Claude doesn't use the skill | Restart Claude Code, then ask it to "use the vbase skill" |
| The agent isn't allowed to do something | The token's role is too low. Create one with a higher role if you're happy for the agent to do that |
