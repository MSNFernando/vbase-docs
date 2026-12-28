---
title: Website forms
description: Receive messages from a form on your website with no server to run.
---

**Storage › Forms** receives the messages from a form on your website. You paste some HTML into your page, and messages arrive in an inbox in the console, by email, or at another system of yours. The website can be a [vBase website](/use/static-websites/) or hosted anywhere else.

If the page says forms can't take messages yet, ask your provider to turn them on.

## Make a form

**Storage › Forms › New form** (Admin or higher):

1. Give it a **Name**.
2. **Websites allowed:** the sites it's on, such as `https://example.nz, https://www.example.nz` (no page names).
3. **After sending, go to** (optional): a thank-you page on one of those sites. Empty shows a plain "Thank you" page.
4. **Where submissions go:**
   - email to people in your tenancy;
   - keep in the inbox for 7, 30, 90, 180 or 365 days;
   - a signed webhook to another system.
5. Check the **Fields**. Up to 20.
6. Select **Create form**, then copy the HTML under **Put this in your website**.
7. Select **Send a test**.

Style the form however you like. Keep the field names, the `action`, the hidden `_website` field and the `guard.js` line.

## If your site has a Content-Security-Policy

Allow the forms address (it's in the HTML you copied) in `script-src` and `form-action`, and keep `'self'` in `form-action`. A `Referrer-Policy: no-referrer` header makes every message be refused; use `strict-origin-when-cross-origin`.

## Read messages

The form's **Inbox** tab needs Operator or higher: messages are your visitors' personal information. You can **Reply by email**, **Mark as spam** (or **Not spam**), **Delete now** and **Export CSV**. Messages are deleted for good when their time is up, and spam after 30 days at most.

A tenancy holds up to 10,000 messages. When full, new ones are refused.

## Spam and limits

A hidden trap field and a small check in the visitor's browser stop most spam without tracking anyone. One address can send 5 messages a minute and 30 a day, and a form takes up to 1,000 a day.

Listing your websites stops other websites using your form. It can't stop a program written to imitate one, so look in **Spam** now and then.

## Webhooks

vBase sends an HTTPS `POST` with JSON to your address (port 443 or 8443, a public name, no redirects). The signing secret is shown once. Each request has:

```
X-vBase-Delivery: <id, the same on every retry>
X-vBase-Signature: t=<unix seconds>,v1=<hex HMAC-SHA256 of "<t>.<body>">
```

Check the signature before trusting a request:

```js
const [, t, v1] = header.match(/^t=(\d+),v1=([0-9a-f]{64})$/)
const want = crypto.createHmac('sha256', secret).update(`${t}.`).update(rawBody).digest()
const ok = crypto.timingSafeEqual(want, Buffer.from(v1, 'hex')) && Math.abs(Date.now() / 1000 - t) < 300
```

Use the whole secret, including `whsec_`. Answer with a 2xx within 10 seconds; anything else is retried for about a day. Treat what visitors typed as untrusted.
