---
title: Roadmap
description: The three phases of PDTF2 adoption — from trusted proxies to primary source issuers.
---

## Where we are and where we're going

PDTF2 is designed for incremental adoption. The architecture supports a gradual transition from the current state of property data — unverifiable documents passed between intermediaries — to a fully decentralised model where data sources issue Verifiable Credentials directly.

This happens in three phases.

## Policy context

Two pieces of work outside PDTF set the context for this roadmap. Neither has adopted or endorsed PDTF2.

- **MHCLG's [Home Buying and Selling Reform Roadmap](https://www.gov.uk/government/consultations/home-buying-and-selling-reform/outcome/home-buying-and-selling-reform-roadmap)** (June 2026) sets out the government's plans. They include a call for evidence on a smart data scheme for the property sector in 2026, with a consultation to follow in 2027 to 2028, a voluntary accreditation scheme that identifies data standards, and later legislation to support the secure sharing of data. It says upfront information should be drawn from trusted data sources and underpinned by clear standards.

- **The [CFIT](https://cfit.org.uk/) Open Property coalition** brings industry and government together to test how smart data could improve home buying.

PDTF2 is offered as one way to meet needs of this kind. Its credentials are signed by their source and can be revoked, and its Trust Marks are designed so that accreditation can be checked by software. Whether it is suitable is for others to test and decide, and the [consultation](/consultation/) lists the questions still open.

## Phase 1: Trusted proxies

**Status: Current phase**

In this phase, a small number of organisations act as trusted proxies. They connect to existing data sources (HM Land Registry, search providers, EPC registers) through their current APIs and interfaces, then re-issue the data as signed Verifiable Credentials.

The proxy model works because:

- It doesn't require existing data sources to change anything
- It provides immediate value to credential consumers (conveyancers, lenders)
- It establishes the credential format, verification infrastructure, and trust registry
- It proves the model works before asking root sources to adopt it

**What's in place:**
- The PDTF2 specification suite (16 draft specifications)
- Entity graph and Verifiable Credential data model
- OpenID Federation (Trust Anchor, Entity Statements, and [Property Trust Marks](/trust-marks/) such as `pdtf-verified-issuer` and `regulated-conveyancer`) schema and initial entries
- Draft [instruments](/architecture/instruments/) for 19 forms, registers, searches and checks, with a published-meaning layer behind them, not yet reviewed by anyone outside the project
- Early code for issuing and verifying credentials, not yet published
- Credential revocation via Bitstring Status List, the spec's provisional mechanism ([Sub-spec 14 §1](/specs/14-credential-revocation/#1-purpose))

**What's being built:**
- Publishing the instruments, schemas and meanings at their permanent addresses
- Review of the instruments and meanings by people outside the project
- A conformance suite, so that any implementation can be tested
- Adapter examples

## Phase 2: Independent adapters

In this phase, third-party organisations build and host their own adapters. Instead of a single proxy issuing credentials, multiple organisations independently connect to data sources and issue credentials under their own identity.

This decentralises the issuance layer. A conveyancer receiving a title register credential might get it from one of several authorised adapters, each independently registered in the OpenID Federation.

**What this requires:**
- Published adapter specifications and guides
- Accreditation process for new issuers
- Multiple issuers authorised for each instrument
- Monitoring and trust level management

**Why it matters:**
No single point of failure. No single organisation controlling the flow of verified property data. The trust model works because it's distributed, not because it's centralised.

## Phase 3: Primary source issuers

The end state. Data sources — HM Land Registry, local authorities, the EPC register, regulated professionals — issue Verifiable Credentials directly. No proxies needed.

When HMLR issues a title register as a Verifiable Credential signed with their own DID, the credential carries the highest possible trust level. No intermediary, no re-signing, no trust delegation. The source *is* the issuer.

**What this requires:**
- Government and institutional adoption of VC standards
- DID infrastructure at data source organisations
- Regulatory alignment (CLC, SRA, FCA recognising VC-based data)
- Maturity of the broader Verifiable Credentials ecosystem

**Why it matters:**
This is the model that scales. Once data sources issue credentials directly, the entire property data ecosystem becomes self-verifying. New platforms, new tools, new AI agents — they can all consume and verify property data without asking permission or building bespoke integrations.

## Timeline

| Phase | Focus | Horizon |
|-------|-------|---------|
| Phase 1 | Trusted proxies, core infrastructure | Now — 2026 |
| Phase 2 | Independent adapters, decentralised issuance | 2026 — 2027 |
| Phase 3 | Primary source issuers | 2027+ |

These are estimates based on current progress and industry engagement. The architecture is designed so that all three phases can coexist — Phase 1 credentials remain valid even as Phase 3 issuers come online.

## How to get involved

PDTF2 is an open standard. The specifications are published here, and the questions still open are in the [consultation](/consultation/).

- **Data sources** interested in becoming issuers: [contact us via GitHub](https://github.com/property-data-standards-co)
- **Developers** building adapters or integrations: [read the quickstart](/docs/quickstart/)
- **Industry stakeholders** wanting to understand the impact: [read the architecture overview](/architecture/overview/)

[Explore the architecture →](/architecture/overview/)
