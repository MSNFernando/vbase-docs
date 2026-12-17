---
title: Secrets
description: Keep API keys and passwords in vBase, and deliver them into a VM's memory instead of copying .env files around.
sidebar:
  order: 7
---

The **Secrets Manager** keeps API keys, passwords and certificates in vBase instead of in `.env` files copied onto VMs. You enter a secret once in vStrata. A VM you grant it to fetches it when its service starts, into files that exist only in the VM's memory.

Where: **Security › Secrets** (all secrets) and a VM's **Secrets** tab (what that VM can fetch).

:::note[Nobody can read a value back]
Each tenant's secrets are encrypted with the tenant's own key. No page or API returns a stored value, to anyone: not you, not your admins, not the people who run vBase. A value vBase generates is shown once, when it's made.
:::

## Who can do what

| | Viewer | Operator | Admin |
|---|---|---|---|
| See secrets, versions, grants and fingerprints | yes | yes | yes |
| See the audit log and check it | | yes | yes |
| Create a secret, edit its description, tags and rotation, import a pasted `.env` | | yes | yes |
| A new value or roll back, while no VM is granted the secret | | yes | yes |
| A new value or roll back while a VM is granted it, **Apply now** | | | yes |
| Grant or revoke a VM, import from a file on a VM | | | yes |
| Delete, restore, export the audit log | | | yes |

Granting, revoking, **Apply now** and importing from a VM need an admin who is **signed in**: an API token is refused, because these run commands as root on your VMs.

## Create a secret

Names are paths, such as `shop/stripe/secret-key`. Choose one of:

- **Enter a value** (up to 64 KiB). It is never shown again.
- **Generate** one (8 to 1024 characters). It's shown once, in a dialog you close yourself: copy it first.
- **Later**: reserves the name as a placeholder for someone else to fill in. A VM can't fetch a placeholder.

The **env name** (what the VM sees, such as `STRIPE_SECRET_KEY`) defaults to the last part of the name in capitals.

### Import a `.env` file

- **Paste it** on the Secrets page. The preview lists what would be created or changed; existing secrets change only if you tick overwrite.
- **Import from a file on a VM** (the VM's **Secrets** tab): give the file's path. vBase reads it through the VM's guest agent, so the values go from the VM to vBase and never through your browser or clipboard. Preview first (names only), then **Import**. Only a regular file of up to 256 KiB, by its real path (no symbolic links).
- Then **Shred the file**: it's overwritten with zeros and removed. Shredding doesn't reach other copies (backup files, shell history, snapshots of the VM), so rotate the values at the service that issued them if they might have been copied.

## Give a VM its secrets

1. On the VM's **Secrets** tab, or a secret's **Grants** tab, grant the secret to the VM. The tenant's admins get an email for every grant change.
2. Choose **Install helper** to put the `vbase-secrets` helper on the VM (Linux; a Windows helper isn't built yet).
3. Tell the helper which secrets your app needs, in a **bundle**: `/etc/vbase-secrets/<bundle>.conf` holds names, never values.

```ini
[bundle]
prefix   = shop/                         # or: names = shop/db-password, shop/api-key
env      = /run/vbase-secrets/shop.env   # KEY=value lines
format   = systemd                       # or compose
restart  = systemctl restart shop        # run when a new value is applied with restart
```

4. Have your service render the bundle when it starts:

```ini
[Service]
ExecStartPre=+/usr/local/sbin/vbase-secrets render shop
EnvironmentFile=-/run/vbase-secrets/shop.env
```

The helper asks over a private channel between the VM and its host, so there's no token or password on the VM, and no network address that a web flaw could reach. It writes under `/run/vbase-secrets`, which is in memory only: never swapped, never in snapshots, gone at shutdown. If it can't get a secret, it fails and your service doesn't start with stale or empty values.

For Docker Compose, use `format = compose`, point `env_file:` at the bundle's file, and enable `vbase-secrets-render@<bundle>` so Docker waits for the secrets at boot.

### While a VM holds secrets

A VM with a grant is **protected**: adding SSH keys, opening its console, installing software, attaching volumes, and taking, restoring or copying snapshots by hand need a signed-in admin. Someone with a console or a copy of the disk could read its secrets. Scheduled snapshots keep running.

## Change a value

Each new value is a new **version**. Pages show each version's **fingerprint** (8 characters), so you can tell whether two places hold the same value without seeing it. **Roll back** makes the previous version current again; only the current and previous versions keep their values.

### Apply now

When you set a new value or roll back a secret that VMs use, tick **Apply now**. vBase refreshes each VM granted the secret, one at a time; with **Restart their services**, it also runs each bundle's `restart` command. The secret's **Grants** tab shows how each VM went:

- **Refreshed** or **Restarted**: done.
- **VM down**: it fetches the new value at its next start, and the page says when it has.
- **Failed**: the refresh couldn't run, or a bundle failed on the VM.
- **Not tried**: an earlier VM failed during a restart, so the rest were left alone. A value that breaks one service isn't pushed into the next. Fix it or roll back, then apply again.

Only one Apply now runs per secret; another waits for it and then applies the newest value. Without Apply now, each VM picks up the value the next time its service starts, or on the optional refresh timer (`systemctl enable --now vbase-secrets-refresh.timer`, every 15 minutes).

### Rotation reminders

Set **rotate every N days** (with a reminder period, 14 days by default) or an expiry date. vBase emails the tenant's admins when rotation is due and again when it's overdue.

## Audit and alerts

Every action is recorded, never a value: who did what and when, and which VM fetched which version. The audit page filters and exports, and **Verify** checks the chain of hashes that links the rows: if a row was changed or removed afterwards, verification fails.

The tenant's admins also get an email when:

- a VM asks five times or more in 10 minutes for secrets it isn't granted;
- a platform admin (someone outside your tenant) changes a grant;
- the audit log changed that day: a daily digest with where the log ends and whether it verifies. Keep these; if rows are later altered, the log no longer ends where the digest says.

## What it can't protect

- **Root on a VM can read every secret granted to it.** Grant a VM only what it needs.
- **Your app's memory.** Once a program holds a value, it can be swapped to disk inside the VM. Run granted VMs without swap, or with encrypted swap.
- **A leaked value.** Deleting it in vBase doesn't recall it: change it at the service that issued it.

Deleting a secret keeps it restorable for a recovery window (7 days by default, up to 30).

## For scripts and AI tools

The API is under `/api/v1/tenants/{tenantId}/secrets` and returns names and metadata only. See `llms.txt` on your vStrata address.
