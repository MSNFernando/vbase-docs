---
title: Public access
description: Open a VM to the internet with a port forward or a floating IP, and see everything of yours the internet can reach.
sidebar:
  order: 8
---

**Networking › Public access** lists everything of yours that the internet can reach, and is where you add more. **Add public access** starts from what you want:

| You want | You get |
|---|---|
| A website or web app | **Web publishing**: HTTPS at your domain through vBase's web edge. Listed here too. |
| One port on a VM (SSH, a game server, a VPN) | A **port forward** on vBase's shared public address |
| A whole public address for a VM | A **floating IP** (Beta) |

Everything is still bound by the VM's [firewall](/use/firewalls/). Port forwards and floating IPs need a VM in a **public** subnet, and the Operator role or higher.

## Port forwards

A public port on the shared address goes to a port on one of your VMs, over TCP or UDP.

- Add an **allow list** of source addresses where you can. The router enforces it, so nobody else reaches the VM.
- vBase adds the matching inbound rule to the VM's firewall for you (named after the forward). Remove the forward and the rule goes too.
- **Ports you can't use:** 80 and 443 (use Web publishing), the router's own service ports, and any port already forwarded. The page checks a port before you create the forward.
- The VM sees the caller's real address.
- Deleting the VM removes its forwards.

## Floating IPs (Beta)

An address from the platform's pool, mapped one-to-one to a VM: every port comes in, and the VM's outbound traffic leaves from that address.

- It adds no firewall rule: the VM's own firewall decides what gets in.
- Give a reason when you ask for one. Each tenant has a limit (one by default; your platform admin can change it).
- Move it to another VM, or release it. Deleting the VM releases it.
- **Waiting for the upstream route** means the address isn't routed to vBase yet. It works from outside once your platform admin has had the route added upstream.

## Check it

**Firewalls › Test a connection** follows port forwards and floating IPs: from an outside address to the shared address and port, or to a floating address. It tells you if the source isn't on a forward's allow list. See [Firewalls](/use/firewalls/#test-a-connection).
