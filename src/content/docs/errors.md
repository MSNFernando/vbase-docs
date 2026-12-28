---
title: Errors and common problems
description: What to check when something in your tenancy doesn't work.
---

Start with the message: vBase's errors say what to change. The [activity log](/guides/activity/) shows what failed and why. API status codes are listed in [API conventions](/api/overview/#errors).

## Messages you might see

| Message | What it means |
|---|---|
| **Quota reached** | Your tenancy is at its limit of VMs, vCPUs, memory, storage or public addresses. Remove something, or ask your provider for more |
| **This needs the … role or higher** | Ask an admin to do it, or to change your [role](/guides/people/) |
| **… is suspended** (banner) | You can look but not change anything. The reason is shown; contact your provider. VMs keep running |
| **Too many wrong passwords** | Wait the time shown (up to 15 minutes) |
| **Protected: holds secrets** | The VM has [secrets](/use/secrets/#while-a-vm-holds-secrets). Some actions need a signed-in admin |

## I can't sign in

- Check the console's address and your email.
- Wait 15 minutes if the account is locked.
- A code that's refused: check your phone's clock is automatic, or use a recovery code.
- Forgotten password, or lost phone and codes: contact your provider.

## I can't connect to my VM

1. Is it running? Open its console to watch it start.
2. From your computer, a private address doesn't work. You need a [port forward or floating IP](/use/public-access/), or [Tailscale](/guides/tailscale/).
3. Run **Firewalls › Test a connection**. It shows the rule that blocked, or says it's allowed.
4. On a port forward, check the allow list still has your address. Home connections change.
5. SSH says `Permission denied (publickey)`: use the right login name (`ubuntu`, `debian`…) and key file, and check the key on the **Access** tab.

"Allowed" in the test means vBase lets traffic through, not that something is listening.

## My published app isn't answering

- **Waiting for DNS:** the A record doesn't point at the address shown, or is proxied by your DNS provider. DNS changes can take a while.
- **Not responding:** on the VM, run `ss -ltnp`. The app must listen on `0.0.0.0` or the VM's address, not only `127.0.0.1`, on the port you published.
- A firewall inside the VM (such as `ufw`) may block it.
- Check the VM is running.

## My VM can't reach the internet

- Is it in a **private** subnet? Those have no internet access. Use a public subnet.
- Check its [firewalls'](/use/firewalls/) outbound rules.

## A new volume doesn't show up

It's blank: format and mount it first ([how](/guides/volumes/#use-it-inside-the-vm)). After growing a volume, grow the filesystem too.

## An S3 tool fails

- Use the endpoint from the console and **path-style** addressing.
- `AccessDenied`: the key doesn't have that bucket, or not that kind of access.
- Uploads refused: the bucket or tenancy is at its size limit.
- Certificate errors: ask your provider for the CA file.

## My app can't connect to its database

- Databases accept connections only from inside their own VPC.
- Use TLS (`sslmode=require`).
- A user can only connect to databases it has been given. See [Databases](/use/databases/).
- Lost the password? An admin can reset it. The old one stops working at once.

## Something is stuck or failed

Open **Recent tasks** at the bottom of the console and read the error. A resource that's busy refuses other changes until the job ends. If it stays failed, give your provider the name of the resource and the time.
