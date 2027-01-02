---
title: Set up a home server
description: The hardware, the two disks, and turning on home mode.
---

:::note[Not in the download yet]
This is **Beta** and comes with a later release. vBase 2026.1.3, the current download, doesn't have it.
:::

## What you need

- **An x86-64 PC or server.** Old is fine: we test on a dual-core PC with 5 GB of memory. More memory lets you run more apps.
- **A USB stick, 32 GB or larger.** vBase runs from it.
- **A system disk, 30 GB or larger.** An SSD is best. It holds the apps, their settings and VMs.
- **A data disk, 20 GB or larger** (optional at first). It holds media, shared folders and backups, and can be a slower hard disk. Jellyfin installs without one, but shared folders and backups wait for it.

Write the stick and start the server as for any vBase server: [write the USB stick](/start/write-the-stick/), then [first boot](/start/first-boot/). Don't add its disks to Ceph.

## Prepare the disks

Run these on the server. List the disks and their serial numbers first:

```sh
sudo vbase-storage candidates
```

Then see what would happen. This changes nothing:

```sh
sudo vbase-home prepare \
  --system-disk /dev/disk/by-id/ata-SYSTEM \
  --data-disk /dev/disk/by-id/ata-DATA
```

If you're happy with it, run it again with `--yes`. A disk that has anything on it is refused unless you also name its serial number:

```sh
sudo vbase-home prepare \
  --system-disk /dev/disk/by-id/ata-SYSTEM \
  --data-disk /dev/disk/by-id/ata-DATA \
  --erase SYSTEM_SERIAL --erase DATA_SERIAL --yes
```

:::danger[This erases both disks]
What `prepare` erases can't be brought back. Copy anything you want to keep to another computer first, and check the serial numbers against the labels on the disks.
:::

No data disk yet? Leave out `--data-disk`. Run the command again with it later: the system disk isn't erased a second time, and Jellyfin restarts once.

## Turn on home mode

```sh
sudo vbase-home mode on
```

Sign in to the console again and it opens on **Home**. For checking it, fixing problems and turning it off, see [Turn on home mode](/home/turn-on/).

## On a server with little memory

vBase normally copies itself into memory at every start, which takes 1.8 GB. To leave it on the USB stick instead:

```sh
sudo vbase-home low-memory on
```

Then restart. The stick must stay plugged in from then on.

Next: [install an app](/home/apps/).
