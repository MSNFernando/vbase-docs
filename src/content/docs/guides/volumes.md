---
title: Block volumes
description: Extra disks that keep their data when a VM is deleted.
---

A **block volume** is a disk that lives on its own. You attach it to a VM, detach it, and attach it to another; the data stays. Use one for anything you want to keep separate from the VM, such as application data. Find them under **Storage › Block Volumes**.

## Create and attach

1. **Create volume** (Operator or higher): a name, a size from 1 to 2048 GiB, and SSD (fast) or HDD (for files, media and logs) where your cloud offers both.
2. In the volume's menu choose **Attach to a VM**, or use **Attach volume** on the VM's **Summary** tab. A running VM gets the disk at once; a stopped one at its next start. A volume is attached to one VM at a time.

## Use it inside the VM

Open the volume to see its path inside the VM, under **Inside the VM**. It looks like `/dev/disk/by-id/virtio-…` and doesn't change. A new volume is blank, so format it **once**:

```sh
sudo mkfs.ext4 /dev/disk/by-id/virtio-<serial>     # erases what's on it: new volumes only
sudo mkdir -p /data
sudo mount /dev/disk/by-id/virtio-<serial> /data
```

To mount it at every start, add this line to `/etc/fstab`:

```
/dev/disk/by-id/virtio-<serial>  /data  ext4  defaults,nofail  0  2
```

On Windows, bring the disk online and format it in **Disk Management**.

## Grow a volume

Volumes can grow, not shrink. Choose **Grow** (it works while attached), then grow the filesystem inside the VM: `resize2fs` for ext4 (`growpart` first if you made partitions), `xfs_growfs` for XFS, or **Extend Volume** on Windows.

## Detach

1. Unmount it inside the VM (and remove it from `/etc/fstab`), or take it offline in Windows.
2. Choose **Detach**.

## Move between SSD and HDD

Where your cloud offers both, a detached volume can be moved from its page, with its snapshots. It can't be attached until the copy finishes.

## Delete

**Delete** (Admin or higher) removes the data for good. Detach it first.

See [Snapshots and backups](/guides/backups/) to protect what's on it.
