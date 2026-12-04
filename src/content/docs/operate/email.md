---
title: Set up email
description: How vBase sends email (invitations, alerts, two-factor notices), and test mode for labs and homelabs.
sidebar:
  order: 6
---

vBase sends email for invitations, alerts (a host offline, storage trouble, failed backups, a directory controller down) and two-factor notices. Set it up in **Platform settings › Email** (platform admins). vBase 2026.1.2 or later.

There are two ways:

- **An SMTP server**, such as SMTP2GO, Amazon SES, or your organisation's own mail server. Email is delivered.
- **Test mode**: vBase keeps each email in its **Outbox** instead of sending it. Nothing is delivered. For labs and homelabs without a mail account.

## Send through an SMTP server

Under **Sending email**, choose **SMTP server** and fill in:

| Field | What to put |
|-------|-------------|
| Mail server | e.g. `mail.smtp2go.com` |
| Port and Security | `587` with STARTTLS (most providers), or `465` with TLS |
| Sign-in name and Password | the account vBase signs in as. The password is kept encrypted and never shown again |
| From address | the address email comes from, e.g. `cloud@example.com` |
| From name | optional. Empty: your brand's name (Platform settings › Branding) |

Save, then **Send a test email** on the right. It shows what the server answered, e.g. `250 … Ok`, or why it failed.

vBase only sends over an encrypted connection to a server whose certificate it can check. There's no "no encryption" setting.

### A server with your own certificate authority

If your mail server's certificate was issued by your organisation's own certificate authority (an internal Exchange server or relay, say), open **Internal mail server with its own certificate authority** and paste that CA's certificate (PEM, from `-----BEGIN CERTIFICATE-----` to `-----END CERTIFICATE-----`). Paste the CA's certificate, not the server's.

vBase then trusts that CA for this mail server only, and still checks the server's name.

## Test mode: keep email in vBase

Choose **Test mode** and **Turn on test mode**. From then on:

- every email vBase would send is kept in the **Outbox** at the bottom of the Email page, one per recipient, and nothing is sent;
- open one to read it whole. Links work, so you can follow an invitation from there;
- the Email page shows a banner, and the dashboard's status bar says **email in test mode**, so it isn't forgotten.

:::caution[Test mode delivers nothing]
Use it in labs and homelabs. Switch to an SMTP server before anyone relies on email: otherwise people wait for invitations and alerts that never arrive.
:::

Kept emails can hold working links (an invitation lets someone join). So the Outbox is for platform admins only, keeps emails for 7 days (500 at most), and every email opened is recorded in the activity log. **Empty the Outbox** clears it.

To send for real again, choose **SMTP server**, check the settings (they stay saved while test mode is on) and **Save**.

## Which emails go out

**Who gets which emails** lists each kind of email and who receives it. Turn off the ones you don't want: alerts, for example, still show in vStrata.
