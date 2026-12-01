---
title: "No space left on device"
description: Copying or unpacking a large file on a vBase server fails because /tmp and /var/tmp are small RAM disks.
sidebar:
  order: 5
---

## Symptom

Copying a large file to a vBase server (an update bundle, an image, a backup), or unpacking one there, fails with **No space left on device**, even though the server has plenty of disk space.

## Why

A vBase server runs from its USB stick, and to spare the stick from wear, two folders are **RAM disks**:

| Folder | Size | Notes |
|---|---|---|
| `/tmp` | 512 MB | Emptied at every restart |
| `/var/tmp` | 128 MB | Emptied at every restart |

Anything larger than that doesn't fit, and what's there uses the server's memory.

Check with:

```sh
df -h /tmp /var/tmp / /srv/vbase/pool
```

## Fix 1: put large files on disk (recommended)

Use a folder on disk instead:

- **The VM storage pool** (an SSD), once the server's storage is set up: `/srv/vbase/pool`. It belongs to root, so make a folder for yourself first:

  ```sh
  sudo install -d -o vbase -g vbase /srv/vbase/pool/incoming
  scp vbase-app-2026.1.2.tar vbase@10.250.0.10:/srv/vbase/pool/incoming/
  ```

- **Your home folder** (`/home/vbase`), on the stick: fine for a few files, but the stick is slower and wears with writes. Delete large files when you're done.

A program that unpacks into a temporary folder usually honours `TMPDIR`: `TMPDIR=/srv/vbase/pool/incoming <command>`.

`vbase-update` (from vBase 2026.1.2) already unpacks bundles on the pool, or beside its own state when there's no pool, never in the RAM disks.

## Fix 2: make a RAM disk larger

Only if something must use `/tmp` or `/var/tmp`, and the server has memory to spare: a RAM disk uses memory as it fills, memory your VMs can't then use.

**Until the next restart:**

```sh
sudo mount -o remount,size=2G /var/tmp
```

**For good**, with a setting that survives restarts:

```sh
sudo mkdir -p /etc/systemd/system/var-tmp.mount.d
printf '[Mount]\nOptions=mode=1777,noatime,nosuid,nodev,size=2g\n' | sudo tee /etc/systemd/system/var-tmp.mount.d/size.conf
sudo systemctl daemon-reload
sudo mount -o remount,size=2G /var/tmp
```

For `/tmp`, the same with `tmp.mount.d` and `/tmp`. To go back, delete the `size.conf` file, run `sudo systemctl daemon-reload` and restart the server.
