# HubSpot Implementation Sandbox — Build Log

**Status:** in progress · **Last updated:** 2026-12-15
**Environment:** HubSpot developer test account, EU data centre
**Portal ID:** `PORTAL_ID` — kept out of this public repo; it is recorded in the private copy of this log

Working record of the build behind the case study
[End-to-End SaaS Onboarding & Support Ticketing Pipeline](../../pages/hubspot.html).
Each section lists what was actually configured, using the exact labels and internal
names that exist in the portal. Sections marked **not started** have not been built yet.

| Phase | State |
| --- | --- |
| 1. Account & region | done |
| 2. Users | done |
| 3. Custom properties | done |
| 4. Pipeline & stages | not started |
| 5. Workflows | not started |
| 6. Test records | not started |
| 7. Verification | not started |

---

## 1. Account & region — done

| Item | Value |
| --- | --- |
| Account type | Developer test account (free, includes a 90-day trial of enterprise features; renewable) |
| Data centre | **EU** (`app-eu1.hubspot.com`) |
| Timezone | `Europe/Amsterdam` |

Steps as run:

1. Created the developer test account from **Development → Testing → Test Accounts**.
2. Confirmed the account was provisioned in the **EU** data centre before creating any records.
3. Set company details and timezone in **Settings → Account Defaults**.

Why the region came first: a portal's data centre cannot be changed after provisioning,
and the scenario is a Dutch/EU services business, so EU residency is a requirement
rather than a preference.

---

## 2. Users — done

**Settings → Users & Teams**

| User | Address | Seat | Purpose |
| --- | --- | --- | --- |
| Admin | connor.e.mcclanahan@gmail.com | Super Admin | Builds and tests the pipeline |
| Client test user | connor.e.mcclanahan+client@gmail.com | GTM seat, default permissions | Recipient for client-facing workflow email |

Notes:

- The client address is a plus-alias of the admin mailbox, so both inboxes are controllable without involving a real client.
- Developer test accounts only deliver marketing email to addresses that are users of the account. That constraint is why the "client" holds a seat.
- The invite was accepted in a private browser window and the user was confirmed **Active** before email was tested against it.

---

## 3. Custom properties — done

### Ticket properties

**Settings → Properties → Ticket properties**, property group `Ticket information`:

| Label | Internal name | Field type | Configuration |
| --- | --- | --- | --- |
| Onboarding Tier | `onboarding_tier` | Dropdown select | Options `Standard`, `Enterprise` (Enterprise second, no default value) |
| Technical Environment Ready | `technical_environment_ready` | Single checkbox | — |
| Target Go-Live Date | `target_go_live_date` | Date picker | — |
| Blocker / Escalation Reason | `blocker_escalation_reason` | Multi-line text | — |

### Contact and Company properties

| Object | Label | Internal name | Field type | Options |
| --- | --- | --- | --- | --- |
| Contact | Customer Status | `customer_status` | Dropdown select | `Prospect`, `Onboarding`, `Active / Onboarded`, `Churned` |
| Company | Customer Status | `customer_status` | Dropdown select | `Prospect`, `Onboarding`, `Active / Onboarded`, `Churned` |

Internal names are permanent, and the case study's data-model table publishes them.

---

## 4. Pipeline & stages — not started

**Data Management → Data Model → Tickets → Pipelines**

- [ ] Create pipeline **Client Onboarding**
- [ ] Add stages in order: `New / Intake` → `Discovery & Kickoff Scheduled` →
      `Configuration & Data Migration` → `Waiting on Client / Blocked` →
      `User Acceptance Testing (UAT)` → `Completed / Live` (closed stage)
- [ ] Conditional stage properties (per stage, hover the *Conditional logic rules* column → Add rule):
  - `New / Intake` → `onboarding_tier` required
  - `Waiting on Client / Blocked` → `blocker_escalation_reason` required
  - `Completed / Live` → `target_go_live_date` and `technical_environment_ready` required
- [ ] Optional hardening: pipeline rules → restrict skipping stages, restrict moving backwards

Things to keep straight while building:

- Stage properties apply to the **stage a record moves into**, and they are **not cumulative**:
  skipping a stage skips that stage's rules, but the destination stage still enforces its own.
- Required-on-stage is native at Professional tier. A field that is required *only when
  another field has a value* needs Enterprise/Operations-Hub logic and is out of scope here.
- Pipeline rules can be bypassed by workflows, the API and super admins. The enforcement
  story is the stage properties, not the rules.

---

## 5. Workflows — not started

**Automation → Workflows**, object type **Ticket**. Re-enrollment off on all three.

- [ ] **WF1 Triage & SLA kickoff** — trigger: ticket created in Client Onboarding;
      branch on `onboarding_tier`.
      Enterprise → senior rotation owner, High priority, same-day kickoff task.
      Standard → general queue, Medium priority, scheduling email.
- [ ] **WF2 Stale blocker escalation** — trigger: stage = `Waiting on Client / Blocked`;
      delay 3 days (test with 1 minute first, then lengthen); reminder to the contact
      quoting `blocker_escalation_reason`, plus an internal alert to the ticket owner.
- [ ] **WF3 Completion & handover** — trigger: stage = `Completed / Live` and status closed;
      Edit record on the associated **Contact** and **Company** → `customer_status` =
      `Active / Onboarded`; completion summary email; 30-day check-in task.
- [ ] **WF4 Reopen guard** (optional) — a reopened ticket returns to Blocked without
      re-sending the handover or overwriting `target_go_live_date`.

Notes:

- Task due dates are day-granular. The 4-hour kickoff is expressed as a same-day task at
  High priority, not a native SLA clock; the runbook says so rather than implying otherwise.
- `Edit record` can update associated records, but the association has to exist first.
- WF3 is scoped to the stage change rather than "status is closed", which is what keeps a
  reopened-and-reclosed ticket out of the handover branch.

---

## 6. Test records — not started

| # | Company | Tier | Stage | Purpose |
| --- | --- | --- | --- | --- |
| 1 | Acme | Enterprise | New / Intake | Enterprise triage branch |
| 2 | Northwind | Standard | New / Intake | Standard triage branch |
| 3 | Contoso | Enterprise | Discovery | 4h kickoff task present |
| 4 | Fabrikam | Enterprise | Configuration | Migration in flight |
| 5 | Initech | Standard | Configuration | Migration in flight |
| 6 | Umbrella | Standard | Blocked | SSO blocker, stale escalation |
| 7 | Globex | Standard | UAT | Sign-off step |
| 8 | Vandelay | Enterprise | Completed | Handover ran, records updated |

---

## 7. Verification — not started

- [ ] Standard ticket created → Medium priority + scheduling email, one enrolment
- [ ] Enterprise ticket created → High priority + same-day kickoff task
- [ ] Move to Blocked without `blocker_escalation_reason` → refused by the required property
- [ ] Move to Completed without go-live date → refused; then allowed once both fields are set
- [ ] Blocked ticket + short delay → reminder and internal alert fire once
- [ ] Close a ticket → Contact and Company both read `Active / Onboarded`; 30-day task exists
- [ ] Reopen that ticket → no second handover, `target_go_live_date` unchanged
- [ ] Edit a stage twice on one ticket → enrolment count still 1 in the execution history

---

## Change log

**2026-12-15** — EU developer test account provisioned; admin and client test users added
(plus-alias, GTM seat, confirmed Active); four ticket properties and the Contact/Company
`customer_status` property created with final internal names.
