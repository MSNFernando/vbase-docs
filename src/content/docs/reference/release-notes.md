---
title: Release notes
description: What changed in each vBase release.
---

Releases are on [vbase-releases](https://github.com/MSNFernando/vbase-releases/releases), with their checksums. Version numbers are `YEAR.MINOR.PATCH`: the year the release line started, then feature releases, then fixes.

## Coming in the next release

Merged since 2026.1.2; they reach your servers with the next release.

- **Secrets Manager**: secrets encrypted with each tenant's own key, delivered into a VM's memory over a private channel, versions and rollback, **Apply now** after a rotation, import from a `.env` file (pasted, or straight from a VM, then shredded), rotation reminders, alerts, a daily audit digest and a tamper-evident audit log. See [Secrets](/use/secrets/).
- **Public access**: port forwards with allow lists, and floating IPs (Beta). See [Public access](/use/public-access/).
- **Seeing what a firewall does**: **Test a connection**, and a VM's **Firewall** tab with the rules in effect and their counters. See [Firewalls](/use/firewalls/).
- **The router page** for platform admins: rule counters, an edge block list, and rules put back if someone changes the router by hand.
- **File sharing (Beta)**: Filebase with documents edited in the browser, nightly backups and weekly updates. See [File sharing](/use/file-sharing/).
- **Storage**: SSD and HDD tiers for volumes, VM disks and databases, moving a volume between tiers, daily snapshot schedules, object storage in the browser (uploads, downloads, lifecycle rules, limits and usage), and warnings when a disk passes 75% or stays down an hour.
- **Patching**: pending updates and restarts in every VM, checked every 6 hours (reporting only).
- **Power and temperature** for every host, energy use, and electricity prices for running costs. See [Power and temperature](/operate/power-and-temperature/).
- **Platform › Tenancies**: create a tenancy with its owner invited, quotas, suspend and close; and moving a VPC to another tenancy. See [Tenancies](/operate/tenancies/).
- **LAN access** for a VPC. See [VPCs and subnets](/use/vpcs-and-subnets/#reach-a-vpc-from-your-office-lan-access).
- vBase's control plane and node agent now run on **Java 25**.
- **vBase at home (Beta)**: one server with ordinary disks, a Home page, shared folders and Jellyfin. See [vBase at home](/home/overview/).

## 2026.1.2 (2 December 2026)

- **Updates without rewriting the stick.** Upload a signed update bundle on the Updates page and install it on every host in turn, the control plane last. Each host backs up its database first and rolls back by itself if the new version doesn't come up healthy.
- **Drive health.** A Drives page lists every drive in every host with its SMART readings, the errors the kernel logged and a verdict (healthy, watch, failing). A drive that starts failing is recorded in the activity log.
- **Drive bay lights.** "Blink its light" on a drive blinks its bay light, so the right drive gets pulled (drives on a MegaRAID controller; it stops by itself after an hour).
- **Backups page.** What's protected and what isn't, and every recovery point: VM and volume snapshots and database backups.
- **More than one Ceph host.** A second server's disks can join the cluster, with copies kept on different hosts.

Known limits: the stick's `writable` partition stays at 4 GB.

## 2026.1.1 (27 November 2026)

- **Setup lists network ports with their link state**, speed, MAC address and driver, connected ports first, so the right one is easy to pick.
- **Setup ends with the web console password**, shown once, with a check that you've saved it.
- No more network messages printed over the setup screens.
- Drive health tools in the image: `smartmontools` and `nvme-cli`.

## 2026.1.0 (27 November 2026)

- **Networking:** VPCs and subnets with DHCP; outbound internet for public subnets; private subnets reach platform S3 only. **Firewalls** on every VM's port, with a default firewall per VPC.
- **Managed PostgreSQL:** database servers in your VPC, databases and users inside them, a query editor, **continuous backups** and **point-in-time restore**.
- **API tokens**, and `llms.txt` describing the API for AI tools.
- A refreshed web console with a live dashboard.

Known limits: no in-place updates; set the web console password from the console menu after setup (fixed in 2026.1.1).

## 0.1 (26 November 2026)

The first release: VMs (Linux and Windows) on local storage or Ceph, block volumes, S3 object storage, networking between servers, and the console menu.
