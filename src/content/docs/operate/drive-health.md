---
title: Drive health
description: How vBase checks every drive, what Failing and Watch mean, and how to replace a drive.
sidebar:
  order: 5
---

Every host checks its drives every 15 minutes and reports them to vStrata: **Platform › Drives** lists every drive in every host, the worst first. vBase 2026.1.2 or later.

## What's checked

- **What the drive says about itself (SMART):** its own health check, remapped and pending sectors, errors it couldn't correct, wear left (SSDs), temperature, hours powered on.
- **What the host saw:** read and write errors for that drive in the kernel log over the last 7 days.
- **What vBase uses it for:** the VM pool, a Ceph disk (`osd.N`), the boot stick.

On a host, the same with `sudo vbase-drives` (or `--json`).

## What the verdicts mean

| Verdict | Means | Do |
|---|---|---|
| **Failing** | The drive predicts its own failure, has sectors it can't read or is waiting to remap, logged read/write errors, or is worn out (10% life or less) | Replace it now |
| **Watch** | 50 or more remapped sectors, uncorrectable errors in its past, 30% life or less, or running at 60 °C or more | Plan a replacement |
| **Healthy** | None of the above | Nothing |
| **Unknown** | No health data: USB sticks and some USB adapters | Nothing vBase can check |

A drive that starts failing is also recorded in the activity log.

## Replacing a Ceph disk

1. Take its OSD out, so Ceph copies its data to other disks: `sudo cephadm shell -- ceph osd out <N>`.
2. Wait until `ceph -s` shows every placement group `active+clean`.
3. Remove it: `sudo cephadm shell -- ceph orch osd rm <N>`, then pull the drive (the bays are hot-swap on most servers).
4. Fit the new drive and prepare it: `sudo vbase-storage prepare --disk /dev/sdX --layout ceph --yes`, then `sudo vbase-storage ceph-add-osds`.

`vbase-storage prepare` checks a drive before erasing it (its health, the kernel log, and reads across it) and refuses one that's failing. To check a drive on its own: `sudo vbase-drives check /dev/sdX`.

:::caution[The VM pool has one copy]
A drive holding the VM pool has no second copy of the VMs on it. Before replacing it, move those VMs to Ceph or back them up.
:::
