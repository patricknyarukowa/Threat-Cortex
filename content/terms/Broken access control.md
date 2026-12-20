---
description: When an app lets users reach functions or data they should not have permission to.
section: attack-techniques
references:
  - name: "OWASP Top 10: A01 Broken Access Control"
    url: https://owasp.org/Top10/A01_2021-Broken_Access_Control/
labs:
  - name: PortSwigger Web Security Academy
    url: https://portswigger.net/web-security
---

Broken access control is the failure of an application to enforce what each user is allowed to do, letting a user reach functions or data they should not have access to.

**How it works.** An application decides what a user may see and do based on their role and identity. Access control breaks when that decision is missing, inconsistent, or easy to bypass — for example, when a user can change an ID in a URL to view another user's record, or reach an admin function by guessing its path. It is the top risk in the [OWASP Top 10 (web)](./OWASP%20Top%2010%20%28web%29.md), and its network-adjacent cousin is [privilege escalation](./Privilege%20escalation.md).

**What it looks like in practice.** A tester logs in as a normal user and finds they can call an administrative API endpoint directly, or read another user's data by modifying a parameter. The symptom is ordinary users doing privileged things without any exploit — just by asking.

**What to do about it.** Enforce access control on the server for every request, deny by default, and test it systematically. Access control is a logic flaw, so scanners miss it more often than not; it needs manual, adversarial testing inside the agreed [rules of engagement](./Rules%20of%20engagement.md).

_Usage:_
- **Pentester:** "Changing the order ID let me read another customer's invoice — the app never checked ownership."
- **Client:** "So the control isn't missing a patch, it was never enforced in the first place?"
