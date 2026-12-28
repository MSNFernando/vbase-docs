---
title: VPCs and subnets
description: Private networks for VMs and databases.
sidebar:
  order: 1
---

A **VPC** is a private network of your own: one IPv4 range (a private `/16` to `/28`), kept apart from other tenants. A **subnet** is a slice of its VPC's range; VMs and databases get their address from a subnet and keep it.

- **Public subnets** reach the internet (outbound, through the router).
- **Private subnets** don't reach the internet. They can reach the platform's own S3 storage, so databases can back up.
- Everything in one VPC can reach everything else in it, subject to [firewalls](/use/firewalls/).

## A usual layout

One VPC per environment (`prod`, `staging`): web servers in a public subnet, databases and internal services in a private one.

## In the console

Creating VPCs and subnets needs the Operator role; deleting them needs Admin. A VPC must be empty of subnets, and a subnet empty of VMs and databases, before you delete it. [The quickstart](/get-started/quickstart/) walks through making both.

**Networking › VPCs** lists them; open one to add subnets. **Networking › Subnets** shows every subnet across your VPCs, with the addresses used and free. When you launch a VM or create a database without a VPC yet, you can create one from the same page.

## Reach a VPC from your office (LAN access)

A platform admin can let on-site networks (your office LAN, for example) reach a VPC's subnets directly through vBase's router: no NAT, and no software on the office computers. On the VPC's page, the **LAN access** card takes the LAN's private ranges and shows the route to add on the LAN's own gateway: the VPC's subnets, through vBase's router.

- Only private ranges, and they can't overlap another VPC's LAN access or its subnets.
- Firewalls still apply: allow the LAN's range in the VMs' firewalls.
- To reach a VPC from anywhere instead, use Tailscale (**Networking › VPCs › Tailscale**).
