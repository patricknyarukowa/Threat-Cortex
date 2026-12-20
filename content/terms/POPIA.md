---
description: South Africa's data protection law governing how personal information is collected and used.
section: compliance
references:
  - name: Information Regulator South Africa
    url: https://inforegulator.org.za/
---

POPIA, the Protection of Personal Information Act (Act 4 of 2013), is South Africa's data protection law, governing how organisations collect, use, store and share personal information.

**How it works.** POPIA sets out conditions for lawful processing: information must be collected for a defined purpose, with consent or another lawful basis, kept secure, and not retained longer than needed. It also gives people rights over their information and requires organisations to report data breaches. Enforcement powers sit with the Information Regulator, and the Act became fully enforceable on 1 July 2021 after a grace period — the dates matter, so treat this as a versioned fact to confirm.

**What it looks like in practice.** For a security tester, POPIA appears in two places. First, handling personal information during a test — which the tester may see in databases, logs or emails — comes with obligations. Second, an AI system that leaks personal data, through [sensitive information disclosure](./Sensitive%20information%20disclosure.md) or a poor retrieval pipeline, may be a POPIA breach for the organisation that built it.

**What to do about it.** Treat personal information you encounter during testing as sensitive, minimise what you collect, and understand that POPIA is one more reason [authorisation and legal limits](./Authorisation%20and%20legal%20limits%20of%20testing.md) matter before you touch a system.

_Usage:_
- **Pentester:** "We'll treat any personal data we see in the test as restricted and record how we handled it."
- **Client:** "So POPIA doesn't just bind us — it binds how you test us too?"
