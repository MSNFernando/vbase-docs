---
title: vBase at home
description: One server at home for your media, shared folders and apps, without the cloud parts you don't need.
---

:::note[Not in the download yet]
This is **Beta** and comes with a later release. vBase 2026.1.3, the current download, doesn't have it.
:::

vBase at home turns one PC or small server into a home server: shared folders for the family, a media server, and a **Home** page that shows your apps, disks and backups. It's the same vBase, set up for one machine.

## What you get

| | |
|---|---|
| **Home** | Your apps, how full and how healthy the disks are, and when each backup last worked |
| **Apps** | Install, open, update, stop and remove apps. See [Apps](/home/apps/) |
| **Shared folders** | Folders that computers, phones and TVs at home can open, each with its own people. See [Shared folders](/home/shared-folders/) |
| **Backups** | App settings are copied every night. See [Backups at home](/home/backups/) |
| **Virtual Machines** | Still there, under **More** |

## How it differs from a vBase cloud

- **One server.** It can't be part of a cluster with other vBase servers.
- **Ordinary disks.** No Ceph. Files sit on a normal Linux (ext4) disk that any Linux computer can read.
- **Your home network only.** Apps answer to private addresses, and nothing is opened to the internet.

## What it doesn't do yet

- Reach your apps away from home from the **Home** page.
- Add your own apps, or apps from other people. See [Apps](/home/apps/#apps-from-other-people).
- Restore a backup from the console. It's [one command](/home/backups/#restore-an-apps-settings) for now.
- Make a second copy of your files on another disk or server.
- Use a graphics card to convert video.

Next: [set up a home server](/home/set-up/), then [turn on home mode](/home/turn-on/).
