---
description: Raising your access from a limited account to a more privileged one.
section: pentest-method
---

Privilege escalation is the technique of raising your access from a limited account to a more privileged one — from a normal user to an administrator, or from one system to wider control.

**How it works.** After [exploitation](./Exploitation.md) gives a foothold, that foothold is usually low-privileged. Escalation finds a way to move upward: a misconfigured permission, a vulnerable service running as a higher user, a readable credential, or a kernel or software flaw. The same idea applies in [Active Directory](./Active%20Directory.md) environments, where one compromised account can be leveraged into higher roles.

**What it looks like in practice.** A tester lands a shell as a standard user, then finds a scheduled task or a service they can abuse to run commands as the system account. Each step upward is recorded as evidence, because the difference between "we got a foothold" and "we got domain admin" is the difference between a medium and a critical finding in the [report](./Reporting.md).

**What to do about it.** Treat escalation as a chain of small misconfigurations rather than one big bug, and fix the whole chain. Defenders should assume a low-privileged account will be compromised and ask what that account could reach next.

_Usage:_
- **Pentester:** "The web shell was low-privileged, but a misconfigured service let us run as SYSTEM."
- **Client:** "So the real finding isn't the initial bug — it's the path from user to admin?"
