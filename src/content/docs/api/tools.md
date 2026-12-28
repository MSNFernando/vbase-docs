---
title: API tools
description: The llms.txt guide, the Python command-line client and the Claude skill your console serves.
---

Your console serves these. None of them needs installing on the platform.

| What | Where | For |
|---|---|---|
| `/llms.txt` | `https://<your console>/llms.txt` | The full guide to the API: actions, fields, limits and safety rules |
| `vbase.py` | `https://<your console>/skills/vbase/scripts/vbase.py` | A small command-line client (Python 3.8+) |
| Claude skill | `https://<your console>/skills/vbase/SKILL.md` | Teaches Claude to work in your tenancy. [Set it up](/guides/ai-agents/) |

## The command-line client

It finds your tenancy, waits for jobs, and saves one-time secrets (such as database passwords) to a file instead of printing them. With a token it needs only Python.

```sh
curl -fsS -O "https://<your console>/skills/vbase/scripts/vbase.py"
export VBASE_URL="https://<your console>"
export VBASE_TOKEN_FILE=~/.config/vbase/token

python3 vbase.py me
python3 vbase.py GET '/tenants/{t}/vms'          # {t} is filled in for you
python3 vbase.py POST '/tenants/{t}/volumes' '{"name": "app-data", "sizeGib": 50}'
python3 vbase.py wait JOB_ID
```

If you belong to more than one tenancy, set `VBASE_TENANT` to its short name or ID. See [how to save a token safely](/guides/ai-agents/#3-save-the-token).

## S3 tools

Object storage uses its own [access keys](/guides/object-storage/#make-an-access-key), not API tokens.
