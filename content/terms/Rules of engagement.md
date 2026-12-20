---
description: The written agreement that defines what a tester may target, how, when, and what is out of bounds.
section: pentest-method
references:
  - name: Penetration Testing Execution Standard (PTES)
    url: http://www.pentest-standard.org/
---

Rules of engagement (RoE) are the written agreement that defines what a security tester may target, how and when, and — just as importantly — what is explicitly out of bounds.

**How it works.** Before testing starts, the tester and the client agree on the scope of the systems in question, the permitted techniques, the testing window, and which systems or actions are forbidden. The RoE is derived from the authorisation the client has given, and it exists to keep the tester on the right side of the law and of the client's expectations. It typically covers things like whether denial-of-service testing is allowed, which data may be accessed, and who to call if something breaks.

**What it looks like in practice.** A tester notices a way into a system that sits just outside the agreed scope. Under a proper RoE, the answer is to stop and confirm with the client, not to push on and justify it later. The RoE is what turns "hacking" into "authorised security testing".

**What to do about it.** Never begin an engagement without a signed RoE, and keep a copy to hand during the work. Treat it as a hard boundary rather than a suggestion, and document any deviation. The same discipline applies to newer kinds of testing: probing an AI system for [Prompt injection](./Prompt%20injection.md) or running an [AI red teaming](./AI%20red%20teaming.md) exercise is only legitimate under an agreed RoE, just like a network test.

_Usage:_
- **Pentester:** "That admin portal isn't in the agreed scope, so I've stopped and asked the client to confirm before I touch it."
- **Client:** "Good — that's exactly why we wrote the rules of engagement down."
