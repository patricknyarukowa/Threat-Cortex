---
description: Protecting the fact that you are operating, and keeping your activities hidden.
section: red-teaming
---

OPSEC, short for operational security, is the discipline of keeping your activities hidden — protecting the fact that you are operating, and preventing the defender from learning who you are, what you are doing, or how.

**How it works.** Every action leaves a trace: an IP address that can be attributed, a [command-and-control](./Command%20and%20control%20(C2).md) channel that can be spotted, a tool that can be fingerprinted. OPSEC is thinking through those traces before acting — using infrastructure that cannot be traced back, blending traffic with normal behaviour, and not reusing indicators across operations. It matters to a red team for realism, and to real attackers for survival.

**What it looks like in practice.** In an [adversary emulation](./Adversary%20emulation.md) exercise, the red team routes through infrastructure that mimics a real threat actor's, so the blue team has a realistic chance to detect it. The difference between a [penetration test](./Red%20team%20vs%20penetration%20test.md) and a red team is often exactly this: a red team is trying not to be caught.

**What to do about it.** Treat OPSEC as a continuous mindset rather than a checklist. For testers it is bounded by the [rules of engagement](./Rules%20of%20engagement.md); for defenders, the lesson is that a quiet attacker is the most dangerous one.

_Usage:_
- **Pentester:** "We kept our C2 quiet enough that your tools didn't flag it until we deliberately got loud."
- **Client:** "So the attacker we'd actually face is the one trying hardest not to be seen?"
