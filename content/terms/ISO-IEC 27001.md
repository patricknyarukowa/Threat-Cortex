---
description: The international standard for an information security management system.
section: compliance
title: ISO/IEC 27001
references:
  - name: ISO/IEC 27001
    url: https://www.iso.org/standard/27001
---

ISO/IEC 27001 is the international standard for an information security management system (ISMS) — a structured way for an organisation to manage the confidentiality, integrity and availability of its information.

**How it works.** The standard does not prescribe specific tools; it prescribes a management system. An organisation identifies its information risks, chooses controls to treat them, and then runs a cycle of review and improvement. Certification means an independent auditor has checked that the system exists and is being followed. The current version is 27001:2022, updated from the 2013 edition — version numbers matter, so date them.

**What it looks like in practice.** A company pursuing 27001 writes policies, runs risk assessments, and maps its controls to the standard's annex. For a tester, 27001 matters because a client may ask how a [report](./Reporting.md) or a finding maps to their controls, and because certification often drives the scope of an engagement.

**What to do about it.** Think of 27001 as the management layer that sits above technical fixes. It complements rather than replaces specific standards such as [ISO/IEC 42001](./ISO-IEC%2042001.md) for AI and the [NIST CSF](./NIST%20CSF%202.0.md) for cyber risk.

_Usage:_
- **Pentester:** "Your 27001 scope covers the core systems, so that's what we tested against."
- **Client:** "So the standard isn't a checklist of patches — it's the system for managing all of it?"
