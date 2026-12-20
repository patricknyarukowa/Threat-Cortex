---
description: Requiring a person to approve or review an action before it takes effect.
section: ai-redteam
---

Human-in-the-loop is the design of keeping a person in the decision chain, so that a risky action — especially one taken by an [agent](./Agent.md) — only happens after a human approves it.

**How it works.** An automated system can do a great deal on its own, but some actions are too consequential to leave unchecked. Human-in-the-loop inserts an approval step: the model proposes a [tool call](./Tool%20call.md), a queue holds it, and a person reviews and approves or rejects it. This is the direct counter to [excessive agency](./Excessive%20agency.md), where a model is free to act on its own with too much power.

**What it looks like in practice.** A support agent drafts a reply or a refund, but it is queued for a human before it is sent. A coding assistant proposes a command, and the operator confirms before it runs. The system still moves fast, but the irreversible or high-impact step has a person on it.

**What to do about it.** Reserve human approval for the actions that can cause real harm, and automate the safe ones so the human's attention is not wasted. The point is not to remove automation but to place a check exactly where the damage would happen.

_Usage:_
- **Pentester:** "The assistant can draft the SQL, but the pipeline won't run it until an engineer approves."
- **Client:** "So we keep the speed but put a human on the point where it would hurt?"
