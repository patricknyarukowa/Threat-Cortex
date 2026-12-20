---
description: The written deliverable that documents what was tested, found and how to fix it.
section: pentest-method
---

Reporting is the written deliverable of a security test — the document that records what was tested, what was found, and how to fix it, in language the people paying for it can act on.

**How it works.** A report turns the technical work of [exploitation](./Exploitation.md) and [post-exploitation](./Post-exploitation.md) into a structured narrative: an executive summary for decision-makers, the agreed [scope](./Scope.md) and [rules of engagement](./Rules%20of%20engagement.md), a list of findings ranked by severity (often using [CVSS](./CVSS.md)), and clear remediation steps with evidence for each. The report is the deliverable that makes the test useful.

**What it looks like in practice.** A tester writes findings that name the weakness, show the evidence, state the business impact in plain terms, and give a concrete fix. A report full of raw tool output is less useful than one a developer or a board can read and act on.

**What to do about it.** Write for the audience — executives read the summary, engineers read the technical detail — and make every finding reproducible and fixable. Handle the report itself as sensitive material, since it documents weaknesses in the client's systems.

_Usage:_
- **Pentester:** "I've written each finding with the evidence, the impact in plain language, and a specific remediation."
- **Client:** "That's what we need — something we can hand to the developers to actually fix."
