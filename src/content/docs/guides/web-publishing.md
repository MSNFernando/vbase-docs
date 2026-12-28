---
title: Web publishing and your own domain
description: Put an app on a VM online over HTTPS, or send one path of a website to a VM.
---

**Web publishing** puts a web app or API running on a VM on the internet, over HTTPS, at your domain. The VM needs no public address: visitors reach vBase's shared **web edge**, which passes requests to your VM. Certificates are issued and renewed for you.

Which do you need?

| You have | Use |
|---|---|
| Code running on a server | Web publishing (this page) |
| Only files (HTML, CSS, JavaScript) | [A static website](/use/static-websites/), with no VM |
| Both, on one address | A static website with a [path to a VM](#send-a-path-on-a-website-to-a-vm) |
| Something that isn't HTTP | [A port forward](/use/public-access/) |

## Publish an app

Before you start, your app must be listening on the VM's network address (not only `localhost`), and the VM must be in a VPC subnet.

1. **Networking › Web publishing › Publish a web app** (Operator or higher).
2. Add an **A record** at your DNS provider, from your domain to the public address shown in the form. Don't proxy the record.
3. Fill in:
   - **Domain:** such as `app.example.nz`.
   - **Path** (optional): leave empty for everything, or a path like `/api`.
   - **VM** and **Port:** where your app listens.
   - **Health check path** (optional): such as `/healthz`.
4. Select **Publish**.

vBase opens that port on the VM to the web edge only, so you don't add a firewall rule.

Your app sees the visitor's address in the `X-Forwarded-For` header.

## Read the status

| HTTPS | Meaning |
|---|---|
| **Waiting for DNS** | The record doesn't point here yet. The page shows what it points at now |
| **Getting certificate** | A minute or two |
| **Issued** | Live |

**Not responding** under health means the edge can't get an answer from your app. See [Errors and common problems](/errors/#my-published-app-isnt-answering).

You can change the VM, port or health check later without a new certificate. To change the domain or path, publish a new one and remove the old one. **Stop publishing** takes it offline.

## Send a path on a website to a VM

A [static website](/use/static-websites/) can hand one path, such as `/api`, to an app on a VM. The site and its API then share one address, with no CORS to set up.

1. Open the bucket's **Website** tab.
2. Under **Paths to a VM**, select **Add a path**.
3. Choose the address, enter the path (`/api`), the VM and the port, and select **Add path**.

The path and everything under it go to the VM unchanged: your app receives `/api/...`, not `/...`. Everything else comes from the bucket. The longest matching path wins.
