---
title: A test mail server for your apps
description: Catch the email your apps send (sign-ups, password resets) in a web inbox instead of delivering it, with the ready-made Mailpit VM.
sidebar:
  order: 5
---

When you're building or testing an app, you want to see the emails it sends (sign-up confirmations, password resets, receipts) without them reaching real people. The **vBase test mail** VM runs [Mailpit](https://mailpit.axllent.org/): your apps send to it like any mail server, and every email lands in a web inbox instead of being delivered.

Launch it in the same VPC as your apps. They reach it directly, so it needs no public address.

:::note[vBase's own email]
This is for your apps. For the email vBase itself sends (invitations, alerts), a platform admin can turn on [test mode](/operate/email/#test-mode-keep-email-in-vbase) instead.
:::

## What the VM does

It's Debian 13 with Mailpit v1.33.1. At its first boot it makes, just for itself:

- **A certificate authority (CA)** that can only sign for private addresses and the VM's own name. Its key never leaves the VM.
- **A certificate** for the VM's address. If the address changes, a new one is made from the same CA at the next start.
- **Two random passwords**: one for your apps to send with (user `apps`) and one for the inbox (user `admin`).

Mailpit then takes email on **port 587**, with encryption (STARTTLS) and the password required, and serves the inbox on **https://*address*:8025**.

## 1. Import the image

In vStrata, **Images › Import image › From a URL**:

| Field | Value |
|-------|-------|
| URL | `https://github.com/MSNFernando/vbase-releases/releases/download/mailpit-20261204-0910/vbase-mailpit-20261204-0910.qcow2` |
| Name | `vBase test mail (Mailpit)` |
| Type | Disk image (qcow2 / raw) |
| Operating system | Debian, version `13` |
| Minimum disk (GiB) | `4` |
| SHA-256 checksum | `2de069d6512b84da20c13f2573547f67e5ebe372d8008e014e9cac316d3057d1` |

It's about 273 MB. Wait until it shows **Ready**.

## 2. Launch it next to your apps

**Virtual Machines › Launch VM**, choose the image, and:

- **Size:** the smallest is plenty.
- **Network:** a subnet in the same VPC as your apps. A public subnet is fine: "public" means it can reach the internet for updates; nothing on the internet can reach it.
- **SSH key:** one of yours, so you can read its settings.
- **Firewall:** the VPC's default firewall already lets VMs that share it reach each other. If your apps use the default firewall too, there's nothing to open. If they use their own firewalls, allow inbound **TCP 587** from them, and **TCP 8025** from where you'll open the inbox.

## 3. Get its settings

Sign in over SSH as `debian`, or open its console in vStrata (the sign-in screen shows its address), and run:

```sh
sudo mailpit-info
```

It prints the SMTP settings for your apps, the inbox's password, and the CA certificate.

## 4. Point your apps at it

Use these SMTP settings in your app:

| Setting | Value |
|---------|-------|
| Host | the VM's address |
| Port | `587` |
| Encryption | STARTTLS |
| Username | `apps` |
| Password | from `mailpit-info` |
| From | any address, e.g. `noreply@app.test` |

Your app checks the server's certificate, so give it the CA from `mailpit-info`. Save the CA as a file, e.g. `mailpit-ca.crt`, then:

- **Most apps and languages** let you add a CA file to their mail or TLS settings. For example, Python's `smtplib` takes an `ssl.create_default_context(cafile="mailpit-ca.crt")`, and Node's nodemailer takes `tls: { ca: [fs.readFileSync("mailpit-ca.crt")] }`.
- **On a Linux VM**, trusting it system-wide works for most apps: copy it to `/usr/local/share/ca-certificates/mailpit-ca.crt` and run `sudo update-ca-certificates`.

## 5. Open the inbox

The VM is inside your VPC, so reach it the same way you reach your other private VMs: through the VPC's Tailscale connection (**VPC › Tailscale**), or from a VM in the VPC. Go to **https://*address*:8025** and sign in as `admin` with the inbox password.

Your browser warns about the certificate because it's the VM's own CA. You can accept the warning for testing, or trust the CA on your computer: the steps are the same as for [the console's certificate](/operate/trust-the-certificate/).

## Good to know

- Passwords and the CA are in `/etc/mailpit` on the VM (root only). To start over with new ones: `sudo rm -r /etc/mailpit && sudo reboot`, then give your apps the new password and CA.
- The inbox keeps the latest 5,000 emails.
- The certificate lasts 825 days and the CA five years. To renew the certificate, remove `/etc/mailpit/server.crt` and reboot.
- **Keep it private.** Both ways in need a password (sending also needs encryption), but Mailpit doesn't lock anyone out after wrong passwords. Its inbox can also hold working sign-up and password-reset links from your apps. Don't open 587 or 8025 to the internet: reach the inbox through Tailscale instead.
- It's a test server: don't use it where real email must arrive.
