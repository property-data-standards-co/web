---
title: Architecture Overview
description: A 10-minute overview of the PDTF2 architecture for technical decision-makers.
---

## What is PDTF2?

PDTF2 is a complete redesign of the Property Data Trust Framework. It replaces the OpenID Connect verified claims model with W3C Verifiable Credentials, decomposes the monolithic schema into an entity graph, and introduces decentralised identifiers (DIDs) and cryptographic signing.

The result: property data that is independently verifiable, portable between systems, and machine-readable by any agent or platform — without trusting the intermediary serving it.

## What changed from v1

| Aspect | PDTF v1 (Current) | PDTF2 |
|--------|-------------------|-----------|
| **Data model** | Monolithic `pdtf-transaction.json` (~4,000 paths) | Entity graph: 10 distinct entities |
| **Claims** | OpenID Connect verified claims with pathKey:value REPLACE semantics | W3C Verifiable Credentials, each holding the answers to one [instrument](/architecture/instruments/) |
| **Meaning** | Carried by a field's place in one schema | Published for each answer, and followed by software across forms and sources ([how](/architecture/meaning/)) |
| **Identity** | Platform account identifiers, no universal identifiers | DIDs: `did:web` (users, organisations, transactions, adapters), `did:key` for users holding their own key |
| **Entity identifiers** | Internal database document IDs | URNs: `urn:pdtf:titleNumber:{value}`, `urn:pdtf:uprn:{value}` |
| **Verification** | Trust the platform serving the data | Cryptographic proof — verify the signature, not the intermediary |
| **Provenance** | OIDC-derived evidence schema (deeply nested) | Simpler evidence model reflecting actual usage patterns |
| **Access control** | Platform-enforced role checks | Per-credential `termsOfUse`, applied to the role a party's relationship credential gives it |
| **Interoperability** | REST API, platform-specific | One property API and an MCP binding, found through DID documents; OpenID4VCI and OpenID4VP for wallets (provisional) |
| **Trust** | Single platform trust | Federated trust via OpenID Federation (relying on Trust Anchors, Federation Entity Statements, and Property Trust Marks like `pdtf-verified-issuer` and `regulated-conveyancer`) |

## The entity graph

PDTF2 decomposes the monolithic property data pack into ten distinct entities:

| Entity | Identifier | Purpose |
|--------|-----------|---------|
| **Transaction** | `did:web` | Sale metadata, status, milestones, financial context. The root of the graph. |
| **Property** | `urn:pdtf:uprn:{uprn}` | Physical property: address, features, energy, environmental data. Everything in the "logbook". |
| **Title** | `urn:pdtf:titleNumber:{number}` | Legal title: register extract, ownership type, leasehold terms, encumbrances. |
| **Person** | `did:web` (provider-hosted) or `did:key` | Natural person: name, contact details, verification status. Role-free. |
| **Organisation** | `did:web` | Legal entity: law firm, estate agency, lender. |
| **SellerCapacity** | URN (generated) | The capacity in which a Person or Organisation sells. Implies the Seller role. Revocable. |
| **Offer** | URN (generated) | An offer from one buyer or joint buyers: amount, status, conditions. Implies the Buyer role for each. |
| **Gift** | URN (generated) | A gift of funds towards a purchase. Implies the Giftor role. |
| **Representation** | URN (generated) | One party instructed by another, with the kind of representation as its role. Revocable. |
| **TransactionRole** | URN (generated) | A role with no more specific relationship: lender, landlord, tenant, surveyor. |

The graph is **transaction-centric**: the Transaction is the root, and it references associated Property, Title, Person, Organisation, and relationship entities.

This decomposition means:

- **Property data travels with the property**, not the transaction. When a sale falls through, the next buyer inherits verified property data.
- **Each entity is independently credentialed**. An EPC credential about the Property can be verified without any knowledge of the Transaction.
- **Relationship entities are thin and revocable**. SellerCapacity and Representation are signed assertions, not duplicated data.

[Read the full entity graph specification →](/specs/01-entity-graph/)

## Verifiable Credentials

Data about the entities in the graph is issued as W3C Verifiable Credentials. A credential contains:

- **The data** — the answers to one [instrument](/architecture/instruments/), such as an energy performance certificate, a local search or a property information form, about one property, title or person
- **The issuer** — identified by a DID, registered in the OpenID Federation
- **A cryptographic signature** — proving the data came from the issuer and hasn't been modified
- **Evidence** — provenance chain showing where the data came from
- **Terms of use** — confidentiality and access restrictions
- **Status** — a revocation endpoint for checking whether the credential is still valid

