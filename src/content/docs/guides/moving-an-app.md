---
title: Move an app to vBase
description: A checklist for moving a web app and its data from another host.
---

Move in small steps, and keep the old system running until you've checked the new one.

## 1. Take stock

Write down what the app uses: servers and their sizes, database and version, stored files, environment variables and keys, scheduled jobs, domains, and how it sends email. Check [what isn't available yet](/not-available/), for example DNS hosting: your DNS stays with your current provider.

## 2. Choose where each part goes

| Today | On vBase |
|---|---|
| App or API server | A [VM](/guides/virtual-machines/), published with [web publishing](/guides/web-publishing/) |
| Static front end | A [static website](/use/static-websites/), with `/api` sent to a VM if you like |
| PostgreSQL | A [managed database](/use/databases/) in a private subnet |
| Another database | Run it on a VM, with its data on a [volume](/guides/volumes/) |
| S3 or file uploads | A [bucket](/guides/object-storage/) |
| `.env` files | [Secrets](/use/secrets/) |
| Contact form service | [Website forms](/guides/forms/) |

## 3. Build it

Make one VPC with a public subnet for app servers and a private one for the database. Add a [firewall](/use/firewalls/) for each tier.

## 4. Copy the data

Run these from a VM in the same VPC as the database, since nothing outside can connect to it. Use a VM in a public subnet, so it can reach your old system.

```sh
# PostgreSQL: dump the old database, load it into the new one
pg_dump -Fc -h <old host> -U <user> <database> > app.dump
pg_restore --no-owner -h <new address> -U dbadmin -d <database> app.dump

# Files: from your old S3 storage to a folder, then into the new bucket
aws s3 sync s3://<old bucket> ./files
aws s3 sync ./files s3://<new bucket> --endpoint-url https://<S3 endpoint>
```

Check that your app's PostgreSQL version and extensions work with the new database before you rely on it.

## 5. Test on a spare name

Publish the app at something like `new.example.nz` and try it properly.

For email your app sends, use the [test mail server](/use/test-mail-server/) while testing. vBase doesn't have an email service for your apps: keep using your email provider for real mail.

## 6. Switch over

1. Lower the DNS record's TTL a day before.
2. Stop writes on the old system.
3. Copy the database and new files again.
4. Publish your real domain on vBase and point DNS at it. Expect a short gap while the certificate is issued.
5. Check it, then keep the old system for a while before deleting it.

Then turn on [daily snapshots](/guides/backups/#daily-snapshots) and check **Data › Backups** for anything unprotected.
