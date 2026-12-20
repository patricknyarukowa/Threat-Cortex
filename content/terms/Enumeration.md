---
description: Actively probing a target to map services, users and other footholds for an attack.
section: pentest-method
---

Enumeration is the phase of actively probing a target to map what it runs — services, versions, users, shares and other footholds — turning the broad picture from [reconnaissance](./Reconnaissance.md) into specific, attackable detail.

**How it works.** Where reconnaissance gathers context, enumeration asks the target directly: which ports are open, what software answers on them, which usernames exist, which directories or shares are exposed. This is where a tester discovers the concrete weaknesses that later become [exploitation](./Exploitation.md) opportunities, and it is the phase that a [vulnerability assessment](./Vulnerability%20assessment%20vs%20penetration%20test.md) leans on most heavily.

**What it looks like in practice.** A tester confirms a web server is running an outdated version with a known issue, or that an account-lockout message reveals whether a username exists. Each small finding narrows the path to a real weakness. All of it must happen inside the agreed [scope](./Scope.md) — enumeration is active, so it needs authorisation.

**What to do about it.** Be systematic and keep notes: enumeration is about completeness, and a missed service or user is a missed route in. Many labs, such as those on TryHackMe, build this muscle with guided rooms on port and service discovery.

_Usage:_
- **Pentester:** "Enumeration found an old SMB share with anonymous access — that became our way in."
- **Client:** "So the details you map here are what the exploit phase later depends on?"
