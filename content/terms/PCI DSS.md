---
description: The security standard any organisation handling payment card data must meet.
section: compliance
references:
  - name: PCI Security Standards Council
    url: https://www.pcisecuritystandards.org/
---

PCI DSS (Payment Card Industry Data Security Standard) is the security standard that any organisation storing, processing or transmitting payment card data must meet.

**How it works.** The standard is maintained by the PCI Security Standards Council and sets technical and operational requirements: secure network configuration, protection of cardholder data, access control, monitoring and testing. The current major version is 4.0, published in 2022. Compliance is contractual rather than legal — card brands require it — but for a merchant or service provider it is effectively mandatory.

**What it looks like in practice.** A client asks for a [penetration test](./Vulnerability%20assessment%20vs%20penetration%20test.md) specifically because PCI requires regular testing of systems in the cardholder data environment. The [scope](./Scope.md) of that test — exactly which systems touch card data — is the first thing to pin down, and the [report](./Reporting.md) becomes evidence of compliance.

**What to do about it.** For a tester, PCI means understanding scope precisely: systems that touch card data have testing obligations that others do not. Date the version, since 4.0 changed a number of requirements from 3.2.1.

_Usage:_
- **Pentester:** "PCI requires quarterly external scans and an annual pentest on the cardholder environment."
- **Client:** "So this test isn't optional — it's part of staying able to take cards at all?"
