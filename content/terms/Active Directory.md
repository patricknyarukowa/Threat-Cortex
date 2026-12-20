---
description: Microsoft's directory service that governs users, machines and policies in most Windows networks.
section: attack-techniques
labs:
  - name: TryHackMe — Attacktive Directory
    url: https://tryhackme.com/room/attacktivedirectory
---

Active Directory (AD) is Microsoft's directory service that centralises the management of users, computers, groups and policies in most Windows enterprise networks — and therefore the primary target of many attacks.

**How it works.** AD stores accounts and their relationships, handles authentication (often via Kerberos), and applies policy across the estate. Because one AD governs an entire organisation, a foothold in it is a foothold everywhere. Attackers focus on it to [escalate privileges](./Privilege%20escalation.md), harvest credentials, and move [laterally](./Lateral%20movement.md) toward the most valuable accounts, such as domain administrators.

**What it looks like in practice.** A tester compromises one workstation, then uses AD-specific techniques — [Kerberoasting](./Kerberoasting.md), [password attacks](./Password%20attacks.md), abusing group memberships — to work toward domain dominance. The path is often a chain of small misconfigurations rather than one exploit, which is why AD testing is its own discipline.

**What to do about it.** Harden the directory itself: least-privilege groups, strong service-account passwords, monitoring of authentication, and regular review of who holds administrative rights. Assume a single workstation will be compromised and design AD so that breach does not become domain-wide.

_Usage:_
- **Pentester:** "One phishing foothold plus a misconfigured group got us to domain admin in a few hours."
- **Client:** "So AD is the thing we most need to lock down, because everything hangs off it?"
