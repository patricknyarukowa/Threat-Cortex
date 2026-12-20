---
description: A scoring system that rates a vulnerability's severity from 0 to 10.
section: pentest-method
references:
  - name: FIRST CVSS
    url: https://www.first.org/cvss/
---

CVSS (Common Vulnerability Scoring System) is a standard for rating the severity of a vulnerability on a 0-to-10 scale, giving organisations a shared way to talk about how bad a weakness is.

**How it works.** CVSS combines metrics into a score: how the vulnerability is exploited, how much privilege it needs, and what impact it has on confidentiality, integrity and availability. The result maps to severity bands — none, low, medium, high and critical. The current major version is 4.0, published in 2023, though 3.1 remains common in many tools and policies, so it is worth checking which version a score uses.

**What it looks like in practice.** A [report](./Reporting.md) lists a finding as "CVSS 9.8 — critical", so a client can triage it against a "CVSS 4.3 — medium" issue without reading the technical detail. CVSS describes inherent severity; it deliberately does not account for your environment, so a high score still needs a human to judge whether it is high risk for you.

**What to do about it.** Use CVSS as a common language and a triage aid, not a decision on its own. Pair it with business context, and always note which CVSS version produced the score.

_Usage:_
- **Pentester:** "This one scores 9.1 under CVSS, so it's the first thing to patch."
- **Client:** "And the 5.3 next to it means it matters, but with a lot more 'it depends'?"
