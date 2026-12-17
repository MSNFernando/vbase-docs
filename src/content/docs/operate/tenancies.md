---
title: Tenancies
description: Create tenancies for customers or teams, set their quotas, suspend or close them, and move a VPC from one tenancy to another.
sidebar:
  order: 7
---

A **tenancy** (tenant) is a separate account for a customer or a team, with its own VMs, networks and people. Platform admins manage them all from **Platform › Tenancies**.

The page lists every tenancy with its owners, members, VMs, vCPUs, memory, storage, quotas and status. Search by name, short name or a member's email.

## Create a tenancy

**New tenancy** asks for a name, a short name (lower-case letters, digits and hyphens; it can't change later) and, optionally, the **owner's email**.

- With an owner's email, vBase invites that person as the tenancy's owner. When platform email is set up it emails them the link; the link is also shown once so you can copy and send it yourself. It works once and expires in 7 days.
- Tick **keep me as an admin** to stay in the tenancy yourself; otherwise you aren't a member of it.
- Without an owner's email, you become its owner, as before.

**Members** opens the tenancy's own members page, to invite more people or change roles.

## Quotas

**Quotas** limits what a tenancy can use: VMs, vCPUs, memory (GiB), storage (GiB) and public addresses. Leave one blank for no limit. When a launch, a new volume, a resize or a snapshot copy would go over, it's refused with "Quota reached" and which limit. What's already running is never touched.

## Suspend, reactivate, close

- **Suspend** (a reason is required): the tenancy's members can still sign in and look, but every change is refused with your reason, and vStrata shows a banner. VMs keep running, and vBase's own scheduled work (backups, snapshots) carries on.
- **Reactivate** lifts a suspension.
- **Close** is for a tenancy that holds nothing: if it still has VMs, volumes, buckets or anything else, vBase lists them and refuses. A closed tenancy is hidden from its members and kept for 30 days; nothing is deleted. It can be reactivated.

Each of these is recorded in the tenancy's activity log.

## Move a VPC to another tenancy

For when a VPC was built in the wrong tenancy, or a customer takes over what you built for them. On the VPC's page, **Move to another tenancy** (platform admins only, signed in: an API token can't).

1. Choose the target tenancy and give a reason.
2. **Check what moves.** A dry run lists everything that goes with the VPC (its subnets, VMs, volumes, databases, firewalls, snapshots and schedules, public access and more) and anything in the way. Nothing changes.
3. **Move.** Everything moves at once, or nothing does. VMs keep running: no address, disk or network changes, only which tenancy they belong to. Both tenancies' activity logs record who moved what, and why.

The move is refused, with the reasons, while something ties the VPC to its current tenancy, for example:

- a secret granted to one of its VMs (revoke it; grants don't move);
- a file sharing instance, a private image or a directory that's also used outside the VPC;
- a job still running in it;
- a name already used in the target tenancy;
- the target's floating IP limit;
- the source tenancy's default VPC.

Quotas don't block a move. Afterwards, the target tenancy's people see the VPC and what's in it; the old tenancy's people no longer do.
