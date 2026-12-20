---
description: An open protocol that standardises how AI models connect to external tools and data sources.
section: ai-foundations
references:
  - name: "Model Context Protocol"
    url: https://modelcontextprotocol.io/
---

The Model Context Protocol (MCP) is an open standard that defines a uniform way for AI models and applications to connect to external tools, data sources and services.

**How it works.** MCP separates the pieces into a host application, an MCP client, and one or more MCP servers. A server exposes resources, tools and prompts through a standard interface, and the client lets a model discover and use them. The point is interoperability: instead of every model provider inventing its own plugin format, one server can be reused across compatible clients. It is a layer above the underlying [tool call](./Tool%20call.md) mechanics, standardising how those tools are described and invoked.

**What it looks like in practice.** MCP makes it easier to give a model access to a wide range of systems, which is exactly why it also widens the attack surface. The OWASP LLM taxonomy treats the AI [supply chain](./AI%20supply%20chain%20risk.md) — including third-party servers and connectors — as a first-class risk. An MCP server that exposes too much, or one fetched from an untrusted source, becomes a path from a prompt to a real system.

**What to do about it.** Treat each MCP server as a trust decision: only connect servers you know, review what tools they expose, and constrain credentials to the least privilege. The convenience of "one server, many tools" is a reason to be more careful about what each tool can actually do, not less.

_Usage:_
- **Pentester:** "The client's assistant pulls from an MCP server that also exposes an internal admin API."
- **Client:** "So a single connector can hand the model keys to several systems at once?"
