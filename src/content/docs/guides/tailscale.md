---
title: Tailscale access
description: Reach a VPC privately from your own Tailscale network, with no public address.
---

If you use [Tailscale](https://tailscale.com), vBase can join a VPC to your **tailnet**. People and devices there can then reach your VMs and databases privately. You need your own Tailscale account, and the VPC needs a **public subnet**.

The console's wording speaks of a "customer's" tailnet, because some people manage clouds for others. If the VPC is yours, that's your own tailnet.

## Set it up

1. **Networking › VPCs › Tailscale › Add a connection** (Admin or higher). Give it a name, such as your company's.
2. Open the VPC's **Tailscale** tab and select **Turn on Tailscale access** (Operator or higher). Choose:
   - the connection, and a public subnet for the gateway;
   - **What the tailnet can reach:** the whole VPC or chosen subnets;
   - **Let the gateway through these firewalls:** the firewalls and TCP ports, such as `22, 443`. Databases need nothing here.
3. Select **Turn on**. After about a minute a **sign-in link** appears. Open it (or send it to whoever manages your tailnet) and sign in to Tailscale.
4. In the Tailscale admin console, open **Machines**, find the gateway, **approve its route** under **Edit route settings**, and choose **Disable key expiry** so it doesn't drop off later.

The tab shows **Route approved** when it's ready. Then use VMs' private addresses as usual:

```sh
ssh ubuntu@10.0.1.10
```

Your tailnet's access rules decide **who** can use it; your vBase firewalls decide **what** they can reach. The gateway is a small VM that vBase manages; it isn't in your VM list.

**Turn off Tailscale access** on the same tab removes it.
