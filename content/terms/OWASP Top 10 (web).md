---
description: A list of the ten most critical web application security risks, maintained by OWASP.
section: attack-techniques
references:
  - name: OWASP Top 10
    url: https://owasp.org/Top10/
labs:
  - name: PortSwigger Web Security Academy
    url: https://portswigger.net/web-security
---

The OWASP Top 10 (web) is a list of the ten most critical security risks to web applications, maintained by the Open Worldwide Application Security Project and used everywhere as a starting point for web security.

**How it works.** The list is compiled from community data and periodically updated — the 2021 edition is the current widely-used one, dated here because it changes. It ranks broad risk categories rather than specific bugs: broken access control, cryptographic failures, [injection](./Injection.md), insecure design, misconfiguration, and others. It is an awareness and prioritisation aid, not a complete checklist. Its AI counterpart is the [OWASP Top 10 for LLM Applications](./OWASP%20Top%2010%20for%20LLM%20Applications.md).

**What it looks like in practice.** A web pentest is often organised around the list: check [broken access control](./Broken%20access%20control.md) first, then injection, and so on. Findings in the [report](./Reporting.md) are mapped to entries so a client can see which categories they hit and what to fix first.

**What to do about it.** Use it to structure testing and conversations, then go deeper than the list — the ten items are a floor, not the whole picture. Confirm details against the current edition before relying on it.

_Usage:_
- **Pentester:** "Most of our findings map to A01 and A03 — broken access control and injection."
- **Client:** "So it gives us a shared language for where the risk is concentrated?"
