---
description: Gathering information about a target before attacking it, from public and semi-public sources.
section: pentest-method
references:
  - name: Penetration Testing Execution Standard (PTES)
    url: http://www.pentest-standard.org/
---

Reconnaissance is the phase of gathering information about a target before attacking it — using public and semi-public sources rather than intrusive techniques.

**How it works.** Reconnaissance is usually split into passive and active. Passive reconnaissance collects information without touching the target: domain records, search results, certificate transparency logs, leaked credentials, job postings. Active reconnaissance interacts with the target lightly, such as resolving its DNS or fetching a public page. Both feed the next phase, [enumeration](./Enumeration.md), with a picture of the attack surface.

**What it looks like in practice.** Before scanning, a tester maps the target's domains, subdomains, technologies and employees. A surprising amount of useful information — old login pages, exposed files, credentials in public leaks — is found without sending a single packet at the target. The boundary between what is allowed and what is not is set by the agreed [scope](./Scope.md).

**What to do about it.** Reconnaissance is where careful testers spend time before firing any tools. Keep records of what you find, stay inside scope, and remember that even "just looking" must be authorised for anything beyond public information.

_Usage:_
- **Pentester:** "I found a forgotten staging subdomain from certificate transparency before we touched the network."
- **Client:** "So a lot of the attack surface is already visible from the outside?"
