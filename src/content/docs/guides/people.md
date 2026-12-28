---
title: People and roles
description: Invite your team, choose what each person can do, and remove access.
---

People are managed in **Tenant › Settings › Members**. Owners and admins can invite and change people.

## Roles

| Role | Can |
|---|---|
| **Viewer** | See things and change nothing. Can test a connection and run read-only database queries |
| **Operator** | Also create and change: VMs, networks, firewalls, volumes, snapshots, buckets, access keys, web publishing, public access, SSH keys, Tailscale access on a VPC; read form messages |
| **Admin** | Also delete VMs, volumes, snapshots, networks, firewalls, buckets and images; restore snapshots; create and manage databases, forms and file sharing; manage people |
| **Owner** | Also make and change other owners |

:::note
Operators can't delete the big things, but they can still remove some: files in a bucket, a published web app, a port forward, a floating IP or an SSH key. The role descriptions in the console are a short summary; where an action is refused, the message says which role it needs.
:::

[Secrets](/use/secrets/#who-can-do-what) have their own table. Give people the lowest role that lets them do their work.

## Invite someone

1. **Settings › Members › Invite someone**.
2. Enter their email and choose a role.
3. vBase emails them a link where email is set up. The link is also shown to you **once**, so you can send it yourself.

It works once, for 7 days. **New link** sends another, and the old one stops working. **Cancel** withdraws an invitation.

## Change or remove someone

Choose a new role from the list beside their name. A tenancy always has at least one owner.

### Remove someone

Select remove beside their name. They lose access at once and their API tokens for this tenancy stop working. Nothing they made is deleted.

Also remove their [SSH keys](/guides/ssh-keys/) from your VMs, and revoke or replace any access keys, database passwords and other secrets they knew.

You can leave a tenancy yourself the same way, unless you're its only owner.

## Two-factor sign-in

The list shows who has it on. Ask everyone to [turn it on](/get-started/sign-in/#turn-on-two-factor-sign-in).
