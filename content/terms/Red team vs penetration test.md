---
description: "Two different goals: testing specific weaknesses versus testing your detection and response."
section: red-teaming
---

A red team and a penetration test are different engagements with different goals: a pentest finds and exploits specific weaknesses, while a red team tests whether the organisation can detect and respond to a realistic attack.

**How it works.** A penetration test is scoped and targeted — test these systems, find these weaknesses, report them. A red team operates more like a real adversary: it pursues an objective, such as "reach the finance data", using any realistic path, and it stays hidden while it works. The measure of success for a pentest is the list of findings; for a red team it is also whether the blue team saw anything. Both, of course, run under the same [rules of engagement](./Rules%20of%20engagement.md).

**What it looks like in practice.** A pentest reports ten vulnerabilities and how to fix them. A red team reports that it exfiltrated a target file over three weeks and was never detected. The two answer different questions, which is why a client should know which one they are buying.

**What to do about it.** Choose the engagement by the question you need answered: "where are our weaknesses?" versus "would we notice an attacker?". [Adversary emulation](./Adversary%20emulation.md) and [MITRE ATT&CK](./MITRE%20ATT%26CK.md) supply the structure for the red-team side.

_Usage:_
- **Pentester:** "A pentest tells you what to patch; a red team tells you whether you'd see us coming."
- **Client:** "So we don't need to choose one forever — they answer different questions at different times?"
