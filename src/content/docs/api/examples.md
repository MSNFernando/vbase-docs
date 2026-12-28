---
title: API examples
description: curl examples for the common jobs, from listing VMs to publishing a web app.
---

These assume a token in `VBASE_TOKEN` with the Operator role ([how](/api/overview/#sign-in-with-a-token)). Replace values in capitals with IDs from earlier answers.

```sh
export VBASE_URL="https://<your console>"
call() { curl -sS -H "Authorization: Bearer $VBASE_TOKEN" -H "Content-Type: application/json" "$@"; }

call "$VBASE_URL/api/v1/me"
T="$VBASE_URL/api/v1/tenants/TENANT_ID"
```

## Look around

```sh
call "$T/vms"
call "$T/vpcs"
call "$T/images"           # launch only those with status READY
call "$T/instance-types"
```

## Make a network

```sh
call "$T/vpcs" -d '{"name": "demo", "cidr": "10.0.0.0/16"}'
call "$T/vpcs/VPC_ID/subnets" -d '{"name": "web", "cidr": "10.0.1.0/24", "kind": "public"}'
```

## Launch a VM

```sh
call "$T/vms" -d "{
  \"name\": \"web-01\",
  \"imageId\": \"IMAGE_ID\",
  \"instanceType\": \"t3.micro\",
  \"subnetId\": \"SUBNET_ID\",
  \"sshPublicKey\": \"$(cat ~/.ssh/id_ed25519.pub)\"
}"

call "$T/jobs/JOB_ID"      # until SUCCEEDED
```

## Stop and start

```sh
call -X POST "$T/vms/VM_ID/stop"
call -X POST "$T/vms/VM_ID/start"
```

## Snapshot before a change

```sh
call "$T/vms/VM_ID/snapshots" -d '{"name": "before-upgrade"}'
```

## Add a volume

```sh
call "$T/volumes" -d '{"name": "app-data", "sizeGib": 50}'
call "$T/volumes/VOLUME_ID/attach" -d '{"vmId": "VM_ID"}'
```

## Publish a web app

```sh
call "$T/web-routes" -d '{"domain": "app.example.nz", "vmId": "VM_ID", "port": 80}'
call "$T/web-routes"       # certificate, DNS and health
```

## Open SSH to one address

```sh
call "$T/public-access/port-forwards" \
  -d '{"vmId": "VM_ID", "protocol": "tcp", "vmPort": 22, "publicPort": 2222, "sources": ["203.0.113.7/32"]}'
```

## Make a database

Needs the Admin role. The password is in this answer **only**, so save the output to a file only you can read.

```sh
(umask 077; call "$T/databases" -d '{"name": "app-db", "subnetId": "SUBNET_ID", "databaseName": "app"}' > database.json)
```

## Make a bucket

```sh
call "$T/buckets" -d '{"name": "example-uploads"}'
```
