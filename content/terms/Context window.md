---
description: The maximum amount of text a model can consider at once, measured in tokens.
section: ai-foundations
---

A context window is the maximum amount of text a [large language model](./Large%20language%20model.md) can hold in view at one time, measured in [tokens](./Token.md).

**How it works.** A model can only attend to the text currently inside its window. Everything else is invisible to it, as if it never happened. A model with a small window forgets the start of a long conversation; a model with a large window can read a whole report but costs more to run and may be more easily distracted by irrelevant content in the middle.

**What it looks like in practice.** Two failure modes matter for security. First, context that overflows the window is silently dropped, so a model answering from a long document can miss the passage that matters. Second, because the window holds whatever an attacker can get into it, a long or crowded window gives [prompt injection](./Prompt%20injection.md) more room to hide. There are also attacks that stuff the window full of text to push out safety instructions or to force the model to forget earlier rules.

**What to do about it.** Treat the window as a limited, attacker-influenced space rather than a neutral one. Keep essential instructions and retrieved facts near the start or end, where models attend most reliably, and be wary of injecting untrusted text into a window that also holds sensitive instructions.

_Usage:_
- **Pentester:** "We can flood the context with filler so the model's own guardrails scroll out of the window."
- **Client:** "So a bigger window isn't automatically safer — it's just more room for an attacker to work in?"
