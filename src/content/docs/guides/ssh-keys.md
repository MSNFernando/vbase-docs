---
title: SSH keys
description: Make or upload SSH keys, and add or remove them on Linux VMs.
---

Linux VMs don't use passwords for SSH. You keep a **private key** on your computer, and the VM holds the matching **public key**. Never send anyone your private key.

## Add a key

**Security › SSH keys › Add a key** (Operator or higher), then either:

- **Create a key pair:** your browser makes it. vBase saves only the public key, and you download the private key (OpenSSH, or `.ppk` for PuTTY). This is the only chance to download it. Ed25519 is the best choice; RSA 4096 is there for older tools.
- **Upload a public key:** paste it or choose your `.pub` file. Ed25519, ECDSA or RSA of 2048 bits or more. To make one on your computer: `ssh-keygen -t ed25519`.

Saved keys can be picked when you launch a VM.

## Change the keys on a running VM

Open the VM's **Access** tab. The VM must be running with the QEMU guest agent, because vBase reads and writes `~/.ssh/authorized_keys` through it.

- **Add a key:** pick a saved key or paste one.
- **Remove:** new logins with that key stop at once. Sessions already open carry on until they close.

Keys marked **Added on the VM** were put there by hand, not by the console. They work the same.

Deleting a saved key under **Security › SSH keys** doesn't remove it from VMs that already have it. Remove it on each VM's **Access** tab.

While a VM holds [secrets](/use/secrets/#while-a-vm-holds-secrets), only a signed-in admin can change its keys.

## When someone leaves

Remove their key from each VM, and [remove them from the tenancy](/guides/people/#remove-someone). Removing a person doesn't touch the keys on your VMs.

## Windows

Windows VMs use the Administrator password you set at launch, with Remote Desktop or the console.
