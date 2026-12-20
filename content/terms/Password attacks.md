---
description: Techniques for guessing, cracking or capturing credentials.
section: attack-techniques
---

Password attacks are the family of techniques for obtaining credentials by guessing, cracking, or capturing them — often the fastest way into a system, because people reuse and choose weak passwords.

**How it works.** The techniques span a spectrum. Guessing tries common or personalised passwords directly. Cracking takes captured password hashes and tries to recover the plaintext offline, using wordlists and rules. Capturing intercepts credentials in transit or tricks users into revealing them. Each targets the weakest part of most systems: the human-selected secret.

**What it looks like in practice.** In an [Active Directory](./Active%20Directory.md) environment, a tester obtains password hashes and cracks them offline, or sprays a small number of common passwords against many accounts to avoid lockouts. Recovered credentials then enable [lateral movement](./Lateral%20movement.md). The tell-tale sign for defenders is unusual login patterns — many accounts hit by one password, or logins from odd places.

**What to do about it.** Enforce length over complexity, block breached passwords, require multi-factor authentication, and monitor for spraying and cracking indicators. For a tester, password attacks are only legitimate against systems inside the agreed [scope](./Scope.md).

_Usage:_
- **Pentester:** "A low-and-slow spray with 'Winter2025!' opened three accounts we then used to move around."
- **Client:** "So the entry wasn't a bug — it was one predictable password reused by staff?"
