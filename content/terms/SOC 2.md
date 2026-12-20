---
description: An attestation report on an organisation's controls for security, availability and privacy.
section: compliance
references:
  - name: AICPA System and Organization Controls
    url: https://www.aicpa-cima.com/
---

SOC 2 is a type of attestation report, based on AICPA standards, in which an independent auditor opines on an organisation's controls relevant to security, availability, processing integrity, confidentiality and privacy.

**How it works.** SOC 2 is built around the Trust Services Criteria. An organisation defines its system and its commitments, then the auditor tests whether the controls that support those commitments are suitably designed and operating effectively. Unlike a certification with a pass mark, SOC 2 produces an auditor's report — Type I on a point in time, Type II over a period — that customers read to judge risk.

**What it looks like in practice.** A software vendor is asked for its SOC 2 report before a deal closes, because the buyer wants assurance about how the vendor protects data. It overlaps with but is distinct from [ISO/IEC 27001](./ISO-IEC%2027001.md), which certifies a management system, and its auditor's report is a different deliverable from a security-test [report](./Reporting.md).

**What to do about it.** Treat SOC 2 as a customer-assurance artefact rather than a security programme. The controls it reports on are real, but the report is a snapshot — keep testing and improving regardless of what the last audit said.

_Usage:_
- **Pentester:** "Your SOC 2 covers availability controls, but that's separate from the application security we're testing now."
- **Client:** "So SOC 2 is what we show customers, not a substitute for a pentest?"
