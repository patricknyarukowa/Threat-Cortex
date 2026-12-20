---
description: A voluntary cybersecurity framework of six functions for managing and reducing risk.
section: compliance
references:
  - name: NIST Cybersecurity Framework
    url: https://www.nist.gov/cyberframework
---

The NIST Cybersecurity Framework (CSF) is a voluntary framework that helps organisations manage and reduce cybersecurity risk, organised into a small set of high-level functions.

**How it works.** The framework describes outcomes rather than technologies. Version 2.0, published in February 2024, organises those outcomes into six functions: Govern, Identify, Protect, Detect, Respond and Recover — adding "Govern" to the earlier five. Because it is function-based and vendor-neutral, it works for organisations of any size and pairs naturally with standards such as [ISO/IEC 27001](./ISO-IEC%2027001.md).

**What it looks like in practice.** An organisation maps its security programme against the six functions to find gaps — say, strong Protect controls but weak Detect. For a tester, the framework is a useful way to frame a [report](./Reporting.md): findings can be placed in the function they undermine, which helps a client see the whole picture rather than a list of bugs.

**What to do about it.** Use the CSF as a common language for talking about cyber risk across teams and vendors, and check the current version before relying on its details — 2.0 superseded the 1.1 edition.

_Usage:_
- **Pentester:** "Most of your spending is on Protect; your Detect and Respond functions are the ones that need attention."
- **Client:** "So it shows us our balance across the whole lifecycle, not just one area?"
