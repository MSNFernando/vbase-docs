---
title: Backups at home
description: What a home server backs up each night, what it doesn't, and how to restore.
---

:::note[Not in the download yet]
This is **Beta** and comes with a later release. vBase 2026.1.3, the current download, doesn't have it.
:::

:::caution[Your files aren't backed up]
The nightly backup covers the **settings of your apps**, not your films, photos and shared folders. It's kept on the same data disk as those files, so if that disk dies you lose both. Keep a second copy of anything you can't replace, on another disk or computer.
:::

## What is backed up

Every night at 2 am, and before every update, each app's settings are copied to the data disk: for Jellyfin, its people, libraries and what everyone has watched. The last 14 are kept.

**Backups** on the Home page shows when each one last worked.

## Restore an app's settings

On the server:

```sh
sudo vbase-home backup list
sudo vbase-home backup restore jellyfin jellyfin-20270102-020000.tar.gz --yes
```

The backup is checked first. If the app doesn't start with the old settings, the present ones are put back.

## If the data disk fails or is unplugged

The server still starts. Apps that need the disk stay stopped, and start again when it's back. The disk is plain ext4, so you can also read it on any Linux computer.
