---
title: Power and temperature
description: Watts, temperatures, fans and energy use for every host, and what it costs to run.
sidebar:
  order: 8
---

vBase records each host's temperatures, fans, power supplies and power draw once a minute. Platform admins see them in two places:

- **A host's page › Power and temperature**: current power and temperatures, a power chart (24 hours, 7 days, 30 days or 12 months), every temperature sensor with a small trend, fans and power supplies.
- **Platform › Power and temperature**: the whole site: totals, every host, energy per day for the last 30 days, and **Export CSV**.

## Where the numbers come from

- **Servers with a BMC** (IPMI, such as IBM's IMM or Dell's iDRAC): the power the supplies measure, plus temperatures, fans and supply health. Shown as **measured**.
- **Servers without one**: the processor's own energy counters. That leaves out disks, fans and the rest of the board, so it reads low; it's labelled **CPU only (estimate)**.
- Drive temperatures from [drive health](/operate/drive-health/).

A host without readings is offline, has no BMC and no processor counters, or needs updating.

## Electricity price and cost

**Power and temperature › Electricity price**: copy your plan from your power bill, and vBase estimates what each host and the whole site cost to run.

- **Anytime**: one price for every kWh, day or night.
- **Time of use**: peak and off-peak prices, and an optional shoulder, with separate hours for weekdays and for weekends and public holidays.
- A **daily fixed charge**, and whether your prices include GST.
- **Applies from**: a new price can start on a date. Earlier prices stay in the history, so past months keep the price they had.

Nothing is costed until you save a price. Costs then appear on the power page and in the CSV export.

## How energy is counted

kWh per host per day (New Zealand time), from the one-minute readings. A gap of more than 5 minutes (a host or its agent away) adds nothing, so a day with gaps can read low. One-minute readings are kept 7 days, 15-minute summaries 13 months, and daily totals for good.
