---
description: Why security testing is only lawful when the target's owner has authorised it.
section: compliance
references:
  - name: Information Regulator South Africa
    url: https://inforegulator.org.za/
---

Authorisation and the legal limits of testing are the foundation of all security work: testing a system is only lawful when the system's owner has given permission, and only within the boundaries that permission sets.

**How it works.** Offensive techniques — scanning, exploiting, accessing data — are, without consent, the same actions the law prohibits. South Africa's Cybercrimes Act (Act 19 of 2020) criminalises unauthorised access and interception, among other acts, so a tester's protection is the documented authorisation behind the [scope](./Scope.md) and the [rules of engagement](./Rules%20of%20engagement.md). Those documents turn "intrusion" into "authorised testing". Personal data encountered during a test also brings [POPIA](./POPIA.md) obligations into play.

**What it looks like in practice.** A tester is asked to "just check" a system the requester does not actually own, or to go beyond the agreed scope. The correct answer is to stop and get proper authorisation, because the legal risk lands on the tester, not only on the person who asked.

**What to do about it.** Never begin without signed authorisation, stay inside the scope, and document every boundary. When in doubt, the safe move is to pause and confirm.

_Usage:_
- **Pentester:** "I can't touch that system — it isn't in the signed scope, so testing it would be unauthorised."
- **Client:** "Understood — let's get the right authorisation in writing before you go further."
