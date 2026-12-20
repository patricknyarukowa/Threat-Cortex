---
description: Running attackers and defenders together so lessons are shared in real time.
section: red-teaming
---

Purple teaming is the practice of running the red team and the blue team together in the same exercise, so that the lessons from each attack flow to the defenders immediately rather than arriving in a report weeks later.

**How it works.** In a traditional [red team versus penetration test](./Red%20team%20vs%20penetration%20test.md) split, the red team attacks and the blue team defends, often in isolation. A purple team removes that wall: as a technique from [MITRE ATT&CK](./MITRE%20ATT%26CK.md) is executed, the defenders watch, ask questions, and tune their detections on the spot. The goal is not to score points but to raise the blue team's capability.

**What it looks like in practice.** A purple team runs a specific [adversary emulation](./Adversary%20emulation.md) scenario, and after each step the teams review together: what was executed, what the logs looked like, whether the detection fired, and what to change. The output is an immediately stronger defence, not just a list of gaps.

**What to do about it.** Use purple teaming for capability-building rather than assessment. It is the fastest way to turn red-team findings into working detections, and it keeps both teams speaking the same [TTPs](./TTPs.md) language.

_Usage:_
- **Pentester:** "Instead of surprising you, we walked each step together and your SOC tuned its alerts as we went."
- **Client:** "So our defenders learn in the moment, and we don't wait for the final report?"
