---
title: Move a VM to a larger instance type
description: Give a VM more vCPUs or memory by launching a larger copy of it, then moving your traffic across.
---

A VM's [instance type](/guides/virtual-machines/#launch-a-vm) can't be changed in place. Instead, launch a **copy** of the VM with the type you want. The copy has the same disks, data, software and [firewalls](/use/firewalls/). You check it, point your traffic at it, and delete the original when you're happy. The same steps move a VM to a smaller type.

**You need:**

- the **Operator** [role](/guides/people/) to make the move, and **Admin** to delete the original at the end;
- room in your tenancy's limits for both VMs at once;
- a time when the app can be offline, usually for a few minutes.

:::caution[The copy gets a new private address]
It stays in the same subnet but doesn't keep the original's IP address. Note anything that uses the old one, such as other VMs, app settings and firewall rules, so you can change it in step 5.
:::

## 1. Prepare the network settings (Ubuntu)

Ubuntu ties its network settings to the original VM's network card. A copy has a new card, so without this step it starts **with no network**. On the original VM, run:

```sh
sudo cp /etc/netplan/50-cloud-init.yaml ~/netplan-backup.yaml
sudo sed -i '/match:/d; /macaddress:/d; /set-name:/d' /etc/netplan/50-cloud-init.yaml
sudo netplan generate
```

No output means it worked. The original keeps working, and you only do this once.

vBase's Debian image doesn't need this. On any other Linux, or if you wrote your own network settings, make sure they don't name a MAC address. If Windows has a fixed IP address set by hand, change it to automatic (DHCP) first.

## 2. Shut down and take a snapshot

1. Stop your app cleanly, then select **Shut down** on the VM and wait for **Stopped**. Anything written after the snapshot isn't in the copy.
2. On the **Snapshots** tab, take a snapshot, such as `before-resize`. It includes attached block volumes.

## 3. Launch the larger copy

1. Next to the snapshot, choose **Launch a copy**.
2. Give it a name and choose the new **Instance type**.
3. Leave **Start with the network unplugged** unticked, and select **Launch copy**.

Keep the original shut down from now on. Inside, both have the same hostname and identity, and two of them running at once causes trouble.

Attached block volumes are copied too. The copies are new volumes, already attached to the new VM.

## 4. Check the copy

Connect to its new address and check the size, your data and your app:

```sh
nproc       # vCPUs
free -h     # memory
```

SSH may not recognise the new address, but the host key is the same as the original's.

Some software has its own memory settings, such as PostgreSQL, Java apps and containers with limits. Raise those too, or it won't use the extra memory.

## 5. Move everything that pointed at the original

| If the original has | Do this |
|---|---|
| A [published web app](/guides/web-publishing/) | Edit it and choose the new VM. The domain and certificate stay |
| A [floating IP](/use/public-access/#floating-ips-beta) | Open it and use **Move it to another VM** |
| A [port forward](/use/public-access/#port-forwards) | Remove it, then add it again for the new VM with the same public port and allow list |
| [Secrets](/use/secrets/) | Grant them to the new VM. Grants aren't copied |
| [Daily snapshots](/guides/backups/#daily-snapshots) or [alerts](/guides/virtual-machines/#watch-it) | Set them up again on the new VM |
| Its private address used by other VMs, apps or firewall rules | Change it to the new address |

**If something is wrong,** point these back at the original and start it. Nothing on it has changed since you shut it down, but anything written to the copy since then stays on the copy.

## 6. Tidy up

After a few days without problems:

1. On the **new** VM's **Snapshots** tab, select **Flatten** and wait for it to finish. It gives the copy its own data. The VM keeps running.
2. On the **original** VM's **Snapshots** tab, delete its snapshots (Admin or higher). Do this before deleting the VM, or the delete can fail.
3. Delete the original (Admin or higher).
4. If it had block volumes, they're detached and kept. Delete them once you're sure the new VM has the data.

## Only need more disk space?

You don't need a larger VM. Add a [block volume](/guides/volumes/), or grow one you already have.
