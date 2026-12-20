---
description: The channel an attacker uses to control compromised systems remotely.
section: red-teaming
references:
  - name: MITRE ATT&CK
    url: https://attack.mitre.org/
---

Command and control, or C2, is the channel through which an attacker communicates with compromised systems — sending commands and receiving results without sitting at the keyboard of each machine.

**How it works.** After gaining a foothold, an attacker installs a small program, or implant, that periodically reaches out to a C2 server. The traffic is designed to blend in — common protocols, normal-looking intervals — because the C2 channel is the lifeline of the operation. If it is cut, the attacker loses control of the machines they have [persistence](./Persistence.md) on. This is also why C2 is so central to [OPSEC](./OPSEC.md): a noisy channel burns the whole operation.

**What it looks like in practice.** A defender investigating a machine notices it beaconing out to an unusual host on a regular schedule — the classic sign of a C2 implant phoning home. In a red team exercise, the C2 channel is how the team orchestrates [lateral movement](./Lateral%20movement.md) across the environment, and it is listed among the tactics in [MITRE ATT&CK](./MITRE%20ATT%26CK.md).

**What to do about it.** Detect the behaviour, not the bytes: watch for unusual outbound connections, beaconing intervals, and traffic that does not match normal baselines.

_Usage:_
- **Pentester:** "The implant was beaconing out every 45 minutes over DNS — right past your outbound filters."
- **Client:** "So the attackers were still talking to our machines and we didn't see the channel?"
