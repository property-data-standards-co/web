---
title: AI Agents & MCP
description: How PDTF2 enables secure, agentic workflows using the Model Context Protocol and Verifiable Credentials.
---

As property professional workflows transition from manual data entry to AI-assisted and fully agentic models, the fundamental constraint is no longer software capability—it is **data trust**.

If a conveyancer's AI copilot is drafting an enquiry about a restrictive covenant, or a lender's automated underwriting engine is evaluating flood risk, the AI must be operating on cryptographically verifiable facts. Hallucinations or stale data in an agentic workflow carry severe legal and financial consequences.

PDTF2 addresses this with **Verifiable Credentials** (who said it), **instruments and published meanings** (what was asked, and what the answer means) and the **Model Context Protocol (MCP)** (how an agent gets at it).

---

## The Importance of Trusted Data

In a traditional workflow, a human conveyancer reads a PDF of a title register, identifies a restriction, and drafts a letter. The human is the trust anchor: they verify the source of the PDF and use their professional judgment to interpret it.

In an agentic workflow, an AI model reads the data. If that data is pulled from a standard API without cryptographic signatures, the model has no way to prove provenance. Did this EPC rating come from the government register, or was it scraped from an outdated portal? Has the leasehold length been tampered with? 

### The PDTF2 Trust Guarantee

By carrying property data in W3C Verifiable Credentials:
1. **Provenance is mathematically proven:** The AI can verify the `Ed25519` signature to know exactly who issued the credential.
2. **Authority is governed:** The AI can perform an OpenID Federation trust chain resolution to ensure the issuer is authorised to issue that specific certificate, register entry or report.
3. **Revocation is instant:** The AI can check the issuer's signed status list to ensure the credential hasn't been revoked since issuance.

A signature does not stop a model misreading what it has been given. So the framework publishes meaning as well.

### Legible without prior agreement

An agent that meets a credential it has never seen can work out what it holds ([19 §9](/specs/19-instruments/#9-reading-an-instrument-for-the-first-time)):

1. Check the signature, the issuer's authority and the status.
2. Follow `credentialSchema` to the [instrument](/architecture/instruments/), and read the questions that were asked.
3. Follow each answer to its [published meaning](/architecture/meaning/), or the published reason it states nothing.
4. Use the facts whose terms it has accepted. Show the rest to a person, and make no automated decision on them.

An agent can then answer with a fact and the signed source behind it, and can tell "no" from "not known" and from "nobody asked". The addresses these steps follow do not resolve yet: the instruments and meanings are drafts.

---

## Agentic Access via MCP

Systems exchange credentials through the [property API](/architecture/exchange/). AI models need a different interface, to fetch what they need as they work.

PDTF2 proposes a **Model Context Protocol (MCP)** binding. MCP allows AI agents to query the property graph as naturally as they query a local database, while the MCP server handles the complexity of cryptographic verification, graph traversal, and access control.

### An Illustration: The Diligence Copilot

Consider a conveyancing firm using an AI copilot to review a transaction.

**1. Authentication:**
The human conveyancer logs into their system. The AI agent assumes their identity via a `did:key` identifier linked to the firm's `Organisation` DID.

**2. Graph Traversal as Access Control:**
The agent issues an MCP tool call to retrieve the property pack:

```json
{
  "tool": "get_state",
  "arguments": {
    "id": "did:web:platform.example.com:transactions:abc123"
  }
}
```

Before returning data, the PDTF MCP server checks the graph: Does this conveyancer's DID hold a valid `Representation` credential for the seller on this transaction? If yes, access is granted. **The graph is the ACL.**

:::note[Provisional]
How access is enforced, graph-based or against a hub ACL, is open for consultation ([Q-ACCESS-CONTROL](/consultation/#q-access-control)). The classification vocabulary it applies is in [02 §7.2–7.4](/specs/02-vc-data-model/#73-confidentiality-levels).
:::

**3. State Assembly:**
The MCP server doesn't just return a raw pile of credentials. It runs the `@pdtf/core` `composeV4StateFromGraph` algorithm:
- It fetches the `Property`, `Title`, and `Transaction` credentials.
- It verifies their signatures and OpenID Federation trust marks.
- It resolves any conflicting claims (e.g., two different EPC ratings) with the reference composer's default, higher trust level first and then the later `validFrom`, and records the losing credential in the provenance.
- It turns each answer into facts, using the published meaning of the question.
- It applies dependency pruning, so details the schema makes irrelevant (heating details once the heating type is "None") drop out of the composed state.
- It returns a clean, fully assembled JSON object representing the canonical state of the property.

**4. Agentic Action:**
The AI model now has the verified context in its prompt. It sees a `Title` object containing the register extract, and cross-references it with the seller's signed answers to the TA6. 

The agent notices a discrepancy regarding a boundary wall, and prompts the conveyancer:
> *"The seller stated on the TA6 that they do not share responsibility for the boundary wall, but the Title register extract (verified via HMLR adapter, issued 2 hours ago) contains a covenant stating joint maintenance. Shall I draft an enquiry to the buyer's solicitor to clarify this?"*

---

## Future-Proofing the Industry

As the UK property market digitises, the distinction between a "software tool" and an "AI agent" will blur. Platforms that rely on unsecured REST APIs and proprietary data silos will struggle to adopt agentic workflows safely.

By adopting PDTF2 and MCP, implementers ensure that their data is portable, cryptographically sound, and ready to be consumed by the next generation of property intelligence engines.