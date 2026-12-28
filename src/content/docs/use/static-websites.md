---
title: Static websites
description: Host a website straight from a bucket, over HTTPS at its own address and your domains, and update it with aws s3 sync.
sidebar:
  order: 6
---

A bucket can be a website. Upload your site's files (HTML, CSS, JavaScript, images), turn on **Website**, and vBase serves them over HTTPS: at the bucket's own address, `https://bucket.sites.example.co.nz`, and at your own domains. Certificates come from Let's Encrypt and renew by themselves.

It's for sites with no code on a server: company pages, documentation, landing pages, and apps built with React, Vue or Svelte (single-page apps). Anything that runs on a server stays on a VM, published with [Web publishing](/guides/web-publishing/). A website can also [send a path such as `/api` to a VM](/guides/web-publishing/#send-a-path-on-a-website-to-a-vm). Turning a website on needs the Operator role; turning it off needs Admin.

:::note[The bucket stays private]
Only website visitors can read the files, through vBase's web edge. The bucket isn't public on the S3 API: listing it or reading files with S3 tools still needs a key.
:::

## 1. Make a bucket and turn on its website

1. In vStrata, **Object Storage › Create bucket**. Use a name without dots, like `acme-www`: it becomes the site's address, `acme-www.sites.example.co.nz`.
2. Open the bucket, then its **Website** tab, and turn on **Host a website from this bucket**.

The site's address appears at once. Its certificate takes a minute or two the first time.

| Setting | What it does |
|---|---|
| **Index document** | What a folder serves: `/about/` gets `about/index.html`. Usually `index.html`. |
| **Not found page** | What a missing path gets, with the 404 status. Usually `404.html`. |
| **Single-page app** | Paths with no file get the index document, with 200, so your app's router handles them. |

## 2. Upload the site

On the **Object Storage** page, [create an access key](/guides/object-storage/#make-an-access-key) that can **read and write** this bucket only. Keep its secret safe: it's shown once.

Then sync your built site's folder (`dist`, `build` or `public`, depending on your tool) with the [AWS CLI](https://aws.amazon.com/cli/):

```bash
export AWS_ACCESS_KEY_ID=…  AWS_SECRET_ACCESS_KEY=…  AWS_DEFAULT_REGION=default
aws configure set default.s3.addressing_style path
aws s3 sync ./dist s3://acme-www --delete --endpoint-url https://s3.example.co.nz
```

The Website tab shows this command with your platform's addresses filled in. `--delete` removes files you've deleted from the folder, so the site matches it exactly. Changes are live within seconds.

:::tip[From CI]
The same command works in GitHub Actions or any CI: keep the key in the CI's secrets. vBase's own website, vbase.onecomet.co.nz, is hosted this way.
:::

## 3. Add your domain

On the Website tab, **Add domain** (for example `www.example.co.nz`), then add one record at your DNS provider:

- **A subdomain** (`www`, `docs`, `shop`): a CNAME to the site's address, like `www  CNAME  acme-www.sites.example.co.nz.`
- **The domain itself** (`example.co.nz`): an A record to the platform's public address, shown on the tab.

vBase checks the record every five minutes (or now, with **Check again**). Once it points here, the domain goes live and its certificate follows within a minute or two.

## Traffic

The Website tab shows the requests and the data sent to visitors over the last 30 days, counted at the edge.

## For platform admins

**Platform settings › General › Static websites** sets:

- **Sites domain**: where every site gets its address, like `sites.example.co.nz`. It needs a wildcard DNS record, `*.sites.example.co.nz`, pointing at the platform's public address.
- **Public S3 address**: like `s3.example.co.nz`, so tenants' tools and CI can upload from anywhere. It needs its own DNS record to the same address. RGW's admin API is never reachable through it.

Use DNS records that aren't proxied (in Cloudflare: **DNS only**), so the edge can get the certificates.

The same card lists every site with its tenant and traffic. **Suspend** takes a site down (for abuse, say): visitors get "This site is unavailable", and the tenant sees your reason on the Website tab. **Resume** brings it back.
