---
description: Requesting and cracking service-account tickets from Active Directory to recover their passwords.
section: attack-techniques
references:
  - name: MITRE ATT&CK
    url: https://attack.mitre.org/
---

Kerberoasting is an [Active Directory](./Active%20Directory.md) attack that requests tickets for service accounts and then cracks them offline to recover those accounts' passwords.

**How it works.** In AD, services are associated with service accounts, and a normal domain user can request a ticket for any service. That ticket is encrypted with the service account's password. A tester collects these tickets and cracks them offline — a form of [password attack](./Password%20attacks.md) where the guesswork happens away from the target and never triggers account lockout. The risk is highest for service accounts with weak passwords, which is common because they are set up once and rarely changed.

**What it looks like in practice.** A tester obtains tickets for several service accounts, cracks one with a weak password, and now holds a valid account that may have elevated rights — a stepping stone to [lateral movement](./Lateral%20movement.md) or [privilege escalation](./Privilege%20escalation.md). For defenders, the indicator is unusual ticket-requesting activity, which can be logged and alerted on.

**What to do about it.** Give service accounts long, random passwords and rotate them, and monitor for abnormal ticket requests. The defence is mostly hygiene: Kerberoasting works because service-account passwords are weak enough to crack.

_Usage:_
- **Pentester:** "We Kerberoasted the domain and cracked a service account that had been 'Temp1234' for years."
- **Client:** "So those forgotten service accounts are quietly holding the door open?"
