---
description: A class of attacks where untrusted input is treated as code or commands by a downstream interpreter.
section: attack-techniques
references:
  - name: "OWASP Top 10: A03 Injection"
    url: https://owasp.org/Top10/A03_2021-Injection/
---

Injection is a class of attacks in which untrusted input is interpreted as code or commands by a downstream interpreter, so the attacker's data is executed instead of merely stored or displayed.

**How it works.** An application builds a command by joining fixed code with user input. When the input is not kept clearly separate from the code, an attacker can craft input that changes the command's meaning — a classic example is SQL injection, where a value typed into a login form alters the structure of the database query. The same pattern appears in operating-system commands, LDAP queries and template engines. The root cause is the same one behind [Prompt injection](./Prompt%20injection.md): the system cannot tell data apart from instructions.

**What it looks like in practice.** A field that should hold a name or an ID instead causes the application to return data it should not, or to run a command. A tester's first clue is often that special characters in the input change the application's behaviour in an unexpected way.

**What to do about it.** Fix the root cause rather than chasing individual payloads: use parameterised queries and prepared statements, validate and type-check input, and run interpreters with the least privilege they need. Testing for injection is only appropriate on systems you are authorised to test, so it belongs inside an agreed [Rules of engagement](./Rules%20of%20engagement.md) just like any other technique.

_Usage:_
- **Pentester:** "That search box is concatenating my input straight into a query — it's treating data as code."
- **Client:** "So the fix is making sure input can never be read as a command?"
