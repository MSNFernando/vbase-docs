---
title: Put a web app online
description: From an empty tenancy to a web server on HTTPS at your own domain.
---

In this walk-through you make a network, start a Linux VM, connect to it, install a web server and publish it at `https://app.example.nz`. Use your own domain where you see `example.nz`.

**You need:**

- the **Operator** [role](/guides/people/) or higher in your tenancy;
- a terminal with `ssh` on your computer (macOS, Linux, or Windows 10 and later);
- a domain whose DNS records you can edit.

## 1. Make a network

1. **Networking › VPCs › Create VPC**. Name it `demo`, with the IPv4 range `10.0.0.0/16`, and select **Create VPC**. If the range is refused, keep the free one vStrata suggests and adjust the subnet below to match.
2. Open the VPC and select **Create subnet**. Name it `web`, range `10.0.1.0/24`, type **Public**, and select **Create subnet**.

A public subnet lets the VM reach the internet, to download software. It doesn't let the internet in.

## 2. Make an SSH key

An SSH key is how you prove who you are to a Linux VM. There's no password.

1. **Security › SSH keys › Add a key**.
2. Choose **Create a key pair**, name it `demo-key`, keep the type Ed25519, and select **Create key pair**.
3. **Download the private key now.** vBase never has it, so it can't show it again.

Already have a key? Choose **Upload a public key** instead and paste your `.pub` file.

## 3. Launch a VM

1. **Compute › Virtual Machines › Launch VM**.
2. Work through the steps with **Next**:

| Step | Choose |
|---|---|
| Name | `web-01` |
| Image | Ubuntu 24.04 LTS |
| Instance type | `t3.micro` |
| Storage | leave as it is |
| Network | the `web` subnet in `demo`, with the `default` firewall |
| Access | tick `demo-key` |
| Software | nothing to choose for Linux |

3. Check the **Review** step and select **Launch VM**. Wait until the VM shows as running.

## 4. Connect to it

The VM only has a private address. Open one port to it, for your own computer only.

1. **Networking › Public access › Add public access**, then choose **A single port**.
2. Choose VM `web-01`, protocol **TCP**, **Port on the VM** `22`, and a **Public port** such as `2222`.
3. Under **Who can reach it**, choose **Only these addresses** and enter your own public IP address (search the web for "what is my IP").
4. Select **Open port 2222**. It can take up to a minute.

The list shows the shared address and port. Connect with them:

```sh
chmod 600 ~/Downloads/demo-key      # macOS and Linux; use the file name you downloaded
ssh -i ~/Downloads/demo-key -p 2222 ubuntu@<shared address>
```

`ubuntu` is the login name for Ubuntu images.

## 5. Install a web server

On the VM:

```sh
sudo apt update
sudo apt install -y nginx
curl -I http://localhost
```

`200 OK` means it's working.

## 6. Check the firewall

Open the VM's **Firewall** tab. The `default` firewall lets in only other members of that firewall, and opening port 2222 added a rule for SSH from your address. See [Firewalls](/use/firewalls/).

You don't need to open port 80. Publishing in the next step opens it to vBase's web edge, and to nothing else.

## 7. Publish it at your domain

1. **Networking › Web publishing › Publish a web app**. The form shows the public address your domain must point at.
2. At your DNS provider, add an **A record** for `app.example.nz` with that address. If your provider offers to proxy the record, turn that off.
3. In the form, set **Domain** `app.example.nz`, leave **Path** empty, choose VM `web-01`, set **Port** `80`, and select **Publish**.

The list shows **Waiting for DNS**, then **Getting certificate**, then **Issued**. Open `https://app.example.nz`: you should see the nginx welcome page.

## 8. Tidy up

- Keep the SSH forward only while you need it: **Public access › Manage › Close this port…**.
- To remove the whole demo (deleting needs the **Admin** role): stop publishing the app, delete the VM, then the subnet, then the VPC.

## Next

- [Add a disk](/guides/volumes/) for your data.
- [Take daily snapshots](/guides/backups/).
- [Add a database](/use/databases/) in a private subnet.
- [Invite your team](/guides/people/).
