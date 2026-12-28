---
title: Snapshots and backups
description: Take snapshots by hand or daily, restore them, and see what's protected.
---

| What | How it's protected |
|---|---|
| VMs | Snapshots, by hand or daily |
| Block volumes | Snapshots, by hand or daily |
| Databases | Automatic [backups and point-in-time restore](/use/databases/#backups) |
| Buckets | [Versioning](/guides/object-storage/#versioning-limits-and-clean-up), if you turn it on |

**Data › Backups** shows all your recovery points in one place, and lists what **isn't** protected.

:::caution
A snapshot is stored on the same cloud as the disk. For data you can't afford to lose, also keep a copy somewhere else.
:::

## Take a snapshot

Open the VM's **Snapshots** tab, or the volume's page, give it a name and select **Take snapshot**. It takes seconds.

For a VM, a snapshot covers all its disks, attached volumes included, at one moment. Leave **Freeze the filesystems first** ticked: the guest agent pauses writes briefly so files and databases are consistent.

Take one before an upgrade or any risky change.

## Daily snapshots

On the same page, under **Schedule**, select **Set up**. Choose the hour, the time zone and how many to keep (1 to 30), then **Turn on**. The oldest scheduled snapshot is removed when a new one is taken. Snapshots you take by hand are never removed for you, and nor are any that a copy was made from.

## Get data back

**Launch a copy** (VMs) makes a second VM from the snapshot and leaves the original alone. It's the safe way to get a few files back or to try an upgrade. It gets its own address, but inside it is identical (same hostname and keys), so tick **Start with the network unplugged** if two of them side by side would cause trouble, and look around through the console. A copy of an Ubuntu VM needs [one change on the original first](/guides/resize-a-vm/#1-prepare-the-network-settings-ubuntu), or it starts with no network.

**New volume from it** (volume snapshots) makes a new volume with the data as it was. Attach it and copy out what you need.

**Restore** (Admin or higher) puts the original back exactly as it was. **Everything written since is lost.** Stop the VM, or detach the volume, first.

## Delete snapshots

Deleting needs Admin or higher. A snapshot that a copy was made from can't be deleted while the copy depends on it. **Flatten** on the copy's **Snapshots** tab gives it its own data.

While a VM holds [secrets](/use/secrets/#while-a-vm-holds-secrets), taking, restoring and copying its snapshots by hand needs a signed-in admin. Daily snapshots keep running.
