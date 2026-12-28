---
title: Object storage and S3 tools
description: Buckets, access keys, and using them with the AWS CLI and other S3 tools.
---

**Object storage** keeps files ("objects") in **buckets**. It suits uploads, media, backups and website files, and it works with S3 tools and libraries. Find it under **Storage › Object Storage**.

## Make a bucket

**Create bucket** (Operator or higher). The name is 3 to 63 lower-case letters, digits, hyphens and dots, and is shared by everyone on the cloud, so include your company name (`example-backups`). Leave out dots if the bucket will be a website.

A new bucket is **private**.

## Work with files in the console

Open the bucket. On **Objects** you can upload files or folders (or drop them on the page), make folders, download and delete. The list shows the first 200 entries in a folder; use an S3 tool for more.

## Make an access key

Tools and apps sign in with an access key, not your password.

1. On the Object Storage page, **Create access key**.
2. Name it after what will use it, and choose per bucket: **Read only**, **Write only** or **Read and write**.
3. Copy the **secret key** now. It's shown once.

Give each app its own key with the least access it needs. **Write only** suits backups: the key can upload but can't read or delete. **Revoke** (Admin or higher) stops a key at once.

## Use the AWS CLI

The Object Storage page shows your **S3 endpoint** and **region**, and each bucket has a ready-made command under **Use it from a tool**. Addresses are **path-style**.

```sh
export AWS_ACCESS_KEY_ID=…  AWS_SECRET_ACCESS_KEY=…
export AWS_DEFAULT_REGION=<region from the console>
aws configure set default.s3.addressing_style path

aws s3 ls s3://example-backups --endpoint-url https://<S3 endpoint>
aws s3 cp ./report.pdf s3://example-backups/ --endpoint-url https://<S3 endpoint>
aws s3 sync ./photos s3://example-backups/photos --endpoint-url https://<S3 endpoint>
```

Other S3 tools and libraries need the same four things: endpoint, region, the two keys, and path-style addressing. If the console says the certificate is the cloud's own, ask your provider for its CA file and give it to your tool. Don't turn certificate checking off.

## Who can read it

On the **Access** tab:

- **Private:** only access keys you allow.
- **Public read:** anyone with a file's address can download it. They can't list the bucket. Never use it for backups or private files.

To serve a website, use [static websites](/use/static-websites/) instead. The bucket stays private.

## Versioning, limits and clean-up

On the **Settings** tab:

- **Versioning** keeps the old copy when a file is replaced or deleted, so mistakes can be undone. Old versions take space too.
- **Size limit** stops uploads past the size you set.
- **Lifecycle rules** delete objects, old versions or unfinished uploads after a number of days, for the whole bucket or a folder. They're applied once a day, and what they delete is gone for good.
- **Delete bucket** (Admin or higher) removes the bucket and everything in it.
