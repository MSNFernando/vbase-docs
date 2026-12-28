---
title: How vBase works for you
description: What you get in a tenancy, and how networks, firewalls, VMs, storage and databases fit together.
---

vBase is a cloud platform. You use it through a web console (called **vStrata**) or an [API](/api/overview/). Someone else looks after the servers underneath: on the hosted cloud that's ONECOMET, and on a private install it's whoever runs vBase for your organisation. This documentation calls them **your provider**.

On ONECOMET's hosted cloud, your data is stored in New Zealand.

## Your tenancy

A **tenancy** (also called a tenant) is your own space on the cloud, for your company or team. What you make in it is separate from other tenancies. The people you invite each get a [role](/guides/people/) that decides what they can do.

One sign-in can belong to more than one tenancy. Switch between them with the tenancy name at the top left of the console.

## How the pieces fit

```
Tenancy
├── VPC (a private network)
│   ├── public subnet    VMs that need to reach the internet
│   ├── private subnet   databases, internal services
│   └── firewalls        decide what can reach each VM
├── Block volumes        extra disks you attach to VMs
└── Buckets              files (object storage), and static websites
```

| Piece | What it is | Guide |
|---|---|---|
| **VPC** | A private network of your own, with an address range you choose | [VPCs and subnets](/use/vpcs-and-subnets/) |
| **Subnet** | A slice of a VPC. VMs and databases get their address from it | [VPCs and subnets](/use/vpcs-and-subnets/) |
| **Firewall** | Rules for what can reach a VM and what it can send | [Firewalls](/use/firewalls/) |
| **VM** | A virtual computer running Linux or Windows | [Virtual machines](/guides/virtual-machines/) |
| **Volume** | A disk that stays when its VM is deleted | [Block volumes](/guides/volumes/) |
| **Bucket** | A place for files, used with S3 tools | [Object storage](/guides/object-storage/) |
| **Database** | PostgreSQL run for you, with backups | [Databases](/use/databases/) |

Nothing on the internet can reach your VMs until you choose to open it, with [web publishing](/guides/web-publishing/) or [public access](/use/public-access/).

## Also in the console

- [Secrets](/use/secrets/): keep API keys and passwords out of files on your VMs.
- [Website forms](/guides/forms/): receive form messages with no server of your own.
- [File sharing (Beta)](/use/file-sharing/): shared folders and documents for your team.
- [Tailscale access](/guides/tailscale/): reach a VPC privately from your own computers.
- **Identity › Directories**: a managed domain that Windows and Linux VMs can join.

Check [what isn't available yet](/not-available/) before you plan around something.

## Where to next

1. [Accept your invitation and sign in](/get-started/sign-in/).
2. [Put a web app online](/get-started/quickstart/), from an empty tenancy to HTTPS at your own domain.
