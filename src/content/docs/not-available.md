---
title: Not available yet
description: Things vBase doesn't do yet, so you can plan around them.
---

Don't build a plan around these.

| Not available | Instead |
|---|---|
| **DNS hosting** (the DNS menu entry is a placeholder) | Keep your domain's DNS where it is |
| **Changing a VM's size** | Launch a new VM, or [launch a copy](/guides/backups/#get-data-back) from a snapshot with a different instance type |
| **Lite (container) databases** | Managed [PostgreSQL](/use/databases/), or run a database on a VM |
| **Read replicas** | |
| **Keeping a database's backups after you delete it** | Restore to a new database first |
| **Firewalls on managed databases** | They're reachable from their own VPC only |
| **Service accounts** for a tenancy | API tokens belong to a person |
| **A secrets helper for Windows** | The [helper](/use/secrets/#give-a-vm-its-secrets) is for Linux |

Some features are marked **(Beta)** in the console, such as [File sharing](/use/file-sharing/) and floating IPs. They work, but are still being improved.
