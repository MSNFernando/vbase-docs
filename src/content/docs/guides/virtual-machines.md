---
title: Virtual machines
description: Launch, connect to, start, stop, watch and delete Linux and Windows VMs.
---

A **virtual machine** (VM) is a computer of your own running on the cloud. Find yours under **Compute › Virtual Machines**.

## Launch a VM

Select **Launch VM** (Operator or higher). The steps are name, image, instance type, storage, network, access, software and review.

- **Name:** lower-case letters, digits and hyphens. A Windows computer name is at most 15 characters.
- **Image:** the operating system. **Compute › Images** lists what's ready. vBase's catalogue includes Ubuntu, Debian, Rocky Linux and Alpine. If the one you want isn't ready, ask your provider.
- **Instance type:** the size (below). To change it later you [move to a larger copy](/guides/resize-a-vm/), which takes a short outage, so leave some room.
- **Storage:** the root disk size, up to four extra data disks, and SSD or HDD where your cloud offers both.
- **Network:** a subnet in one of your VPCs, and one to five [firewalls](/use/firewalls/). The VM keeps the address it gets.
- **Access:** Linux VMs take [SSH keys](/guides/ssh-keys/). Windows VMs take an Administrator password of 12 to 127 characters, using at least three of lower case, upper case, digits and symbols.
- **Software** (Windows): apps from the catalogue, Microsoft 365 Apps with your own subscription, and a PowerShell script for first boot.

| Type | vCPU | Memory |
|---|---|---|
| `t3.nano` | 2 | 512 MiB |
| `t3.micro` | 2 | 1 GiB |
| `t3.small` | 2 | 2 GiB |
| `t3.medium` | 2 | 4 GiB |
| `m6.large` | 2 | 8 GiB |
| `m6.xlarge` | 4 | 16 GiB |
| `m6.2xlarge` | 8 | 32 GiB |
| `c6.xlarge` | 4 | 8 GiB |
| `c6.2xlarge` | 8 | 16 GiB |
| `r6.large` | 2 | 16 GiB |
| `r6.xlarge` | 4 | 32 GiB |
| `r6.2xlarge` | 8 | 64 GiB |

Windows needs at least `t3.small`. The launch steps show the sizes your cloud has.

A launch that would go over your tenancy's limits is refused with **Quota reached**.

## Connect

**Linux:** use SSH from another VM in the same VPC:

```sh
ssh ubuntu@10.0.1.10
```

The login name depends on the image (`ubuntu`, `debian` and so on); the VM's **Summary** tab shows it. From your own computer you need a way in first: a [port forward or floating IP](/use/public-access/), or [Tailscale](/guides/tailscale/).

**Windows:** use Remote Desktop to the VM's address on port 3389, as `Administrator`, over Tailscale, a floating IP or a port forward with an allow list. vBase doesn't keep the password, so store it yourself.

## Use the console

The **Console** button shows the VM's screen in your browser, even when its network isn't working. The arrow next to it offers:

- **Web console (screen)** and **Serial console (text)**;
- **Open console in a new window**;
- which one the **Console** button opens.

The web console has buttons for Ctrl+Alt+Del, pasting text and full screen. A console closes after 15 minutes without input, and each use is recorded in the VM's activity.

Linux cloud images have no password set, so you can watch them start at the console but need a password of your own on the VM to sign in there.

## Start, stop and restart

| Button | What happens |
|---|---|
| **Power on** | Starts a stopped VM |
| **Shut down** | Asks the operating system to shut down cleanly |
| **Restart** | Restarts the operating system |
| **Power off (force)** | Like pulling the plug. Unsaved work is lost |

## Watch it

The **Monitor** tab charts CPU, memory, disk and network for the last 15 minutes (**Live**), hour, day, week or 30 days, and can export a CSV. **Inside the guest** shows how full each drive is and who's signed in, when the QEMU guest agent is running in the VM.

You can turn on alerts for CPU above 90% for 10 minutes, a drive over 85% full, or the VM stopping unexpectedly. They appear in **Recent tasks** in the console; they aren't emailed.

## The other tabs

**Access** (Linux: SSH keys), **Software** (Windows), [**Updates**](/guides/updates/), **Add-ons**, [**Snapshots**](/guides/backups/), [**Firewall**](/use/firewalls/#a-vms-firewall-tab), [**Secrets**](/use/secrets/), **Configure** and **Tasks**.

## Delete a VM

**Delete VM and disks** (Admin or higher) destroys the VM and its own disks. It can't be undone. Attached [block volumes](/guides/volumes/) are detached and kept.
