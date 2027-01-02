---
title: Shared folders
description: Folders on your home network, with a name and password for each person.
---

:::note[Not in the download yet]
This is **Beta** and comes with a later release. vBase 2026.1.3, the current download, doesn't have it.
:::

**Shared folders** is an app. Install it from **Apps** first; it needs a data disk.

## Add a person and a folder

1. Select **Shared folders** in the menu.
2. Under **People**, select **Add a person**. Give them a name and a password of at least 10 characters. These are only for opening folders, not for signing in to the console.
3. Under **Folders**, select **Add a folder**, and choose what each person can do: **No access**, **Read only** or **Read and change**.

A folder nobody has access to stays closed. There is no guest access.

The **Media** folder is the one Jellyfin plays from. Give yourself **Read and change** there to copy films to it.

## Open a folder

| On | Do this |
|---|---|
| **Windows** | In File Explorer's address bar, type `\\<your server>\<folder>` |
| **Mac** | Finder › Go › Connect to Server, then `smb://<your server>/<folder>` |
| **iPhone and iPad** | Files › … › Connect to Server, then `smb://<your server>` |
| **Linux** | In the file manager, `smb://<your server>/<folder>` |

Use the server's address, such as `192.168.1.20`, and the name and password you made. Devices need SMB 3, which everything from Windows 8 on has.

## Remove a folder or a person

Removing either never deletes files. They stay on the data disk.
