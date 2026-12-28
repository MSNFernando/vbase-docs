---
title: Patching and updates
description: See which VMs are waiting for updates or a restart, and install them.
---

**You keep your VMs up to date.** vBase shows you what's waiting; it doesn't install or restart anything. Your provider looks after the platform itself.

## See what's waiting

**Compute › Patching** lists your VMs, the worst first. vBase reads each running VM every 6 hours through the QEMU guest agent.

| Status | Meaning |
|---|---|
| **Overdue** | Security updates waiting 14 days or more, or a restart waiting 7 days or more |
| **Security** | Security updates are waiting |
| **Restart pending** | Updates need a restart to take effect |
| **Updates** | Other updates are waiting |
| **Up to date** | Nothing waiting |
| **Not checked** | No report, for example because the guest agent isn't running |

A VM's **Updates** tab lists each update. **Check now** looks straight away; Windows can take a few minutes.

If package lists are stale, newer updates may be missing: refresh them on the VM.

## Install them

Do it inside the VM. Take a [snapshot](/guides/backups/) first.

```sh
sudo apt update && sudo apt upgrade     # Ubuntu and Debian
sudo dnf upgrade                        # Rocky Linux
sudo apk update && sudo apk upgrade     # Alpine
```

On Windows, use **Windows Update**. Then **Restart** the VM if it says a restart is pending.

Managed [databases](/use/databases/) don't appear here: vBase runs their VMs.
