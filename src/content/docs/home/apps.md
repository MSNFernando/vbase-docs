---
title: Apps
description: Install Jellyfin and shared folders on a home server, keep them updated, and what each app is allowed to do.
---

:::note[Not in the download yet]
This is **Beta** and comes with a later release. vBase 2026.1.3, the current download, doesn't have it.
:::

**Apps** lists what you can install. Select **Install**, and follow it in **Recent Tasks**.

| App | What it's for | Needs |
|---|---|---|
| **Jellyfin** | Your own films, TV and music on your TV, phone and computer | 1 GB of memory; a data disk for your media |
| **Shared folders** | Folders everyone at home can open | A data disk |
| **Immich** | Photos from your phones | Listed, but can't be installed yet |

## Set up Jellyfin

1. On **Apps**, install **Jellyfin**, then select **Open**.
2. **Finish its set-up straight away.** Until you do, anyone on your home network can finish it and choose the password.
3. Copy your films and music to the shared folder named **Media**. Jellyfin finds them under `/media`. It can read that folder but not change it.
4. On your TV or phone, install a Jellyfin app and enter `http://<your server>:8096`.

Jellyfin doesn't use a graphics card here. On an older processor, keep films in a format your TV or phone plays by itself.

## Update, stop or remove an app

Select **Manage** on the app.

- **Update** backs up the app's settings first. If the new version doesn't work, the old version and its settings are put back.
- **Stop** and **Start** keep everything as it is.
- **Remove…** takes the app off the server. Your files are kept.

## What an app is allowed to do

Every app runs in its own container, kept apart from the server and from other apps:

- It sees only its own settings and the folders listed for it.
- It has no administrator rights on the server, and its own program files can't be changed.
- It has a memory limit, so one app can't take the whole server down.
- It answers only to addresses on your home network.
- Its exact version is fixed. It changes only when you select **Update**.

## Apps from other people

You can't add your own apps yet, or install ones other people made. We're designing that now.
