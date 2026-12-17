---
title: File sharing (Beta)
description: Shared folders for your team with documents edited together in the browser, run for you by vBase.
sidebar:
  order: 9
---

:::caution[Beta]
File sharing works and is in use, but it's still being improved. Keep your own copy of anything you can't lose while it's in beta.
:::

**Storage › File sharing** runs **Filebase** for you: shared folders in the browser and on your team's computers, with office documents edited together in the browser. vBase runs it the way it runs a managed database: there's no VM for you to look after, and its VM and disk don't appear in your lists.

Your files are kept in one of your buckets. Filebase's own records (people, shares and folders) are on its own disk.

## Create one

Admins: **File sharing › Create**.

1. A **name**, and the **subnet** it goes in.
2. A **size**: small, medium or large.
3. Its **address**: a free one that vBase gives you, or a domain of your own (vBase shows the DNS records to add).
4. **Sign-in**: Filebase's own accounts, or a vBase directory in the same VPC, so people sign in with their domain account. This is chosen when you create it and can't change later.

The admin password is shown **once**, when you create it: save it before closing the dialog. It's ready in 10 to 15 minutes.

## Backups and updates

- **Every night**, in the backup hour you choose, Filebase's records are backed up, encrypted, into its bucket and kept 30 days. Filebase pauses for about a minute.
- The bucket keeps deleted and replaced files for 30 days too.
- **Back up now**, and **Restore** to a backup: vBase first takes a backup of now, then puts Filebase back as it was. Files deleted since come back. It's down for a few minutes.
- **Updates** run weekly in a window you choose (Sunday 03:00 by default), after a backup. A new Filebase version moves it to a fresh VM with the same address; if the new one doesn't answer, the old one comes back.

## Delete it

Deleting keeps the files in their bucket unless you choose to delete them too. A new instance can start again from a deleted one's backups.
