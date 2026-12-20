---
description: A knowledge base of real-world adversary tactics and techniques.
section: red-teaming
references:
  - name: MITRE ATT&CK
    url: https://attack.mitre.org/
---

MITRE ATT&CK is a knowledge base of the tactics, techniques and procedures that real-world adversaries use, organised so defenders and testers can talk about attacks in a shared language.

**How it works.** ATT&CK arranges attacks into tactics — the adversary's goal, such as "persistence" or "credential access" — each containing techniques — the specific ways that goal is achieved. Every technique links to real examples, detections and mitigations. It is the de facto standard for describing [TTPs](./TTPs.md) and the foundation of [adversary emulation](./Adversary%20emulation.md). Its machine-learning counterpart is [MITRE ATLAS](./MITRE%20ATLAS.md).

**What it looks like in practice.** A report says an attacker used a specific technique, and both the red team and the SOC immediately know what it means and where to look. A team building detections maps them against ATT&CK to find coverage gaps. It turns "we got hacked" into a precise, shared description of how.

**What to do about it.** Use ATT&CK as a vocabulary and a map, not a memorisation exercise. The matrix is large and changes, so treat it as a reference to consult when planning a test or reviewing a detection strategy.

_Usage:_
- **Pentester:** "I'll map our attack path to ATT&CK so your team can see exactly which techniques your detections missed."
- **Client:** "So it's a common language for describing attacks across our tools and vendors?"
