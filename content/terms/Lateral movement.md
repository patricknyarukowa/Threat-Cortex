---
description: Moving from one compromised system to others across a network.
section: attack-techniques
references:
  - name: MITRE ATT&CK
    url: https://attack.mitre.org/
---

Lateral movement is the technique of moving from one compromised system to others within a network, using legitimate credentials and tools so the activity blends in with normal use.

**How it works.** After gaining a foothold and performing [post-exploitation](./Post-exploitation.md), an attacker uses harvested credentials, shared sessions or network services to reach other machines. In [Active Directory](./Active%20Directory.md) environments this often rides on normal authentication, which is why it is hard to spot: the attacker is logging in with valid accounts, just in the wrong place at the wrong time.

**What it looks like in practice.** A tester compromises a workstation, finds a cached credential, and uses it to reach a file server, then a domain controller — one hop at a time. Each hop is recorded, because the full chain is what demonstrates impact in the [report](./Reporting.md). It is the bridge between a single foothold and [persistence](./Persistence.md) across the estate.

**What to do about it.** Limit which accounts can log in where, segment the network, and watch for authentication anomalies — a service account logging into a workstation, or one account appearing across many hosts. Movement is easiest to stop early, before the attacker maps the whole network.

_Usage:_
- **Pentester:** "From the HR machine we moved to the finance server using a shared local admin account."
- **Client:** "So it wasn't one breach — it was a tour of the network using our own accounts?"
