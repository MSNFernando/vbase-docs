---
title: Trust the console's certificate
description: Stop the browser's "not secure" warning by trusting a vBase server's certificate on your computer.
sidebar:
  order: 4
---

Each vBase server makes its own HTTPS certificate when it's set up. It isn't issued by a public certificate authority, so browsers warn ("Your connection is not private", "Not secure") until your computer trusts it. Trusting it removes the warning and, more importantly, lets your browser tell you if something else ever answers at that address.

:::note[One certificate per server]
Each server has its own certificate, valid for 10 years. It names the server's hostname and the addresses it had when it was made. Changing the server's hostname or address makes a new one, which you trust again.
:::

## 1. Get the certificate, and check it's the right one

Download it from the server. On your computer, with `10.250.0.10` replaced by the server's address:

```sh
openssl s_client -connect 10.250.0.10:443 </dev/null 2>/dev/null | openssl x509 -out vbase.crt
openssl x509 -in vbase.crt -noout -fingerprint -sha256
```

(Or in the browser: open the console, click the warning in the address bar, view the certificate and export it.)

Then compare the fingerprint with the one the server itself has. On the server's screen press **F11**, sign in as `vbase` and run:

```sh
sudo openssl x509 -in /etc/vbase/tls/vbase.crt -noout -fingerprint -sha256
```

:::caution
Trust it only if the two fingerprints match. If they don't, something between you and the server answered instead: don't continue.
:::

## 2. Trust it

### Windows (Edge, Chrome)

1. Double-click `vbase.crt` › **Install Certificate**.
2. Choose **Local Machine** (or Current User), then **Place all certificates in the following store** › **Trusted Root Certification Authorities**.
3. Finish, and restart the browser.

From an administrator command prompt instead: `certutil -addstore -f Root vbase.crt`. To trust it on many computers, use Group Policy: *Computer Configuration › Windows Settings › Security Settings › Public Key Policies › Trusted Root Certification Authorities*.

### macOS (Safari, Chrome, Edge)

```sh
sudo security add-trusted-cert -d -r trustRoot -k /Library/Keychains/System.keychain vbase.crt
```

Or open it in **Keychain Access**, add it to the **System** keychain, open it and set **When using this certificate** to **Always Trust**.

### Linux (system tools and Chrome)

Ubuntu and Debian:

```sh
sudo cp vbase.crt /usr/local/share/ca-certificates/vbase-node-01.crt
sudo update-ca-certificates
```

Chrome and Chromium on Linux keep their own list:

```sh
certutil -d sql:$HOME/.pki/nssdb -A -t "C,," -n "vBase vbase-node-01" -i vbase.crt
```

(`certutil` is in the `libnss3-tools` package.)

### Firefox (any system)

Firefox doesn't accept this kind of certificate as an authority. Instead, open the console, choose **Advanced** › **Accept the Risk and Continue**: Firefox remembers the exception for this server. Check the fingerprint first (**Advanced** › **View Certificate**).

## Coming

Two things will make this easier: certificates for every server issued by **one vBase certificate authority** (trust it once, for every server), and **your own certificate** (from your company's authority, or a public one for a real domain name).