The credential model follows the W3C Verifiable Credentials Data Model v2.0 in JSON-LD, so a reader can go from each answer to its published meaning. Credentials are secured as **`vc+jwt`**, an enveloping JOSE signature, which every issuer MUST produce, with Data Integrity as an optional addition alongside it. That choice is provisional and stated in [Sub-spec 02 §2.4](/specs/02-vc-data-model/#24-credential-format--securing-mechanism) (consultation [Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format)). The current reference libraries implement the optional Data Integrity addition (`eddsa-jcs-2022`).

No source is asked to restate its data in a PDTF schema. Any organisation can publish its own form or schema as an instrument, with published meanings ([Sub-spec 19 §7](/specs/19-instruments/#7-publishing-an-instrument), [Q-GROUNDING](/consultation/#q-grounding)). The PDTF entity schemas describe the assembled view, which a reader builds from all the answers it holds. Credentials in other formats, such as a mobile driving licence, are first-class evidence in their own formats ([Q-OTHER-FORMATS](/consultation/#q-other-formats)).

[Read the VC data model specification →](/specs/02-vc-data-model/)

## Instruments and meaning

Three things have to be known about a fact before anyone can rely on it: who said it, whether they were entitled to, and what they meant. Signatures answer the first and the federation the second. Instruments and grounding answer the third.

An **instrument** records what was asked, by whom it can be answered, and in which edition. **Grounding** links each answer to a published definition, and says what follows from it. Facts from every source then gather on the same entities, as a knowledge graph that each party builds from the credentials it may read.

[Instruments →](/architecture/instruments/) · [Meaning and the knowledge graph →](/architecture/meaning/)

## Decentralised Identifiers (DIDs)

PDTF2 uses two DID methods:

- **`did:web`** — for persons and organisations, hosted by their account provider, which holds the key and is named as `controller` in the DID document; for self-hosted organisations, transactions, and adapters. Resolves to a DID document over HTTPS. Provides service endpoints for API access.
- **`did:key`** — for a person holding their own key in a wallet. Self-certifying, no external resolution needed.

Each entity type has a specific identifier scheme:

| Entity | Identifier format |
|--------|------------------|
| Transaction | `did:web:example.com:transactions:{id}` |
| Property | `urn:pdtf:uprn:{uprn}` |
| Title | `urn:pdtf:titleNumber:{number}` |
| Person | `did:web:platform.example.com:people:4f7a2c91` |
| Organisation | `did:web:smithandco.law` |

[Read the DID methods specification →](/specs/03-did-methods/)

## OpenID Federation

The OpenID Federation answers a critical question: **who is authorised to issue which instruments?**

A Trust Anchor signs statements about the organisations in the federation and issues them [Trust Marks](/trust-marks/). An issuer's Trust Mark specifies:

- The instruments it may issue: which certificates, register entries, searches or reports
- Its trust level for each (`root_issuer` or `trusted_proxy`)
- For a proxy, the source it stands in for
- When the mark expires, which is days after it is issued

Verifiers check the federation as part of credential verification, confirming not just that the signature is valid, but that the issuer is authorised for this specific instrument.

[Read the OpenID Federation specification →](/specs/04-openid-federation/)

## Trust evolution

The trust model evolves through three phases:

### Phase 1: Trusted proxies (current)

A small number of organisations act as trusted proxies. They connect to existing data sources (HMLR, search providers, EPC registers) and re-issue data as signed Verifiable Credentials. This requires no changes from data sources.

### Phase 2: Independent adapters

Third-party organisations build and host their own adapters, each independently registered in the OpenID Federation. Multiple issuers for each instrument. No single point of failure.

### Phase 3: Primary source issuers

Data sources (HMLR, local authorities, EPC register) issue Verifiable Credentials directly. The highest trust level, no intermediaries.

## State assembly

For backward compatibility with existing systems, PDTF2 provides bidirectional state assembly:

Each answer is first turned into facts about the entities it concerns. Then:

- **`composeV3StateFromGraph()`** — assembles those facts back into the v3 monolithic format. Existing systems continue working without modification.
- **`composeV4StateFromGraph()`** — assembles them into the new v4 ID-keyed format.

This means adopters can consume PDTF2 credentials through either the new entity-graph model or the existing v3 format during migration.

[Read the state assembly specification →](/specs/07-state-assembly/)

## Credential revocation

All credentials support revocation via W3C Bitstring Status List. Each credential includes a `credentialStatus` field pointing to a publicly accessible status list. Issuers can revoke credentials at any time by flipping a bit in the list.

This is particularly critical for:

- **SellerCapacity credentials** — when a property is sold, the previous ownership credential must be revoked
- **Representation credentials** — when a client changes solicitor, the old representation must be revoked
- **Time-sensitive data** — EPCs, search results, and other data that expires or becomes outdated

[Read the credential revocation specification →](/specs/14-credential-revocation/)

## Specification suite

The complete PDTF2 specification is organised into focused sub-specifications:

| Spec | Title | Focus |
|------|-------|-------|
| [00](/specs/00-architecture-overview/) | Architecture Overview | Master reference, design decisions, trust model |
| [01](/specs/01-entity-graph/) | Entity Graph & Schema | Entity definitions, schemas, field mapping |
| [02](/specs/02-vc-data-model/) | VC Data Model | Credential format, evidence, terms of use |
| [03](/specs/03-did-methods/) | DID Methods & Identifiers | `did:key`, `did:web`, URN schemes |
| [04](/specs/04-openid-federation/) | OpenID Federation | Trust marks, trust levels, verification |
| [06](/specs/06-key-management/) | Key Management | Key generation, storage, rotation |
| [07](/specs/07-state-assembly/) | State Assembly | Graph composition, v3 compatibility |
| [11](/specs/11-api-design/) | Exchange and API Design | One property API, access by role, events |
| [13](/specs/13-reference-implementations/) | Reference Implementations | Package design, CLI tools |
| [14](/specs/14-credential-revocation/) | Credential Revocation | Bitstring Status List, revocation flows |
| [15](/specs/15-conformance-testing/) | Conformance Testing | What an implementation has to pass |
| [16](/specs/16-framework-ontology/) | Framework Ontology | Definitions, roles, constraints and access policy |
| [17](/specs/17-decision-trace/) | Decision Trace | Each choice, with the case against it |
| [18](/specs/18-architecture-alternatives/) | Architecture Alternatives | This architecture compared with seven others |
| [19](/specs/19-instruments/) | Instruments | What a credential contains, publishing and versioning |
| [20](/specs/20-meaning/) | Meaning and the Knowledge Graph | How signed answers become usable facts |

[Browse all specifications →](/specs/00-architecture-overview/)
