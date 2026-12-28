---
title: Activity log
description: See who did what in your tenancy, and whether it worked.
---

vBase records what's done in your tenancy, by people and by API tokens.

- **Dashboard › Recent Activity:** the latest actions, who did them and the result. **Show all** opens the full list.
- **Recent tasks**, the bar at the bottom of the console: what's running or failed right now. Filter by **Running** or **Failed**.
- **A VM's Tasks tab:** everything done to that VM, including console use.

Actions by an API token show as the person's email with the token's name, such as `sam@example.nz (token ci-deploy)`. Give each script or agent its own token, so you can tell them apart.

Secrets have their own [audit log](/use/secrets/#audit-and-alerts).

With the API: `GET /api/v1/tenants/{tenantId}/activity` and `GET …/tasks`.
