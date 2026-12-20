---
description: Keeping access to a compromised system so it survives restarts and logouts.
section: attack-techniques
references:
  - name: MITRE ATT&CK
    url: https://attack.mitre.org/
---

Persistence is the technique of maintaining access to a compromised system over time, so the attacker's foothold survives reboots, logouts and credential changes.

**How it works.** After [post-exploitation](./Post-exploitation.md), an attacker plants a way back in: a scheduled task, a service, a new account, or a modification that re-establishes access automatically. Persistence matters because an initial foothold is fragile — a reboot or a password reset can end it. A durable presence lets an attacker return at will, which is what turns a one-off intrusion into a long-term problem.

**What it looks like in practice.** A tester demonstrates persistence by planting a mechanism and confirming access survives a restart, then documents it in the [report](./Reporting.md) so the client understands the breach is not over just because the initial vector was closed. In [Active Directory](./Active%20Directory.md), persistence often targets the directory itself, such as a new administrative account hidden among many.

**What to do about it.** Look for the things an attacker must change to persist: new accounts, unexpected scheduled tasks and services, modified startup locations. Detection is hard, so prevention and logging matter more than a single scan.

_Usage:_
- **Pentester:** "We left a scheduled task that re-ran our access after reboot, to show the foothold would come back."
- **Client:** "So closing the initial hole isn't enough — we have to hunt for what was left behind?"
