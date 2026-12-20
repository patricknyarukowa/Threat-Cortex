---
description: European Union regulation that tiers AI systems by risk and sets obligations.
section: compliance
references:
  - name: "Regulation (EU) 2024/1689 (AI Act)"
    url: https://eur-lex.europa.eu/eli/reg/2024/1689/oj
---

The EU AI Act is a European Union regulation that governs artificial-intelligence systems by assigning them to risk categories and imposing obligations that scale with that risk.

**How it works.** The Act (Regulation (EU) 2024/1689) entered into force on 1 August 2024 and applies in stages. It prohibits a small set of unacceptable practices, tightly regulates high-risk systems (such as those in critical infrastructure or decisions about people), and sets lighter transparency duties for others, including general-purpose models. Because the application dates are staggered — prohibitions first, broader obligations later — any specific date should be confirmed against the current text.

**What it looks like in practice.** A company deploying a high-risk AI system must meet documentation, risk-management and oversight duties that echo the [NIST AI RMF](./NIST%20AI%20RMF.md) and the [ISO/IEC 42001](./ISO-IEC%2042001.md) management-system approach. For a tester, the Act is a reason to treat AI failures such as [sensitive information disclosure](./Sensitive%20information%20disclosure.md) as compliance issues, not just technical ones.

**What to do about it.** Understand which risk tier a system falls into, and check the phased dates against primary sources before relying on them.

_Usage:_
- **Pentester:** "Their AI falls into a high-risk category, so the Act's obligations apply — including the documentation we're reviewing."
- **Client:** "So AI risk isn't optional to manage once the Act's dates kick in?"
