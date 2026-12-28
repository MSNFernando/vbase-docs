---
title: API overview and conventions
description: Sign in with a token, call the vBase API, follow long-running jobs and handle errors.
---

Most of what you do in the console you can also do through the API, at:

```
https://<your console>/api/v1/
```

Requests and answers are JSON, field names are camelCase, and IDs are UUIDs. Some actions need a person signed in to the console and refuse a token.

## Sign in with a token

Make one under **Settings › API tokens** (see [API tokens](/use/api-tokens/)) and send it on every request:

```sh
export VBASE_URL="https://<your console>"
read -rs VBASE_TOKEN        # paste the token, press Enter
curl -sS -H "Authorization: Bearer $VBASE_TOKEN" "$VBASE_URL/api/v1/me"
```

The answer shows your tenancy and its `id`. Almost every other path starts with `/api/v1/tenants/{tenantId}/`.

A token works in one tenancy only. It can't do more than its role, or more than your own current role. It can't manage people or tokens, or grant secrets to VMs. It lasts up to a year and can be revoked at any time.

Keep certificate checking on. Never put a token in a URL, in code you commit, or in a browser app.

## Roles

`GET` requests need the Viewer role and changes need Operator, unless the action needs more: deleting VMs, volumes, snapshots, networks, firewalls, buckets and databases, restoring, and managing databases need Admin. See [People and roles](/guides/people/#roles). Too low a role answers `403`.

## Long-running work

Work that takes a while, such as launching a VM, answers `202 Accepted` with a `jobId`. **It has started, not finished.** Ask about it:

```
GET /api/v1/tenants/{tenantId}/jobs/{jobId}
```

```json
{ "id": "…", "type": "…", "status": "RUNNING", "progress": 40, "error": null }
```

`status` goes `QUEUED`, `RUNNING`, then `SUCCEEDED` or `FAILED` (`error` says why). You can also read the resource until its `state` settles, such as a VM `RUNNING` or a database `AVAILABLE`.

Poll every 5 to 10 seconds and give up after a sensible time (about 10 minutes for VMs and databases).

## Errors

```json
{ "error": "message" }
```

| Status | Meaning | What to do |
|---|---|---|
| `400` | Something in the request is wrong | The message names the field and the rule |
| `401` | Not signed in, or the token expired or was revoked | Use a new token |
| `403` | Your role is too low, or the tenancy is suspended | Read the message |
| `404` | It doesn't exist, or isn't in your tenancy | Check the IDs |
| `409` | A clash: name in use, resource busy, or quota reached | Wait, or change the request |
| `5xx` | A problem on the platform | Retry once later, then contact your provider |

Don't repeat a `400`, `403`, `404` or `409` unchanged.

## Full list of actions

Your console serves `/llms.txt`: every action, its fields, states and limits, written for AI assistants and readable by people too. There's no separate API reference.

## Next

[Examples for common jobs](/api/examples/) and [tools](/api/tools/).
