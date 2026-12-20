# Notes: Prompt injection

Personal notes, commands and lessons from my own lab.

- Recreated the classic "ignore previous instructions" pattern against a local support-bot demo in my Kali lab; it worked until I hardened the system prompt.
- Takeaway: the model cannot tell the system prompt from user text, so every field is effectively attacker-controlled.
- To practise properly: PortSwigger's Web LLM attacks labs are a good hands-on start.
- TODO: read OWASP LLM01 carefully and compare direct vs indirect injection with a concrete example.
