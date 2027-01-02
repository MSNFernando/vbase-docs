---
title: Turn on home mode
description: Switch a vBase server to home mode, check that it worked, and turn it off again.
---

:::note[Not in the download yet]
This is **Beta** and comes with a later release. vBase 2026.1.3, the current download, doesn't have it. If the server answers `vbase-home: command not found`, its version doesn't have home mode.
:::

Home mode gives you a simpler console for one server at home: **Home**, **Apps**, **Shared folders**, **Storage** and **Backups** come first. It's off until you turn it on.

## Before you start

- vBase is installed and you've [signed in to it](/start/sign-in/) once.
- The disks are [prepared for home use](/home/set-up/#prepare-the-disks). This can erase them, so read that part first.
- It's the only server in this vBase. Home mode doesn't work with two or more.

## Turn it on

1. Connect to the server with SSH, or use its own screen and keyboard.
2. Run:

   ```sh
   sudo vbase-home mode on
   ```

3. Check it:

   ```sh
   sudo vbase-home mode status
   ```

   It says `"enabled": true`.
4. Sign out of the console and sign in again, as the admin who set vBase up. It opens on **Home**.

The server doesn't need a restart.

## If it doesn't work

| What you see | What to do |
|---|---|
| **Prepare the disks first** | [Prepare the disks](/home/set-up/#prepare-the-disks), then try again |
| **This server isn't a host in its own vBase yet** | Finish [first boot](/start/first-boot/) and [sign in](/start/sign-in/) once |
| **This vBase has more than one host** | Home mode is for a single server. Use the normal console instead |
| The console still opens on the old page | Sign out and in again, and check that you're using the admin account |

## Turn it off

```sh
sudo vbase-home mode off
```

The normal console comes back. Nothing is removed: your apps, shared folders and files stay, and the apps keep running.

Next: [install an app](/home/apps/).
