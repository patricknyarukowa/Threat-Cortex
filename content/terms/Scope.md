---
description: The defined boundary of a test — which systems, users and techniques are in and out.
section: pentest-method
references:
  - name: Penetration Testing Execution Standard (PTES)
    url: http://www.pentest-standard.org/
---

Scope is the defined boundary of a security test: exactly which systems, networks, users and techniques are included, and — critically — which are excluded.

**How it works.** Scope is agreed before testing starts and becomes part of the [rules of engagement](./Rules%20of%20engagement.md). It names the targets (by IP range, hostname, application or asset), the testing window, and anything out of bounds, such as production systems that must not be touched or denial-of-service techniques that are forbidden. The scope is what keeps a tester working with permission rather than without it.

**What it looks like in practice.** A tester doing [reconnaissance](./Reconnaissance.md) notices a related system that sits outside the agreed scope. The correct move is to stop and confirm with the client, because touching it would exceed the authorisation — and in many places, exceed the law. This boundary is also the foundation of the [authorisation and legal limits of testing](./Authorisation%20and%20legal%20limits%20of%20testing.md) that a South African tester must respect.

**What to do about it.** Treat scope as a hard limit, document it precisely, and re-confirm with the client before expanding it. If something is ambiguous, ask before acting, not after.

_Usage:_
- **Pentester:** "That legacy host isn't in the scope document, so I've stopped and asked the client to add it."
- **Client:** "Right — anything outside the scope is off limits until we say otherwise."
