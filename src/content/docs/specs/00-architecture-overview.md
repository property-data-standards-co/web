---
title: "00 Architecture Overview"
description: "PDTF 2.0 specification document."
---


**Version:** 0.22 (Draft)
**Date:** 2 January 2027
**Author:** Ed Molyneux

**Changes in v0.22:** §5.4 and §12.4: who may read a credential is decided by its own access policy and not by the kind of data ([02 §7.1](/specs/02-vc-data-model/), D46). §5.4 and §12.4 follow [02 §7.7](/specs/02-vc-data-model/): a policy can name its readers (D47). A provider states the policy before it answers a request (§9.4).

**Changes in v0.21:** Q4.2 follows [02 §7.8](/specs/02-vc-data-model/): a lender may use a shared check as evidence or ask for a reliance credential.

**Changes in v0.20:** Every data credential answers an instrument ([19](/specs/19-instruments/), D39), and meaning is set out as a foundation beside signatures and trust ([20](/specs/20-meaning/)). §1, §1.1, §3.7, §4.1, §4.3, §4.6, §6.2, §9.2 and the index follow. The Trust Mark example uses the names of the final OpenID Federation 1.0.

**Changes in v0.19:** The record of a transaction has one home, which may be a repository and not the orchestrator ([11 §3.1](/specs/11-api-design/), D41, provisional, consultation Q-EXCHANGE). §6.6.1, §6.6.2 and §12.4 follow. §12.4 no longer says that platforms need to replicate each other's records.

**Changes in v0.18:** Sub-spec [11](/specs/11-api-design/) is written, and owns how credentials are requested, delivered and read: one property API between systems, and OpenID4VCI and OpenID4VP for wallets (D37, provisional, consultation Q-EXCHANGE). §1, §2, §4.2, §4.5, §5.3, §5.4, §6, §9, §11 and §12 follow. §12.1 no longer lists JARM, which the FAPI 2.0 Security Profile does not require. §3.4 and §5.4: when a role counts for access and what it reaches are stated in 11 §4.3 and §4.4 (provisional, consultation Q-ACCESS-CONTROL). §6.6.2: an orchestrator admits parties whose role rests on a TransactionRole; others join by their own credentials.

**Changes in v0.17:** §3 lists the PersonCredential ([02 §3.10](/specs/02-vc-data-model/), proposed).

**Changes in v0.16:** Issuers are authorised for named instruments and not for entity types and paths ([04 §6](/specs/04-openid-federation/), D36). §6.2, §6.6, §9 and the verification flow follow. §3.2 and §3.6: joint buyers share one Offer ([01 §4.7](/specs/01-entity-graph/)).

**Changes in v0.15:** §7 gives each role entity its own key, in place of a single platform key ([06 §3.3](/specs/06-key-management/)).

**Changes in v0.14:** §13 lists sub-spec 18, architecture alternatives.

**Changes in v0.13:** New §6.6 Ecosystem Roles (proposed): the roles an organisation can hold (Trust Anchor, Trust Mark issuer, data provider, account provider, orchestrator, repository, relying party, holder), what each issues and hosts, how it is recognised, the orchestrator's admission duty, which combinations change what a verifier can rely on, and how a service that covers several roles is recognised role by role. §3, §5.3, §6.5, §7, §9, §11 and §12 use the same names in place of "the platform".

**Changes in v0.12:** §13 lists sub-spec 17, the decision trace.

**Changes in v0.11:** §5.3 points subject discovery to its working assumption in 03 §6.5 (provisional, consultation Q-SUBJECT-DISCOVERY).

**Changes in v0.10:** Consultation questions are cited by identifier (for example Q-CREDENTIAL-FORMAT) rather than by number.

**Changes in v0.9:** New §1.1 states the specification's scope once: jurisdiction (England and Wales), transactions (residential sale and purchase), what outlives a transaction, property and tenure, data, credential types, and the absence of a catch-all type. It is the specification's own scope, not a decision on a framework's. §7.5's custodial wallet no longer names a key service.

**Changes in v0.8:** Key rotation (§7.2) defers to the single key-removal rule in 02 §9.4, under which revocation alone does not release a key; the key-generation step names no product. The §3.4 lender example no longer relies on an undefined credential.

**Changes in v0.7:** Persons hold a `did:web` hosted by their account provider, which holds the key, and a person's statements are issued under that DID; `did:key` remains for a person holding their own key. Provider-managed organisations follow the same model (§5.1, §7.1, §7.4, §7.5, §12.5; working assumption in 02 §3.2.1).

**Changes in v0.6:** Q4.2 notes the two new access mechanisms in 02: named recipients (§7.7) and reliance credentials (§7.8).

**Changes in v0.5:** Q1.1 (claims merge strategy) is resolved: MERGE with schema-driven dependency pruning (§4.3, §14.1). Q1.2 adds a SHOULD to split data of different confidentiality classes into separate credentials. Q1.3 states that PDTF does not prescribe conflict resolution and points to the reference composer's default in 07 §7. Q8.1 records that issuers MUST issue `vc+jwt`, with Data Integrity optional alongside (§4.4). §11 describes existing data hubs by role rather than by name, and planned sub-specs 09 and 10 are renamed to match. Key management is described in vendor-neutral terms (§7), with the Trust Anchor key separate from the platform key. §3 lists PropertyTitleLink among the relationship credentials, and SellerCapacity is issued by the seller's account provider (§3.7). §12.4 no longer asserts the data-protection status of a platform that cannot decrypt.

**Changes in v0.4:** Adds sub-spec [16 Framework Ontology](/specs/16-framework-ontology/) to the index (§13): a draft proposal to state the framework's own model (entities, relationships, roles, constraints, access policy and issuing authority) in machine-readable form. §3 had two each of §3.3, §3.4 and §3.5; the second set is renumbered §3.7 to §3.9, with no change of content.

**Changes in v0.3:** §4.7 and Q8.3 add the `IdentityBindingCredential`, an account provider's assertion binding a Person's DID to an identity credential in another format ([02 §3.9](/specs/02-vc-data-model/)).

**Changes in v0.2:** The credential format's working assumption moves to the W3C VC Data Model 2.0 in compacted JSON-LD, secured as `vc+jwt`, with Bitstring Status List for revocation (§4.4, §7.3; consultation Q-CREDENTIAL-FORMAT). New §4.6 on semantic grounding and schema neutrality (consultation Q-GROUNDING) and §4.7 on credentials in other formats and general-purpose wallets (consultation Q-OTHER-FORMATS). The presentation example uses DCQL. Three open questions added (§14.2, Q8.1–Q8.3).

---

## 1. Executive Summary

PDTF 2.0 is the property-specific domain profile for the emerging UK digital identity and credentials ecosystem. It defines property credential types, trust marks, and composition rules within the OpenID Federation framework.

Where PDTF v1 bound property data to a single platform's verified claims model, PDTF 2.0 makes property data portable, independently verifiable, and interoperable — by adopting the same standards that UK Smart Data, GOV.UK Wallet, and the EU Digital Identity Architecture are converging on: **OpenID Federation** for trust, **FAPI 2.0** for high-assurance API security, and **OID4VCI** and **OID4VP** where a credential moves into or out of a person's wallet.

PDTF's own contribution is the **domain layer**, in four parts:

1. **The entity graph** says what there is to talk about: Transaction, Property, Title, Person and Organisation, and the relationship credentials that connect them (SellerCapacity, Offer, Gift, Representation, TransactionRole and PropertyTitleLink) (§3).
2. **Instruments** say what was asked and answered. Every form, certificate, register entry, search and report is described once, in its own words, and a credential is the signed envelope around the answers ([19](/specs/19-instruments/)).
3. **Grounding** says what each answer means, in published definitions that software can follow, so that answers from different forms and sources become facts in one knowledge graph ([20](/specs/20-meaning/)).
4. **Composition** assembles those facts into the state of a transaction, for each party, from what that party may see ([07](/specs/07-state-assembly/)).

Signatures show who said something. Trust Marks show that they were entitled to. Grounding shows what they meant. A framework that lacks any one of the three leaves its readers to guess.

This document is the master reference for the PDTF 2.0 implementation. It links to sub-specs for each workstream and captures architectural decisions as they're made.

### 1.1 Scope

This section states what this specification covers. It is the scope of the specification, not a decision on the scope of any framework built from it: those decisions belong to the bodies that own them. Each statement records what the specification models today. A statement that something is not modelled means only that: nothing here excludes it from future work.

**Jurisdiction.** England and Wales. The model follows conveyancing practice and land registration in England and Wales ([16 §2](/specs/16-framework-ontology/)). Practice in Scotland and Northern Ireland, such as the Scottish note of interest, is not modelled. Other sub-specs defer to this statement.

**Transactions.** Residential sale and purchase. Every use of "transaction" in these specifications means a sale ([16 §5.3](/specs/16-framework-ontology/)). A gift towards the purchase is modelled as part of a sale (the Gift credential), and so is a lender's part, as a party to the sale rather than as a transaction of its own. Remortgage and transfer of equity are not modelled. Letting is named, as a subordinate kind of intent, and nothing about it is specified ([16 §5.3](/specs/16-framework-ontology/), proposal).

**What outlives a transaction.** Facts about the property and its legal title are kept on Property and Title, which outlive any one sale; facts about this sale are kept on the Transaction. The boundary between them is the Logbook Test (§3.8; [01 D30](/specs/01-entity-graph/)). The standing link between a property and its titles references no transaction ([01 D34](/specs/01-entity-graph/)).

**Property and tenure.** Residential property held as freehold, leasehold or a commonhold unit, on registered or unregistered land. A property with no UPRN yet, such as a new build, and a title that is not yet registered are recognised, and how their identifiers evolve, and who mints an identifier for unregistered land, are questions for implementers ([01 §9.1](/specs/01-entity-graph/), items 5 and 7). Commercial property is not modelled. Social housing and shared ownership are not modelled as such: a sale of either is a sale like any other, and their particular terms have no dedicated fields.

**Data.** Whatever an instrument asks. The PDTF library covers the property information forms, the title register, searches, energy performance, management packs, and identity and funds checks ([19 Appendix A](/specs/19-instruments/)). Anyone can publish another ([19 §7](/specs/19-instruments/); provisional, consultation Q-GROUNDING), so the set is not closed. The composed view has the fields of the v3 schema, about 4,000 paths, decomposed into entities ([01 §2.3](/specs/01-entity-graph/)). There is no separate list of data categories in or out of scope.

**Credential types.** Eleven named types, flat: one for each data entity (Property, Title, Transaction), one for each relationship (SellerCapacity, Offer, Gift, Representation, TransactionRole, PropertyTitleLink), and two about a person: the PersonCredential, which is proposed, and the IdentityBindingCredential ([02 §3](/specs/02-vc-data-model/)). Types do not nest or inherit, and there are no types per category of data: an EPC is a PropertyCredential ([02 §3.2](/specs/02-vc-data-model/), D4), and its instrument says that it is an EPC. Status list credentials are infrastructure, not a PDTF type. An Organisation has no credential type of its own; it is identified by its DID.

**No catch-all type.** Every field of the v3 schema has a home in an entity, and the schema generator fails the build if one does not ([01 §2.3](/specs/01-entity-graph/)). A grounded fact with no PDTF equivalent is kept in a `_grounded` sidecar on its entity ([07 §3.5](/specs/07-state-assembly/)), not in a generic credential.

---

## 2. What Changes from v1

| Aspect | PDTF v1 (Current) | PDTF 2.0 |
|--------|-------------------|-----------|
| **Data model** | Monolithic `pdtf-transaction.json` (~4,000 paths) | Entity graph: Transaction, Property, Title, Person, Organisation, plus role-embodying relationship credentials SellerCapacity, Offer, Gift, Representation, TransactionRole, and the standing PropertyTitleLink |
| **Claims** | OpenID Connect verified claims with pathKey:value REPLACE semantics | W3C Verifiable Credentials, each holding the answers to one instrument ([19](/specs/19-instruments/)) |
| **Meaning** | Carried by a field's place in one schema | Published for each answer, and followed by software across instruments ([20](/specs/20-meaning/)) |
| **Identity** | Platform account identifiers, no universal identifiers | DIDs (`did:web` for persons, organisations and transactions, hosted by account providers where they hold the key; `did:key` for a person holding their own) within a governed OpenID Federation |
| **Entity identifiers** | Internal database document IDs | URNs: `urn:pdtf:titleNumber:{value}`, `urn:pdtf:uprn:{value}` |
| **Verification** | Trust the platform serving the data | Cryptographic proof — verify the credential signature, check issuer trust via federation chain |
| **Credential exchange** | Platform-specific API calls | One property API between systems; OID4VCI and OID4VP for wallets ([11 §2](/specs/11-api-design/), provisional) |
| **Provenance** | OIDC-derived evidence schema (deeply nested) | Simpler evidence model reflecting actual usage patterns |
| **Access control** | Platform-enforced role checks | Per-credential `termsOfUse`, applied to the roles a party's relationship credentials give it |
| **Trust** | Single platform trust | OpenID Federation trust chain with property-specific trust marks |
| **Interoperability** | REST API, platform-specific | FAPI 2.0 security profile, MCP + OpenAPI interface, federation metadata discovery |
| **Data sync** | Platform-to-platform API calls | One home for each transaction's record, read there by every party ([11 §3.1](/specs/11-api-design/)). An encrypted spare copy is a later option (§12.4) |

The key shift is not "OIDC → DIDs" but **"platform-bound claims → portable credentials within a federated trust ecosystem."** DIDs remain useful as identifiers for organisations, transactions, and persons — but they sit within a governed federation, not as standalone trust roots.

---

## 3. Entity Graph

### 3.1 Core Entities

| Entity | Identifier | Schema | Description |
|--------|-----------|--------|-------------|
| **Transaction** | `did:web` | `v4/Transaction.json` | The intent to sell. Metadata, status, dates, and financial context (`saleContext`). References one Property and one or more Titles. One Property per Transaction is a provisional working assumption ([01 §9.1 Q2](/specs/01-entity-graph/), consultation [Q-MULTI-TITLE](/consultation/#q-multi-title)). DID document hosts service endpoints. |
| **Property** | `urn:pdtf:uprn:{uprn}` | `v4/Property.json` | The physical land and buildings. Physical facts, construction, energy, environmental. Governed by the "logbook test" — only facts that survive the transaction belong here. |
| **Title** | `urn:pdtf:titleNumber:{number}` | `v4/Title.json` | The legal right. Legal boundary, registered owner, tenure, charges. |
| **Person** | `did:web` (provider-hosted) or `did:key` | `v4/Person.json` | A natural person (seller, buyer). |
| **Organisation** | `did:web` | `v4/Organisation.json` | A company (conveyancer, estate agent, lender). Includes regulatory IDs (SRA, Companies House). Outside the v3 round trip: a participant's firm is on the Transaction roster, and the DID resolves to the Organisation. |

### 3.2 Relationship Credentials (Thin Assertions)

These are signed assertions linking a party to the transaction. They contain minimal data beyond the relationship they describe — and they are the **only** place a party's role is recorded.

| Entity | Identifier | Schema | Asserts | Role |
|--------|-----------|--------|---------|------|
| **SellerCapacity** | `urn:pdtf:capacity:{id}` | `v4/SellerCapacity.json` | This person/organisation sells, in this capacity (legal owner, executor, attorney…). Verified against `Title.registerExtract.proprietorship`. Issued for every seller. Revocable. | **implied**: Seller |
| **Offer** | `urn:pdtf:offer:{id}` | `v4/Offer.json` | These people made this offer, one or more of them jointly: amount, status, conditions, buyer circumstances. | **implied**: Buyer |
| **Gift** | `urn:pdtf:gift:{id}` | `v4/Gift.json` | This person gifts funds towards an offer, on these terms. | **implied**: Giftor |
| **Representation** | `urn:pdtf:representation:{id}` | `v4/Representation.json` | This party is instructed by that party. One per (representative, represented party) pair. Revocable. | explicit: which kind (Conveyancer, Estate Agent, Mortgage Broker…) |
| **TransactionRole** | `urn:pdtf:role:{id}` | `v4/TransactionRole.json` | This party takes this role, where no more specific relationship applies (Lender, Landlord, Tenant, Surveyor, Platform Support). | explicit: which role |
| **Mortgage** | URN (generated) | Future | Tied to Offer/buyer. Flagged for growth — not in initial implementation. | — |

### 3.3 Roles live on the credentials

The Transaction keeps an ordered **roster** of parties (`participants[]`), but the roster carries only what stays true of a party regardless of any relationship: their DID, a transaction-local id, and the firm they work for. Role is stored nowhere else than on the relationship credential that embodies it (01 §3.2, D32).

Why: a second copy would not be revoked. Firing a conveyancer means revoking their `Representation`. If the Transaction also recorded "Seller's Conveyancer" against that participant, revocation would remove the relationship and leave the role assertion standing. So dropping a credential from the graph gives back a transaction in which that party has no role and no relationship — which is exactly what revocation should mean.

**The two intents.** The Transaction is the seller's intent to sell, embodied by `SellerCapacity`. An Offer is a buyer's intent to buy; buyers participate *only* through Offers. Everyone else is linked to the party they act for — a buyer's conveyancer holds a `Representation` whose represented party is the buyer — and every credential references the Transaction directly. Nothing nests.

### 3.4 Access Control and Traversal

Because every role-bearing relationship is a credential that references the Transaction, the graph itself is the access control model. No central ACL is required.

Consider a mortgage lender who needs to view the property data to issue a formal mortgage offer:
1. **Decision in Principle:** The buyer has a decision in principle from the lender and mentions it with their `Offer`. PDTF defines no credential for it yet; a mortgage entity is future work ([01 §3.1](/specs/01-entity-graph/)).
2. **Participation:** If the offer is accepted, the lender is added to the roster and issued a `TransactionRole` credential (`role: "Lender"`). They don't have a `Representation` (they aren't acting *for* the buyer, they are funding them).
3. **Graph Resolution:** The `TransactionRole` shows the lender's place in the sale, and the TransactionCredential shows which property and titles that place reaches ([11 §4.4](/specs/11-api-design/), provisional). Inside the transaction the system serving it already holds both. Anywhere else the lender presents them once, for a short-lived token. The lender can then traverse the transaction graph and read the `Property` and `Title` VCs, subject to `termsOfUse`.

How a scoped, time-limited consent should sit on top of this for finer-grained access is an open consultation question (01 §9.2).

### 3.5 Entity Relationship Diagram

![PDTF 2.0 Entity Relationship Model](/diagrams/entity-graph.png)

### 3.6 Relationship Model

The relationship is **Transaction-centric**, not Property → Title → Transaction. This matters because:
- **Unregistered titles** exist — no title number, so no `urn:pdtf:titleNumber:*`. We need an identifier method for titles which are currently unregistered but for which title evidence is being gathered.
- A transaction may involve **multiple titles** (e.g. a house and its garage on separate titles), but always one property (01 §9.1 Q2; provisional, consultation Q-MULTI-TITLE).
- Property and Title are related **many-to-many** outside any sale. A flat's UPRN sits on its lease and on the block freehold, and the block freehold covers every flat. The standing **PropertyTitleLink** credential carries each pairing; HMLR issues it for registered titles, and the seller's conveyancer issues it for unregistered land (01 D34). It references no Transaction. `titlesToBeSold` selects the titles being sold from the linked titles.
- The DID-based relationship model handles this naturally — a Transaction DID document references its associated Property and Title identifiers.

```
Transaction (did:web:platform.example.com:transactions:*)
    ├── property       → Property (urn:pdtf:uprn:*)
    │                     (may have no title — new build, unregistered)
    ├── titlesToBeSold → Title[] (urn:pdtf:titleNumber:* OR urn:pdtf:unregisteredTitle:*)
    │                     (ordered; selected from the titles linked to the property)
    │
    ├── participants[] → Person (did:web:* or did:key:*) / Organisation (did:web:*)
    │     └── ROSTER: DID, local id, firm. No roles.
    │
    │   relationship credentials, each referencing the Transaction:
    │
    ├── SellerCapacity  seller → Person/Organisation           ⇒ Seller
    │     └── The capacity in which they sell. Verified against
    │         Title.registerExtract.proprietorship. The Transaction's
    │         Titles are "for sale" because someone with a
    │         SellerCapacity credential says so.
    │
    ├── Offer           buyers[] → Person/Organisation, offerId   ⇒ Buyer (each)
    │     └── amount, status, conditions, buyer circumstances
    │
    ├── Gift            donor → Person/Organisation, offerId   ⇒ Giftor
    │     └── gift terms the conveyancer must resolve
    │
    ├── Representation  representative → representedParty, role
    │     ├── role: "Seller's Conveyancer" / "Estate Agent"     (instructed by the seller)
    │     └── role: "Buyer's Conveyancer" / "Mortgage Broker"   (instructed by the buyer)
    │     (one per pair; the representative's firm is on the roster)
    │
    └── TransactionRole participant, role
          └── role: "Lender" / "Landlord" / "Tenant" / "Surveyor" / "Platform Support"
```

**Participation decomposed:** The old "Participation" entity is replaced by five precise relationship credentials, each referencing the Transaction. (The sixth relationship credential, PropertyTitleLink, references no Transaction; see above.)
- **SellerCapacity** — the capacity in which a party sells, linking a Person or Organisation DID to the Transaction (and optionally to a Title). The owner starts by asserting it; the account provider ([§6.6](#66-ecosystem-roles)) then verifies against Title.registerExtract.proprietorship (claim-vs-evidence separation). This is what establishes the right to sell.
- **Offer** — an offer to buy, naming every buyer who makes it. Joint buyers share one Offer, and each signs for it ([02 §3.7a](/specs/02-vc-data-model/)).
- **Gift** — a giftor's contribution towards an offer. Carries the giftor's `offerId` so that `Offer ⇒ Buyer` stays exact.
- **Representation** — one party instructed by another. The retainer is with the client, so a conveyancer is instructed by a person, not by an offer; a prospective buyer with no offer yet can still be represented. The credential model supports both Person and Organisation on either side.
- **TransactionRole** — a role with no instructing party: the lender, a landlord or tenant, platform support. Also the fallback until a more specific relationship is established, so that every party with a role holds exactly one role-bearing credential.

**Person vs Organisation:** Both can sell, buy, gift, represent, and hold a role. The difference is structural, not role-based: an Organisation has a Companies House identity, SRA registration, and PI insurance — attributes that don't belong on a Person entity. Both get relationship credentials; both can be on either side of a transaction.

### 3.7 Key Design Decisions

- **Buyers participate only through Offers** — no Participation entity for buyers. This models the real-world relationship: a buyer doesn't "participate" in the seller's transaction until they make an offer, and multiple offers can exist simultaneously. Buyers can be Persons or Organisations (companies buy property too).
- **SellerCapacity establishes the right to sell** — the seller asserts the capacity in which they sell, and their account provider issues the SellerCapacity credential linking their DID to the Transaction, after cross-referencing the proprietorship register ([02 §3.2.1, §3.4](/specs/02-vc-data-model/)). This is what puts a title "for sale". No separate "listing" entity is needed.
- **Role lives only on the relationship credential (D32)** — the roster has no `role` field. Revoking the credential removes the role with it.
- **ID-keyed collections** — v4 moves from arrays (participants[], searches[]) to ID-keyed maps (like current offers). Where order carried meaning it lives on the Transaction's reference lists. Breaking change to schema structure but not to the underlying data — path handling code updates required.
- **Property-level VCs** — EPC, flood risk, searches etc. are Property VCs, each answering its own instrument, not first-class entity VCs. A primary source that starts to issue for itself uses the instrument its proxy used ([04 §11.2](/specs/04-openid-federation/)).

### 3.8 Entity Separation Principle — The Logbook Test

The governing question for field assignment: **"Does this fact travel with the property to a new owner?"**

- **Property** = enduring facts (the "logbook"): EPC, flood risk, build info, legal questions, fixtures & fittings, environmental data. If a new buyer inherits it, it's a Property fact.
- **Title** = legal title facts: title number, extents (geoJSON), register extract (including proprietorship as evidence), ownership type (freehold/leasehold), leasehold terms and restrictions, isFirstRegistration, mortgage/charge information. The existing branch 263 work already merges `ownershipsToBeTransferred` into the Title entity.
- **Transaction** = this-sale facts: numberOfSellers, numberOfNonUkResidentSellers, outstandingMortgage, existingLender, hasHelpToBuyEquityLoan, isLimitedCompanySale. None of these pass the logbook test — they describe this specific transaction, not the property itself.
- **SellerCapacity** = the capacity in which a Person or Organisation sells (`sellersCapacity.capacity`, `dateBecameOwnerOrAuthority`). The owner starts by asserting this themselves — their claim is what establishes the right to sell. The evidence (proprietorship register) lives on the Title entity — SellerCapacity is the claim, Title holds the evidence.

### 3.9 Existing Work

The entity decomposition is already in progress on the schemas repo:
- **Branch:** `263-extract-separate-entity-schemas-from-combinedjson-in-preparation-for-pdtf-20`
- **120 files changed**, 224K lines added
- Extraction utility: `src/utils/decomposeSchema.js` (576 lines)
- Entity overlay system: per-entity overlay directories with form-specific overlays
- Tests: entity validation, overlay application, extension handling
- V4 entity schemas at the time of that branch: Transaction, Property, Title, Person, and the since-withdrawn Participation (Offer not yet created). The relationship credentials above replace Participation ([01](/specs/01-entity-graph/))

---

## 4. Verifiable Credentials

### 4.1 W3C VC Data Model

Each piece of property data becomes a signed Verifiable Credential. PDTF defines property-specific credential types within the W3C VC Data Model v2.0, in compacted JSON-LD, issued and presented using OpenID protocols (see §4.5). The example below is the credential document. Under the provisional securing mechanism (§4.4, [02 §2.4](/specs/02-vc-data-model/)) it is the payload of a JOSE-signed JWT:

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2",
    "https://trust.propdata.org.uk/ns/instruments/energyPerformanceCertificate/v1"
  ],
  "id": "urn:pdtf:vc:9b2e4f71-3c5a-4d8e-a1f6-2b7c9d0e3f45",
  "type": ["VerifiableCredential", "PropertyCredential"],
  "issuer": "did:web:adapters.propdata.org.uk:epc",
  "validFrom": "2026-03-23T06:30:00Z",
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/instruments/energyPerformanceCertificate/response/1.json",
    "type": "JsonSchema"
  },
  "credentialStatus": {
    "id": "https://adapters.propdata.org.uk/status/epc/12345#67890",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "67890",
    "statusListCredential": "https://adapters.propdata.org.uk/status/epc/12345"
  },
  "credentialSubject": {
    "id": "urn:pdtf:uprn:100023456789",
    "ratings": {
      "currentEnergyRating": "C",
      "currentEnergyEfficiency": 72
    }
  },
  "evidence": [{
    "type": "ElectronicRecord",
    "source": "get-energy-performance-data.communities.gov.uk",
    "retrievedAt": "2026-03-23T06:30:00Z",
    "method": "API",
    "documentType": "energyPerformanceCertificate",
    "documentIssuer": { "name": "Energy Performance of Buildings Register" },
    "documentReference": "1234-5678-9012-3456-7890"
  }],
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "public",
    "pii": false
  }]
}
```

`credentialSchema` names the instrument whose questions these are ([19](/specs/19-instruments/)), and the contexts lead from each answer to its published meaning (§4.6). The signature is the enclosing JWS ([02 §9](/specs/02-vc-data-model/)), not an embedded `proof`.

### 4.2 Relationship to OpenID Verified Claims

PDTF v1 used OpenID Connect verified claims with a `pathKey:value` model. PDTF 2.0 moves to W3C Verifiable Credentials, but the transition is enabled — not complicated — by the OpenID ecosystem's own evolution. OID4VCI and OID4VP now provide standard protocols for moving VCs into and out of wallets, so PDTF credentials can live within the same ecosystem as the v1 OIDC claims, in a more expressive and portable format.

Implementers migrating from v1 should note:
- The answers to an instrument, in `credentialSubject`, replace `claimPath` + `claimValue` ([02 §12](/specs/02-vc-data-model/))
- The `evidence` model simplifies the deeply nested OIDC evidence schema
- `termsOfUse` carries the same confidentiality/PII/role semantics as before
- The `credentialStatus` entry adds revocation capability, which v1 lacked ([14 §1](/specs/14-credential-revocation/))
- The issuer's signature adds cryptographic verification, which v1 lacked ([02 §2.4](/specs/02-vc-data-model/))

### 4.3 Claims Representation — Sparse Objects + Dependency Pruning

**Decision (Q1.1, December 2026):** Move away from pathKey:value REPLACE semantics to sparse objects with MERGE semantics and schema-driven dependency pruning. The rule is stated in [02 §5](/specs/02-vc-data-model/) and the algorithm in [07 §6](/specs/07-state-assembly/). It governs how facts are composed. What an issuer signs is a response to an instrument, and the facts are derived from it ([07 §3.6](/specs/07-state-assembly/)).

**Current approach (v1):**
```json
{ "claimPath": "/propertyPack/heating/heatingSystem/heatingType", "claimValue": "Central heating" }
{ "claimPath": "/propertyPack/heating/heatingSystem/centralHeatingDetails/fuelType", "claimValue": "Mains gas" }
```
When `heatingType` changes from "Central heating" to "None", the `centralHeatingDetails` claim still exists in the database — REPLACE only overwrites the specific path.

**New approach (v2).** A later response says there is no heating, and its facts give this sparse object for the property:
```json
{
  "heating": {
    "heatingSystem": {
      "heatingType": "None"
    }
  }
}
```
State assembly uses MERGE semantics. A **dependency pruning pass** then strips `centralHeatingDetails` because the schema's `oneOf` discriminator on `heatingType` makes it irrelevant when value is "None".

**Why this matters:** The pruning pass is the clean, spec-compliant way to handle dependent data. It requires implementers to understand schema discriminators, but the reference implementation will handle it and the alternative (REPLACE semantics with potential stale nested data) is worse.

### 4.4 Credential Format & Securing Mechanism

:::caution[Provisional: consultation Q-CREDENTIAL-FORMAT]
The credential format and securing mechanism are stated once, in [02 §2.4](/specs/02-vc-data-model/). This section summarises them and does not restate the decision.
:::

PDTF's working choice for its own credentials is the **W3C VC Data Model 2.0 in compacted JSON-LD**, secured by an **enveloping JOSE signature** (`vc+jwt`, VC-JOSE-COSE), which every issuer MUST produce; an embedded **Data Integrity** proof MAY be added alongside it. Revocation uses the **W3C Bitstring Status List** ([14 §1](/specs/14-credential-revocation/)). The choice is provisional pending consultation [Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format).

The JSON-LD data model is chosen for semantic grounding: the `@context` carries each field's meaning inside the signed credential, which is what lets claims built to different schemas interoperate (§4.6). The previous working assumption, SD-JWT VC, has no equivalent. Data minimisation comes from fine-grained credentials rather than per-field selective disclosure. Credentials in other formats, including mdoc and SD-JWT VC, are verified natively as first-class credentials (§4.7).

Where JWS/JWT appears in PDTF 2.0:

- **Credentials.** Each PDTF credential is issued as a JWS over the credential document (`vc+jwt`); a Data Integrity proof may be added alongside it ([02 §9](/specs/02-vc-data-model/)).
- **Status lists.** Bitstring Status List credentials, secured the same way ([14](/specs/14-credential-revocation/)).
- **Presentations.** A Verifiable Presentation secured as `vp+jwt`, signed by the holder's key over the verifier's nonce and audience. In OpenID4VP it travels in the VP Token.
- **OpenID Federation.** Entity Statements and Trust Marks are signed JWTs by definition. This is the federation layer, not the credential layer.

### 4.5 Credential Issuance and Presentation Protocols

Systems exchange PDTF credentials through one small property API, and use OpenID4VCI and OpenID4VP where a person's wallet or an identity from another framework is involved. [11 §2](/specs/11-api-design/) is the single statement of that division and its reasons (D37; provisional, consultation Q-EXCHANGE). The rest of this section covers the wallet protocols.

**OID4VCI (OpenID for Verifiable Credential Issuance)** — how a credential is issued into a wallet:
- An account provider or data provider that offers it publishes credential issuer metadata at `/.well-known/openid-credential-issuer`. Offering it is optional
- Credential formats for PDTF's own credentials: `jwt_vc_json-ld` (VCDM 2.0 in JSON-LD, secured as `vc+jwt`), and `ldp_vc` for the optional Data Integrity addition, which the current reference libraries emit (provisional per [02 §2.4](/specs/02-vc-data-model/))
- Credential types are PDTF-defined: `SellerCapacityCredential`, `RepresentationCredential`, etc.

**OID4VP (OpenID for Verifiable Presentations)** — how a credential is presented from a wallet:
- A person presents credentials to prove who they are, or their relationship to a transaction
- The verifier's DCQL query names the credentials required. `credential_sets` expresses required combinations and alternatives, and one query can mix formats, for example an identity credential as an mdoc with a PDTF relationship credential ([02 §15.3](/specs/02-vc-data-model/))
- The VP Token carries the requested credentials, each with its holder's proof of possession
- OpenID4VP 1.0's W3C format profiles cite VCDM 1.1. PDTF publishes a profile note for a JSON-LD VCDM 2.0 credential secured as `vc+jwt` ([02 §13.4](/specs/02-vc-data-model/))

```json
{
  "dcql_query": {
    "credentials": [
      {
        "id": "identity",
        "format": "mso_mdoc",
        "meta": { "doctype_value": "org.iso.18013.5.1.mDL" },
        "claims": [
          { "path": ["org.iso.18013.5.1", "family_name"] },
          { "path": ["org.iso.18013.5.1", "given_name"] },
          { "path": ["org.iso.18013.5.1", "birth_date"] }
        ]
      },
      {
        "id": "participation",
        "format": "jwt_vc_json",
        "meta": {
          "type_values": [
            ["https://trust.propdata.org.uk/ns/pdtf/v2#SellerCapacityCredential"],
            ["https://trust.propdata.org.uk/ns/pdtf/v2#RepresentationCredential"]
          ]
        }
      }
    ],
    "credential_sets": [
      { "options": [["identity", "participation"]] }
    ]
  }
}
```

The `format` value for the PDTF credential is illustrative until the profile note fixes it.

### 4.6 Semantic Grounding and Schema Neutrality

:::caution[Provisional: consultation Q-GROUNDING]
Stated in [01 §2.4](/specs/01-entity-graph/), [02 §10](/specs/02-vc-data-model/) and [19 §6, §7](/specs/19-instruments/), and explained in [20](/specs/20-meaning/). This section summarises them.
:::

A schema path is not a meaning. The same fact reaches a transaction from a property information form, the register, a search, a lease and an enquiry, and each puts it somewhere different. PDTF therefore grounds the meaning of each answer, not just its position: each is decomposed into its parts (what it is about, the thing or event, its kind, the relation, the part or place, the time, and who says so) and each part is anchored to a recognised standard where one exists, such as schema.org, PROV-O, ISO 19152 LADM, W3C BOT, OWL-Time, legislation.gov.uk or the HM Land Registry register structure. Where none exists, a provisional term is minted with mappings to the nearest standards, and proposed to a body others trust. The grounding is published as the JSON-LD context, an SSSOM mapping set and term definitions, and each term states its level of authority, from legislature down to a single organisation ([02 §10](/specs/02-vc-data-model/)). The work is in draft, and its state is in [02 §10.6](/specs/02-vc-data-model/).

Grounding is what makes PDTF **schema-neutral**. Any organisation can publish its own form or schema as an instrument, with terms of its own where no shared one fits, and a reader that has never seen it can still learn what each answer is about ([19 §7](/specs/19-instruments/)). One grounding per scheme replaces a mapping from every scheme to every other. The entities, their identifiers and the relationship credentials are shared; the vocabulary is open. The same conditions could serve as interoperability criteria across Smart Data sectors.

### 4.7 Other Credential Formats and General-Purpose Wallets

:::caution[Provisional: consultation Q-OTHER-FORMATS]
Stated in [02 §15.2–15.3](/specs/02-vc-data-model/). This section summarises it.
:::

PDTF's credentials are one kind of evidence in a wider property-data trust ecosystem. Credentials in other formats and verification wrappers are first-class: an ISO/IEC 18013-5 mobile driving licence, an SD-JWT VC from the EU Digital Identity Wallet, or a W3C credential from another sector is verified natively, in its own format and against its own trust framework, and its data elements are grounded in the same ontologies so they can be used alongside PDTF facts. Nothing is re-issued as a PDTF credential.

General-purpose wallets will hold several formats, and a transaction often needs an identity credential and property credentials together. OpenID4VP lets one request mix formats, and PDTF binds the credentials in a combined presentation to one holder by presentation (one response, the same nonce and audience) and by attribute matching, recorded as evidence, until a standard cryptographic mechanism exists. The account provider that procured a person's identity check can also issue an `IdentityBindingCredential`, its signed assertion that the person's PDTF DID and the identity credential belong to the same person, so that the binding can be relied on later without the identity credential being presented again. A custodial cloud wallet can hold PDTF credentials next to other credentials that allow remotely held keys. It cannot hold a UK mobile driving licence, which is bound to the person's device, so the identity credential may come from a second wallet in the same presentation.

---

## 5. Identifiers & Discovery

### 5.1 DID Methods

DIDs serve as identifiers for organisations, persons, and transactions within the PDTF ecosystem. They are not standalone trust roots — trust is established through the OpenID Federation chain (§6), and DIDs provide the cryptographic binding between an entity and its keys.

| Entity             | DID Method           | Example                                           | Resolution                                                                                     |
|--------------------|----------------------|---------------------------------------------------|------------------------------------------------------------------------------------------------|
| Persons            | `did:web` or `did:key` | `did:web:platform.example.com:people:4f7a2c91` or `did:key:z6Mkh...abc` | `did:web` hosted by the person's account provider, which holds the key (the default); `did:key`, self-resolving, for a person holding their own key. Working assumption in [02 §3.2.1](/specs/02-vc-data-model/), provisional, consultation Q-CONSUMER-WALLET |
| Organisations      | `did:web`            | `did:web:platform.example.com:orgs:a81f03b7` or `did:web:smithandjones.co.uk` | Under the account provider's domain when it manages the firm (the default, [03 D35](/specs/03-did-methods/)); at the firm's own domain when self-hosting identity |
| Transactions       | `did:web`            | `did:web:platform.example.com:transactions:abc123`         | Hosted DID document at `https://platform.example.com/transactions/abc123/did.json`                      |
| Trusted Adapters   | `did:web`            | `did:web:adapters.propdata.org.uk:hmlr`           | Hosted DID document with service endpoints for VC requests + federation entity configuration   |

### 5.2 URN Scheme

```
urn:pdtf:uprn:{uprn}           → Property identifier
urn:pdtf:titleNumber:{number}  → Title identifier
urn:pdtf:capacity:{uuid}       → SellerCapacity (⇒ Seller)
urn:pdtf:offer:{uuid}          → Offer (⇒ Buyer)
urn:pdtf:gift:{uuid}           → Gift (⇒ Giftor)
urn:pdtf:representation:{uuid} → Representation (representative ↔ represented party, role)
urn:pdtf:role:{uuid}           → TransactionRole (participant, role)
```

### 5.3 Discovery Model

Discovery in PDTF 2.0 combines OpenID Federation metadata resolution with DID document resolution:

1. **Federation metadata** — resolve the entity's OpenID Federation entity configuration at `/.well-known/openid-federation`. This establishes trust (is this entity part of the federation?) and capabilities (what credential types does it issue?).

2. **DID document** — resolve the entity's DID document for cryptographic keys and service endpoints. For `did:web` entities, this is at the standard `did.json` path.

3. **Service endpoints** — the DID document lists each operation the entity offers, such as ordering from a data provider or reading from a repository ([03 §6](/specs/03-did-methods/), [11 §3](/specs/11-api-design/)). An issuer that also issues into wallets publishes OID4VCI metadata at `/.well-known/openid-credential-issuer`.

For a transaction, the discovery flow is:
```
Transaction DID (did:web:platform.example.com:transactions:abc123)
  → DID Document (keys, service endpoints including PDTF API and MCP)
  → Federation entity configuration (trust chain, trust marks)
```

Finding a transaction, or the holders of facts about a property or title, from the subject's identifier alone is subject discovery. Its working assumption, a query that each repository answers for itself, is stated in [03 §6.5](/specs/03-did-methods/) (provisional, consultation Q-SUBJECT-DISCOVERY).

### 5.4 Access Control

To access restricted or confidential VCs (or the pre-composed state derived from them), a requester must:

1. **Prove control of its DID**, by authenticating with a key from its DID document ([11 §4.1](/specs/11-api-design/))
2. **Hold a role that counts** — a SellerCapacity, Offer, Gift, Representation or TransactionRole credential on the transaction, unrevoked ([14 §1](/specs/14-credential-revocation/)) and meeting the conditions of [11 §4.3](/specs/11-api-design/). The system uses the credentials it already holds. Where it holds none, the requester presents them in exchange for a short-lived token ([11 §4.2](/specs/11-api-design/))
3. **Ask for something that role reaches** — the transaction, its property and titles, and the parties to it ([11 §4.4](/specs/11-api-design/))
4. **Pass `termsOfUse` filtering** — the system returns only VCs whose `termsOfUse` policy permits access for the requester's role, or that is `partyOnly` and names the requester in `recipients`, for which no role is needed ([02 §7.7](/specs/02-vc-data-model/))

Only VCs whose issuer marked them `public` can be read without authentication. No kind of data is open or restricted in itself: each VC is served under the policy its issuer signed ([02 §7.1](/specs/02-vc-data-model/), D46). The levels are stated in [02 §7.2–7.3](/specs/02-vc-data-model/) (provisional, consultation Q-ACCESS-CONTROL), and [02 §7.9](/specs/02-vc-data-model/) is guidance for issuers on choosing one.

---

## 6. Trust Architecture

### 6.1 Federated Trust via OpenID Federation

PDTF 2.0 uses **[OpenID Federation 1.0](https://openid.net/specs/openid-federation-1_0.html)** as its trust infrastructure. The federation model establishes who is authorised to issue which property credentials, using a chain of signed entity statements from a trust anchor down to leaf entities.

```
                    ┌──────────────────────────┐
                    │  Trust Anchor             │
                    │  (propdata.org.uk)        │
                    │  ──────────────────       │
                    │  Entity Configuration     │
                    │  + Trust Mark Issuer      │
                    └──────────┬───────────────┘
                               │ subordinate statement
                    ┌──────────▼───────────────┐
                    │  Intermediate Entity      │
                    │  (sector authority, e.g.  │
                    │   property data services) │
                    └──────────┬───────────────┘
                               │ subordinate statement
                    ┌──────────▼───────────────┐
                    │  Leaf Entity              │
                    │  (adapter / issuer)       │
                    │  ──────────────────       │
                    │  Entity Configuration     │
                    │  + Trust Marks held       │
                    └──────────────────────────┘
```

**How it works:**

1. The **Trust Anchor** publishes its entity configuration at `https://propdata.org.uk/.well-known/openid-federation`, containing its signing keys and federation policy.

2. The Trust Anchor issues **subordinate entity statements** for each authorised entity in the federation — these are signed JWTs that bind the subordinate's identifier to its metadata and any constraints.

3. Each **leaf entity** (adapter, issuer) publishes its own entity configuration at its domain, including the trust marks it holds.

4. A **verifier** resolves the trust chain by fetching the leaf entity's configuration, walking up through subordinate statements to the trust anchor, and validating signatures at each level.

**Entity configuration example (adapter):**

```json
{
  "iss": "https://adapters.propdata.org.uk/hmlr",
  "sub": "https://adapters.propdata.org.uk/hmlr",
  "iat": 1713186000,
  "exp": 1744722000,
  "jwks": {
    "keys": [{
      "kty": "OKP",
      "crv": "Ed25519",
      "x": "O2onvM62pC1io6jQKm8Nc2UyFXcd4kOmOsBIoYtZ2ik",
      "kid": "hmlr-adapter-key-1",
      "use": "sig"
    }]
  },
  "metadata": {
    "openid_credential_issuer": {
      "credential_issuer": "https://adapters.propdata.org.uk/hmlr",
      "credential_endpoint": "https://adapters.propdata.org.uk/hmlr/credential",
      "credentials_supported": [{
        "format": "jwt_vc_json-ld",
        "credential_definition": {
          "@context": ["https://www.w3.org/ns/credentials/v2", "https://trust.propdata.org.uk/ns/pdtf/v2"],
          "type": ["VerifiableCredential", "TitleCredential"]
        },
        "cryptographic_binding_methods_supported": ["did:key", "did:web"]
      }]
    }
  },
  "trust_marks": [{
    "trust_mark_type": "https://propdata.org.uk/trust-marks/pdtf-verified-issuer",
    "trust_mark": "eyJhbGciOiJFZERTQSIs..."
  }],
  "authority_hints": ["https://propdata.org.uk"]
}
```

### 6.2 Property Trust Marks

Trust marks are the PDTF-specific mechanism for expressing what an entity is authorised to do within the property ecosystem. They use the OpenID Federation trust mark standard (see [Sub-spec 04](/specs/04-openid-federation/)).

Each trust mark is a signed JWT issued by the trust anchor (or a delegated trust mark issuer), asserting that an entity meets the requirements for a specific role.

:::note[Catalogue: provisional, consultation Q-TRUST-MARKS]
The trust mark catalogue is stated once, in [04 §5](/specs/04-openid-federation/): `pdtf-verified-issuer`, `account-provider` and `regulated-conveyancer`, with `orchestrator` and `repository` proposed. It is provisional pending consultation [Q-TRUST-MARKS](/consultation/#q-trust-marks). Data-category authority, such as title data or EPC data, is not a separate trust mark. It is the instruments named in `pdtf_authority.authorised_instruments` inside a `pdtf-verified-issuer` mark.
:::

**Trust mark structure** (see [04 §5.1](/specs/04-openid-federation/)):

```json
{
  "iss": "https://propdata.org.uk",
  "sub": "https://adapters.propdata.org.uk/hmlr",
  "trust_mark_type": "https://propdata.org.uk/trust-marks/pdtf-verified-issuer",
  "iat": 1713186000,
  "exp": 1713790800,
  "ref": "https://propdata.org.uk/trust-marks/pdtf-verified-issuer/policy",
  "pdtf_authority": {
    "authorised_instruments": [
      {
        "instrument": "https://trust.propdata.org.uk/schemas/instruments/titleRegister.json",
        "trust_level": "trusted_proxy",
        "proxy_for": "https://hmlr.gov.uk",
        "sources": ["landregistry.data.gov.uk"]
      }
    ]
  }
}
```

The `pdtf_authority` claim is a PDTF extension to the standard trust mark. It names the **instruments** the issuer may issue ([02 §4.4](/specs/02-vc-data-model/)): which certificates, register entries, searches or reports, and for each its trust level and the source it stands in for. This is PDTF's domain-specific contribution to the trust mark: not just "this entity is a verified issuer" but "this entity is authorised to issue this certificate, on behalf of this source".

### 6.3 Issuer Accreditation

How an entity obtains trust marks and joins the federation:

**Phase 1 (bootstrap):**
1. Entity applies to the trust anchor operator (initially propdata.org.uk)
2. Trust anchor verifies the entity's identity and authorisation (e.g. SRA registration for conveyancers, contractual relationship for data adapters)
3. Trust anchor issues a subordinate entity statement and the appropriate trust marks
4. Entity publishes its entity configuration referencing the trust anchor

**Phase 2+ (federated governance):**
1. A property sector governance body operates the trust anchor
2. Multiple trust mark issuers may exist (e.g. SRA issues `regulated-conveyancer` trust marks directly)
3. Trust chains can be deeper — a sector authority issues subordinate statements for categories of issuers

All federation metadata is signed-JWT-based: Entity Configurations, Subordinate Entity Statements, and Trust Marks. See [Sub-spec 04: OpenID Federation](/specs/04-openid-federation/) for the full trust architecture.

### 6.4 Trust Infrastructure Comparison

| | OpenID Federation (PDTF) | EBSI Root-TAO / TAO |
|---|---|---|
| Trust anchor | Trust Anchor Entity Statement | Root TAO (governmental) |
| Authority scope | Trust marks + metadata_policy | VerifiableAccreditation VC |
| Discovery | HTTP `.well-known/openid-federation` chain resolution | DID resolution + on-chain registry |
| Chain depth | Flexible (n levels) | Fixed 3-tier (Root TAO → TAO → TI) |
| Chain format | Signed JWTs (Entity Statements) | VCs (accreditations are VCs) |
| Revocation of trust | Expire/withdraw Entity Statement | Revoke the accreditation VC |
| Governance | Federated (each anchor sets policy) | Centralised (EU institutional) |
| Infrastructure | HTTPS endpoints | Permissioned blockchain (EBSI ledger) |
| UK ecosystem fit | **High** (OIDC-native, UK gov direction) | Low (EU-centric, blockchain dependency) |

**Why OpenID Federation is the right choice:**

OpenID Federation provides:
- **Signed trust chains** — every level of the chain is cryptographically verifiable, not just the leaf credentials
- **Decentralised governance** — each trust anchor sets its own policy; no single registry to control
- **Ecosystem alignment** — UK Smart Data, GOV.UK Wallet, and EUDI are all converging on OpenID Federation
- **Credential-format agnostic** — the trust chain is about the issuer, not the credential, so it serves Data Integrity and JOSE-secured W3C credentials, SD-JWT VCs and other formats alike
- **Existing infrastructure** — plugs into OAuth/OIDC infrastructure that platforms already operate

**Why not EBSI's model:**

EBSI's Root-TAO/TAO hierarchy is conceptually elegant — trust chains are VCs all the way down. But it requires a permissioned blockchain, assumes governmental top-down accreditation, and carries schema overhead that doesn't fit the UK property ecosystem's lateral trust relationships.

### 6.5 Three-Phase Evolution

**Phase 1 (now): One Operator Holding Every Role**
- A single operator holds every ecosystem role of [§6.6](#66-ecosystem-roles) and runs the interim Trust Anchor at `https://propdata.org.uk` ([04 §3](/specs/04-openid-federation/); who operates it is held open by consultation [Q-TRUST-ANCHOR](/consultation/#q-trust-anchor))
- Existing collectors become credential issuers (adapters) as leaf entities
- Each adapter holds trust marks issued by the trust anchor
- Federation metadata is served from the Trust Anchor's `.well-known/openid-federation` and federation endpoints
- That operator is the sole account provider for user DIDs
- "Map-and-wrap": call existing APIs (HMLR OC1, EPC API, EA flood), issue as signed VCs

**Phase 2 (medium-term): Federated Governance**
- Property sector governance body operates the trust anchor (or becomes a higher-level trust anchor above the Phase 1 operator)
- Multiple organisations can run adapters (search providers, data aggregators, account providers) — each with their own entity configuration and trust marks
- Adapters hosted independently (`adapters.propdata.org.uk`) with their own federation metadata
- SRA/CLC issue `regulated-conveyancer` trust marks directly
- Multiple account providers for user DIDs

**Phase 3 (future): Government Sources as Trust Anchors**
- HMLR, MHCLG, Environment Agency publish their own federation entity configurations
- They become trust anchors or intermediate entities in their own right, issuing credentials directly
- Trust marks for adapter proxies carry `proxy_for` indicating the primary source
- Primary source credentials carry higher trust weight than proxy credentials
- Verifiers can resolve trust chains to government sources without intermediaries

### 6.6 Ecosystem Roles

:::note[Proposed: the roles an organisation can hold in the framework]
This section is the single statement of the framework's ecosystem roles: what each role does, what it issues and hosts, how a verifier recognises it, and which roles one organisation can hold together. Other sub-specs use these names. It describes roles, not operators: who holds each role, and how many organisations hold it, is not decided here. The trust marks it relies on are part of the catalogue held open by consultation [Q-TRUST-MARKS](/consultation/#q-trust-marks), and who operates the Trust Anchor is held open by [Q-TRUST-ANCHOR](/consultation/#q-trust-anchor).
:::

The framework has two sets of roles. **Transaction roles** (Seller, Buyer, Conveyancer, Lender and the rest) are what a party is *in a sale*, and live on relationship credentials ([16 §6.2](/specs/16-framework-ontology/)). **Ecosystem roles**, below, are what an organisation *does for the framework*: issue data, hold accounts, run transactions, hold credentials for others, accredit, or rely. A product or service is not a role: one service often covers several (§6.6.3). A conveyancing firm is a Conveyancer in a sale and may also be an orchestrator, an account provider and a relying party in the ecosystem.

**Roles are held by federation entities, not by organisations.** Each role an organisation holds is held by a federation entity with its own Entity Configuration, Trust Marks and keys ([04 §4](/specs/04-openid-federation/)). One organisation can run several entities. Because each role is a separate entity, a role can be accredited, suspended, withdrawn or handed to another organisation without disturbing the others, and a verifier can see which roles one organisation holds.

#### 6.6.1 The Roles

| Role | What it does | Issues | Hosts | Recognised by |
|---|---|---|---|---|
| **Trust Anchor** | Publishes the federation's root statements and the rules for admission. Holds no data and serves no credentials | Entity Statements for its subordinates | Federation endpoints, the bootstrap bundle ([04 §3, §9.3](/specs/04-openid-federation/)) | Its key, pinned by verifiers |
| **Trust Mark issuer** | Accredits entities for a role against published criteria ([04 §10.5](/specs/04-openid-federation/)). May be the Trust Anchor or a body it authorises, such as a regulator for conveyancers | Trust Marks | The mark policy at its `ref` URL | Named as a mark issuer in the Trust Anchor's configuration |
| **Data provider** | Issues credentials about assets. A primary source issuing from its own records is a `root_issuer`; an adapter reproducing a source that does not issue is a `trusted_proxy` and names the source in `proxy_for` ([04 §8](/specs/04-openid-federation/)) | Responses to the instruments it is authorised for, as Property and Title credentials, and PropertyTitleLink credentials where the link's rule makes it the issuer ([01 §3.2](/specs/01-entity-graph/)) | Its status lists, and an order endpoint ([11 §5](/specs/11-api-design/)) where it fetches data on request | `pdtf-verified-issuer`, naming each instrument and its trust level |
| **Account provider** | Holds accounts for persons and firms that do not run their own infrastructure: hosts their DIDs, holds their keys, and signs their assertions only on their action ([02 §3.2.1](/specs/02-vc-data-model/); [06 §3.2](/specs/06-key-management/)). Verifies identity and binds it to the DID | IdentityBinding and SellerCapacity credentials; a person's or firm's own credentials, under that party's DID | Hosted DID documents (`did:web:{provider}:…`), and the status lists for what it issues | `account-provider`, with `delegation.hosted_dids` ([04 §5.4](/specs/04-openid-federation/)) |
| **Orchestrator** | Runs a transaction. Mints the Transaction DID, hosts its DID document and service endpoints, keeps the roster, admits parties by issuing role credentials, and records milestones. "Orchestration" in other descriptions of a property data exchange | TransactionCredential and TransactionRole credentials | The Transaction DID document and its `PdtfTransactionEndpoint` ([03 §4.3, §6.1](/specs/03-did-methods/)); the transaction's credentials, unless it has chosen a repository as the home of the record ([11 §3.1](/specs/11-api-design/)) | `orchestrator` (proposed, [04 §5](/specs/04-openid-federation/)) |
| **Repository** | Holds credentials about subjects on behalf of others, and answers subject queries ([03 §6.5](/specs/03-did-methods/)). A repository that keeps Property and Title credentials after a sale completes is a *custodian* for the enduring record | Nothing of its own. It serves what others issued, under their access policies ([07 §4.5](/specs/07-state-assembly/)) | Credentials it holds for others; a `PdtfSubjectQuery` service | `repository` (proposed, [04 §5](/specs/04-openid-federation/)) |
| **Relying party** | Requests credentials, verifies them, composes state and acts on it: a lender, a conveyancer, a valuer, a buyer. Publishes its acceptance policies ([14 §16.4](/specs/14-credential-revocation/)) and may be issued credentials it can rely on ([02 §7.8](/specs/02-vc-data-model/)) | Nothing required | Nothing required | Its role credential in the transaction; no Trust Mark is needed to rely |
| **Holder** | A person or firm holding its own credentials in a wallet, under a key it controls (`did:key`, or its own `did:web`) | Its own assertions | Its own DID document, if `did:web` | Its DID; no Trust Mark is needed |

A Trust Mark is needed to **issue** on behalf of others or to **host** for others, never to **hold** or to **rely**. That keeps entry to the framework open for parties that only take part in sales (R-PARTICIPATION), and confines accreditation to the roles whose failure affects someone else.

The repository is not called a hub. In descriptions of property data exchange a hub usually also runs transactions, which here is the orchestrator's role. Holding credentials and running a transaction are separable, and a repository can hold the enduring record of a property between sales, when there is no transaction to run. An existing data hub (§11) usually holds both roles.

#### 6.6.2 The Orchestrator

The orchestrator is the role earlier versions of this specification called "the platform hosting the transaction". It carries the most authority over a sale, because it decides who is admitted.

- **One orchestrator per Transaction.** The Transaction DID is minted under the orchestrator's domain, and its DID document names the orchestrator as `controller`. Other systems taking part in the sale are parties to it, through a TransactionRole such as `platformSupport` ([16 §6.2](/specs/16-framework-ontology/)), or repositories holding its credentials. They do not issue role credentials for it.
- **Admission on published criteria.** Sellers, buyers, giftors and representatives join by their own relationship credentials, and need no admission from the orchestrator ([11 §4.3, §8](/specs/11-api-design/)). A party whose role rests on a TransactionRole, such as a lender, is admitted by the orchestrator, which issues that credential on evidence of the role, such as an accepted Offer. It publishes the evidence it accepts for each role, records each refusal with the reason, and gives the refused party that record, as a Trust Mark issuer does ([04 §10.5](/specs/04-openid-federation/)). An orchestrator that could refuse a party holding the evidence it publishes would be the single point of refusal R-PARTICIPATION tests for.
- **The record can be held elsewhere.** An orchestrator can choose a repository as the home of a transaction's record. It then runs the sale and has no right to read the record by reason of running it ([11 §3.1](/specs/11-api-design/)).
- **Withdrawal.** When a party leaves the sale, the orchestrator revokes its role credential, which removes its access ([14 §7](/specs/14-credential-revocation/)).
- **Change of orchestrator.** How a Transaction moves to another orchestrator, for example when a firm changes system mid-sale, is not yet specified. The DID cannot move without changing its identifier, so the likely route is a successor Transaction DID that names its predecessor in `alsoKnownAs`, with role credentials reissued under it. This is left open.

#### 6.6.3 Holding Several Roles

A product or service is not a role. A service sold to firms commonly covers several roles at once: a case-management or transaction-management system may be orchestrator, account provider and repository for the firms that use it; a data hub may be orchestrator and repository; a search or data service is a data provider, as a `trusted_proxy` for sources that do not issue. The framework recognises each role separately. A service runs one federation entity per role it holds, is accredited for each by its own Trust Mark, and conforms role by role ([15](/specs/15-conformance-testing/)). Nothing requires a service to cover only one role, and nothing requires a firm to take every role from one service: a firm can use one service as its orchestrator and another as its account provider.

Where a service runs a role for a customer, for example as an orchestrator under the customer firm's own domain, the Trust Mark names the organisation accountable for that role's conduct. Whether that is the service's operator or its customer is not decided here; it is for each mark's policy to state ([04 §10.5](/specs/04-openid-federation/)).

Most organisations will hold more than one role, and most combinations are ordinary. A few change what a verifier can rely on, and the table records those.

| Combination | Effect |
|---|---|
| Orchestrator and account provider | The organisation both admits parties and signs for them. Common for conveyancing and agency platforms. A verifier can still tell the roles apart, because each is a separate entity, but a party's assertions and its admission rest on the same organisation's conduct (R-INDEPENDENCE) |
| Orchestrator and repository | Ordinary. The transaction's credentials are held where the transaction is run |
| Data provider and orchestrator | Ordinary. Composition orders by trust level and not by who runs the transaction ([07 §7.2](/specs/07-state-assembly/)), so an orchestrator's own data gains nothing from its role |
| Trust Mark issuer and any role it accredits | It would accredit itself. Its own marks are granted on the same published criteria and reviewed by someone other than the decision-maker ([04 §10.5](/specs/04-openid-federation/)) |
| Trust Anchor and any other role | The Trust Anchor is outside the data path only if the organisation operating it holds no role that issues, hosts or serves credentials. Where it does, the anchor's operator is also a participant whose competitors it admits, and that is stated rather than assumed away |

In the first phase one organisation holds every role ([§6.5](#65-three-phase-evolution); [04 §10.1](/specs/04-openid-federation/)). The separation in this section is what lets those roles be handed to other organisations one at a time, without reissuing anything held under another role.

---

## 7. Key Management

### 7.1 Architecture

- **An HSM-backed key management service** for all key storage in production ([06](/specs/06-key-management/) documents the reference deployment)
- **Ed25519** key algorithm (expressed as JWK in federation metadata and DID documents)
- One key per user, held by their account provider and listed in the person's hosted `did:web` document ([02 §3.2.1](/specs/02-vc-data-model/))
- One key per adapter (for signing VCs and federation entity configuration)
- One key for the trust anchor (for signing trust marks and subordinate entity statements), and a separate key for each role entity, including every other role the anchor's operator holds (§6.6, §7.4; [06 §3.3](/specs/06-key-management/))

Keys are published in two places:
1. **Federation entity configuration** — JWKS in the entity statement, used for federation trust chain verification
2. **DID documents** — verification methods, used for VC signature verification

Both reference the same underlying key material. The federation JWKS uses standard JWK format:

```json
{
  "kty": "OKP",
  "crv": "Ed25519",
  "x": "O2onvM62pC1io6jQKm8Nc2UyFXcd4kOmOsBIoYtZ2ik",
  "kid": "hmlr-adapter-key-1",
  "use": "sig"
}
```

### 7.2 Key Rotation

Key rotation follows **OpenID Federation metadata update semantics**:

1. Generate a new key pair in the key management service
2. Update the entity configuration to include both old and new keys in the JWKS (overlap period)
3. Update the DID document's `verificationMethod` to include the new key
4. Begin signing new credentials and entity statements with the new key
5. Remove the old key only when nothing it signed still needs verifying. For credentials the rule is in [02 §9.4](/specs/02-vc-data-model/): revocation alone does not release a key. For entity statements, it is when the last statement signed with the old key has passed its `exp`
6. Trust anchor re-issues subordinate entity statements referencing the updated JWKS

The overlap period ensures that credentials signed with the old key remain verifiable, including after revocation, for as long as 02 §9.4 requires. Federation entity statements have their own `exp` — rotating the statement key requires the trust anchor to re-issue the subordinate statement.

### 7.3 Credential Revocation

All issuers **must** support revocation. The mechanism is stated once, in [14 §1 (D18) and §1.1](/specs/14-credential-revocation/): the W3C **Bitstring Status List** (`credentialStatus`), provisional with the securing mechanism. Credentials in other formats use their own format's mechanism. Revocation is critical for:

- **SellerCapacity/Representation credentials** — must be revocable when a sale completes, a mandate is withdrawn, or a conveyancer is replaced
- **Property data VCs** — revocable when data is superseded (e.g. new EPC issued, updated flood risk assessment)
- **User DID credentials** — revocable when a user account is disabled or identity verification is invalidated
- **Trust marks** — revocable when an entity's accreditation is withdrawn (complementing the trust mark's `exp`)

**How it works:**
1. Each issuer hosts one or more signed status lists at a public URL
2. Each credential carries a `credentialStatus` entry pointing to its position (`statusListIndex`) in a list (`statusListCredential`)
3. The status list is a compressed bitstring — each entry maps to a credential
4. To revoke: the issuer sets the credential's entry and re-signs the list
5. Verifiers fetch the status list (cacheable with short TTL), verify its signature and read the entry

Suspension as well as revocation is the working position for relationship credentials ([14 §8](/specs/14-credential-revocation/)).

**Adapter hosting:** Each adapter hosts its own status list endpoints (e.g. `adapters.propdata.org.uk/status/epc/{listId}`). Status lists are signed by the same adapter key used for VC issuance.

### 7.4 Key Hierarchy

```
Key management service (HSM-backed)
├── Trust Anchor Key (propdata.org.uk)
│   └── Signs: subordinate entity statements, trust marks
│
├── Adapter Keys (did:web, per-adapter)
│   ├── hmlr-proxy-key → did:web:adapters.propdata.org.uk:hmlr
│   ├── epc-proxy-key → did:web:adapters.propdata.org.uk:epc
│   └── ea-flood-proxy-key → did:web:adapters.propdata.org.uk:ea-flood
│   (Each signs: VCs, entity configuration, status lists)
│
├── User and Organisation Keys (hosted did:web, per account)
│   ├── user-{uid}-key → did:web:platform.example.com:people:{opaque-id}
│   ├── org-{oid}-key → did:web:platform.example.com:orgs:{opaque-id}
│   (Each signs: the person's or firm's own credentials and presentations)
│
└── Role Entity Keys (one per role entity, §6.6)
    ├── orchestrator-signing-key → did:web:orchestrator.example.com
    ├── account-provider-signing-key → did:web:platform.example.com
    (Each signs: what its role issues, its entity configuration, status lists)
```

### 7.5 Custodial Cloud Wallets vs Bring-Your-Own-Wallet

A strict Verifiable Credential model assumes users hold their own keys in a mobile wallet app, signing every assertion they make. In a property transaction, prompting a user to sign every page of a property information form (TA6) via a mobile app pop-up creates an unacceptable user experience.

To solve this while retaining cryptographic provenance, account providers ([§6.6](#66-ecosystem-roles)) use a **Custodial Cloud Wallet** pattern:

1. **Onboarding & IDV:** The account provider performs AML/ID checks and issues an Identity VC for the user.
2. **Key Provisioning:** The account provider generates a unique key pair for that specific user, held in a managed, HSM-backed key service ([06 §4](/specs/06-key-management/)).
3. **Session Binding:** When the user logs into the web portal, their session is securely bound to that cloud wallet key.
4. **Seamless Issuance:** As the user fills out forms, the account provider issues each assertion as a credential under the user's own DID, a `did:web` it hosts, signing with the user's KMS key. The DID document names the account provider as `controller`, so the custody is on the record. The working assumption is stated in [02 §3.2.1](/specs/02-vc-data-model/); it is provisional, consultation Q-CONSUMER-WALLET.
5. **Presentation:** The account provider uses the user's KMS key to sign the presentation (`vp+jwt`). It delivers the assertions plus the Identity VC to the verifier (e.g. the buyer's conveyancer) as [11 §4](/specs/11-api-design/) describes.

To the verifier, this looks exactly like a standard OpenID presentation from a personal digital wallet. They receive a credential signed under the person's DID, a DID document showing that an accredited account provider holds the key, and proof that the same key controls the presentation. To the user, it feels like a normal web application.

**Future migration to BYOW:** When government or ecosystem wallets (e.g. GOV.UK Wallet, EUDI) become mainstream, users can choose to "Bring Your Own Wallet" (BYOW). They authenticate via OID4VP and sign a finalised document at the end of the process using their own device key. A person holding their own key MAY already issue directly under a `did:key` (02 §3.2.1). The verification logic is the same in both cases: the issuer is the person's DID, and only who holds the key differs. Moving between account providers is not defined beyond a passing provision for `alsoKnownAs` ([03 §8.4](/specs/03-did-methods/)).

---

## 8. State Assembly

### 8.1 Dual Composition

Three state assembly functions, used in sequence:

1. **`composeStateFromClaims`** (current) — aggregates pathKey:value verified claims with REPLACE semantics. No changes, backward compatible, continues to power existing v3 endpoints.

2. **`composeV3StateFromGraph`** — traverses the entity graph, assembles VCs into a v3-compatible flat state. Uses the existing combined.json schema shape. Replaces `composeStateFromClaims` once coverage is complete.

3. **`composeV4StateFromGraph`** — traverses the entity graph, assembles VCs into a v4 entity-based state. Internal handlers migrate to this. Uses sparse object MERGE + dependency pruning.

### 8.2 Migration Path

Migration strategy is resolved via parallel running (Q6.1–Q6.3 resolved).

```
Phase 1: composeStateFromClaims (existing, v3 shape)
         ↓ parallel
Phase 2: composeV3StateFromGraph (same output as Phase 1, different input) - parallel running resolves Q6
         → validate: outputs must match
         → once confident, replace Phase 1 internally
         ↓ parallel
Phase 3: composeV4StateFromGraph (new entity-based shape)
         → internal handlers migrate one by one
         → external v3 API continues to use composeV3StateFromGraph
```

### 8.3 DiligenceEngine Path Migration

Current DE paths: `propertyPack/heating/heatingSystem/heatingType`
Entity paths: `property:heating/heatingSystem/heatingType`

The `property:` prefix maps to the Property entity. `pdtfPaths.js` becomes a mapper that resolves `entity:path` to the appropriate entity and sub-path. The paths themselves aren't entity-specific (no UPRN in the path) — the entity context is provided by which entity the path is being evaluated against.

---

## 9. Hosted Adapter Services

### 9.1 Architecture

Separate domain: `adapters.propdata.org.uk` (separate deployment, potentially open-sourced).

Each adapter is a **data provider** (§6.6) and an **OpenID Federation leaf entity**:
- Has its own `did:web` identity (DID document at `adapters.propdata.org.uk/{adapter}/did.json`)
- Publishes federation entity configuration at `adapters.propdata.org.uk/{adapter}/.well-known/openid-federation`
- Advertises its order endpoint, and the instruments it accepts, in its DID document ([03 §6.3](/specs/03-did-methods/))
- Holds trust marks from the property sector trust anchor
- Has its own signing key in an HSM-backed key management service
- Calls existing source APIs (HMLR OC1, EPC API, EA flood data, LLC API, etc.)
- Takes orders and issues signed VCs in PDTF 2.0 format ([11 §5](/specs/11-api-design/))

### 9.2 Initial Adapters (from existing collectors)

Every adapter holds the `pdtf-verified-issuer` trust mark ([04 §5](/specs/04-openid-federation/); catalogue provisional, consultation Q-TRUST-MARKS). What differs between adapters is the instruments named inside it. Those marked † exist as drafts ([19 Appendix A](/specs/19-instruments/)); an adapter cannot issue until its instrument is published ([19 §2.1](/specs/19-instruments/)).

| Adapter | Source API | Credential type | Instrument | Priority |
|---------|-----------|-----------------|------------|----------|
| `hmlr` | HMLR OC1/OC2 | `TitleCredential` | Title register † | High |
| `epc` | MHCLG EPC API | `PropertyCredential` | Energy performance certificate † | High |
| `ea-flood` | EA Flood Risk API | `PropertyCredential` | Environmental report †, for the flood sections | High |
| `llc` | HMLR LLC API | `PropertyCredential` | Local land charges † | Medium |
| `bsr` | BSR Register API | `PropertyCredential` | Building safety register entry, to be written | Medium |
| `voa` | VOA Council Tax | `PropertyCredential` | Council tax band † | Lower |

### 9.3 Adapter Credential Issuance Flow

```
Order (instrument, subject)
  → Adapter authenticates the client, and checks any evidence it requires
  → Adapter calls source API
  → Adapter records the response as answers to its instrument
  → Adapter signs VC with its own key
  → Returns the signed VC, or deposits it with the system the order names
```

An order may be answered at once or after days. [11 §5](/specs/11-api-design/) states the request, its states and how the result is delivered.

### 9.4 Access Control for Adapter API

1. Requester **authenticates** with a key from its DID document ([11 §4](/specs/11-api-design/))
2. Where the adapter requires evidence of a role, the requester presents its relationship credential, which the adapter verifies and checks is **not revoked** ([14 §1](/specs/14-credential-revocation/))
3. Adapter checks the `termsOfUse` it will set on the credential, chosen as in [02 §7.9](/specs/02-vc-data-model/), against the requester's role
4. If authorised: fetch data, issue VC, return or deposit it
5. If those terms are `public`: no role is required

---

## 10. Reference Implementations

### 10.1 Planned

| Component | Description | Language | Repo |
|-----------|-------------|---------|------|
| **VC Validator** | Validates VC signature, resolves federation trust chain, checks trust marks, verifies proof | TypeScript | `property-data-standards-co/pdtf-vc-validator` |
| **Graph Composer** | Traverses entity graph, assembles state from VCs | TypeScript | Part of `@pdtf/schemas` |
| **DID Resolver** | Resolves `did:key` and `did:web` identifiers | TypeScript | `property-data-standards-co/pdtf-did-resolver` |
| **Credential Builder** | Creates and signs VCs with PDTF context, OID4VCI-compatible | TypeScript | `property-data-standards-co/pdtf-vc-builder` |
| **Federation Client** | Resolves OpenID Federation trust chains, validates trust marks | TypeScript | `property-data-standards-co/pdtf-federation-client` |

### 10.2 Validator Flow

```
Input: VC document
  → Parse and validate structure (pinned JSON-LD contexts, required fields, credentialSchema)
  → Extract issuer DID
  → Resolve DID → public key
  → Verify proof signature against public key
  → Resolve federation trust chain for issuer:
      → Fetch issuer's entity configuration
      → Walk authority_hints to trust anchor
      → Validate subordinate entity statements at each level
      → Verify trust marks held by issuer
  → Check issuer's trust mark names the credential's instrument (04 §6.1)
  → Check credential is not expired
  → Check credential revocation status (14 §1):
      → Fetch the status list credential from credentialStatus.statusListCredential (cached, short TTL)
      → Verify the status list signature
      → Check the bit at credentialStatus.statusListIndex — if set, credential is revoked
  → Return: { valid: true, trustLevel: "trusted_proxy", trustMarks: ["pdtf-verified-issuer"], revoked: false }
```

---

## 11. Existing Data Hubs

Data hubs that carry PDTF v1 transactions today need to work with PDTF 2.0, not be replaced by it. The architecture fixes how a hub takes part; it does not depend on any particular hub.

### 11.1 Strategy

- An existing hub usually holds the orchestrator and repository roles of §6.6, and often the account provider role, and takes part through each of them
- A hub can continue as a transaction orchestration layer
- PDTF 2.0 credentials flow through the hub as the data format
- The hub validates credentials with a conforming validator, including federation trust chain resolution ([13](/specs/13-reference-implementations/))
- Credentials move between the hub and other systems through the property API of [11](/specs/11-api-design/): deposit, read and watch. A hub that serves people with their own wallets also accepts presentations by OID4VP
- A hub's existing claim filtering (confidentiality, role-based) maps to `termsOfUse`
- A hub can act as a federation intermediate entity, with trust marks authorising it to relay credentials
- Sub-spec 10 explains the architecture in terms hub operators and other implementers can implement

### 11.2 Implementer Guide Plan

Comprehensive guide covering:
- Why VCs and OpenID Federation (business case, not just technical)
- How a hub handles VCs (receive, validate, store, filter, serve)
- Migration path from current verified claims to VCs
- Validator and federation client integration
- Migration timeline for a hub moving from PDTF v1

---

## 12. API Design & Access Model

### 12.1 Security Profile: FAPI 2.0

PDTF 2.0 adopts **FAPI 2.0 (Financial-grade API Security Profile)** as its high-assurance security layer. Property transactions involve sensitive personal and financial data — the same security guarantees required in open banking apply here.

FAPI 2.0 provides:
- **Sender-constrained tokens** (DPoP or mTLS) — tokens are bound to the client that requested them, preventing token theft/replay
- **PAR (Pushed Authorization Requests)** — authorization parameters are sent directly to the server, not via browser redirect
- **PKCE** — mandatory for all authorization code flows

This is not "FAPI for transport only" — FAPI 2.0 is the security profile for every authorised call. How systems use it, and the two grants that fall outside what its published analysis covered, are in [11 §4](/specs/11-api-design/).

### 12.2 Unified API: MCP + OpenAPI

The core PDTF API is **MCP-compliant** (Model Context Protocol). Every transaction is a discoverable, agent-accessible resource via the transaction DID document's service endpoints. The same underlying operations are exposed through both:

- **MCP binding** — tools, resources, and prompts for AI agents. An agent can authenticate, browse transactions, fetch and verify credentials, compose state, and run diligence queries through MCP tool calls.
- **OpenAPI binding** — conventional REST endpoints with typed schemas for traditional integrators building web applications, mobile apps, and backend services.

Both bindings share the same service layer, authentication model (FAPI 2.0), and credential access rules. The MCP binding is not a wrapper around the REST API — they are peer interfaces to the same operations.

**Core operations (both bindings).** The table gives the operations a client library or agent tool offers. The calls between systems beneath them are defined in [11](/specs/11-api-design/).

| Operation | Description |
|-----------|-------------|
| `resolveTransaction(did)` | Resolve a transaction DID → DID document, service endpoints, federation metadata |
| `fetchCredentials(identifier, options)` | Fetch VCs by entity identifier (UPRN, title number, transaction DID) with optional type/path filtering |
| `composeState(transactionDid, options)` | Traverse the full entity graph from a transaction DID, collect all VCs, compose state with dependency pruning. Options: v3/v4 format, include provenance |
| `verifyCredential(vc)` | Verify a single VC: signature check, federation trust chain resolution, revocation status |
| `orderCredential(instrument, subject)` | Ask a data provider for a response to an instrument, new or refreshed ([11 §5](/specs/11-api-design/)) |
| `depositCredential(vc)` | Deliver a signed VC to the transaction or repository that holds the record ([11 §6](/specs/11-api-design/)) |
| `issueCredential(type, subject, data)` | Issue a new VC (issuer only) |
| `revokeCredential(id)` | Revoke a VC by flipping its status bit (issuer only) |
| `listParticipants(transactionDid)` | List the roster and the relationship credentials (SellerCapacity, Offer, Gift, Representation, TransactionRole) for a transaction |
| `submitOffer(transactionDid, offer)` | Issue a buyer's Offer credential and deposit it |
| `watch(subject)` | Be told when something about a subject changes ([11 §9](/specs/11-api-design/)) |
| `presentCredentials(query)` | Present credentials, for a token or in answer to a wallet request ([11 §4.2, §10](/specs/11-api-design/)) |

**AI agent skill layer:** PDTF publishes agent skills (tool definitions + usage documentation) that allow AI agents to:
- Build interface code against the API (code generation from the skill)
- Directly operate on transactions (fetch VCs, compose state, run diligence) via MCP tool calls
- Act under the identity and roles of the party they work for, without manual credential management

### 12.3 Authentication and Access

How a system proves its identity and role is stated in [11 §4](/specs/11-api-design/). In outline:

- **Identity.** A caller authenticates with a key from its DID document, and receives a short-lived access token that only its own key can use.
- **Role.** A system that holds the transaction's relationship credentials works out the caller's role from them. Anywhere else, the caller presents its credentials once, in exchange for the token.
- **People.** A person whose account provider holds their key signs in to the provider, which acts under the person's DID. A person who holds their own key presents from their wallet with OID4VP.

A presentation earns a token. It is never itself sent in place of one.

### 12.4 Platform-to-Platform Sync & VC Encryption

> **Phase 1 note:** Envelope encryption is the target architecture for multi-platform sync. In Phase 1, where the reference platform is the sole platform, VC encryption is not implemented — data access is controlled through platform-level authentication and `termsOfUse` filtering. The encryption model described here will be specified in detail in Sub-spec 12 when multi-platform sync is introduced.

Each transaction's record has one home, and other systems read it there for the parties they serve ([11 §3.1, §7.3](/specs/11-api-design/)). Platforms do not need to replicate each other's records for participants to have the latest data. Replication remains useful for one purpose: a spare copy, held by a system that may not read all of it. The challenge: GDPR exposure. A platform shouldn't hold decryptable personal data for transactions it's not a participant in.

**Solution: Envelope encryption on credential content.**

#### Encryption Model

PDTF uses **ECDH-ES+A256KW** (Elliptic Curve Diffie-Hellman Ephemeral Static + AES-256 Key Wrap) with **X25519** key agreement, complementing the Ed25519 signing keys already in the architecture:

1. **Every DID document includes a `keyAgreement` verification method** — an X25519 public key derived from (or alongside) the Ed25519 signing key
2. **Credential content is encrypted** with a random AES-256-GCM content encryption key (CEK)
3. **The CEK is wrapped (encrypted) per-recipient** — one wrapped key per participant DID that has access rights (based on `termsOfUse` role restrictions)
4. **The encrypted VC is a JWE (JSON Web Encryption)** envelope containing: encrypted payload + per-recipient wrapped keys + metadata

```json
{
  "protected": { "alg": "ECDH-ES+A256KW", "enc": "A256GCM" },
  "recipients": [
    { "header": { "kid": "did:key:z6Mk...#key-agreement" }, "encrypted_key": "..." },
    { "header": { "kid": "did:web:smithandjones.co.uk#key-agreement" }, "encrypted_key": "..." },
    { "header": { "kid": "did:web:platform.example.com#key-agreement" }, "encrypted_key": "..." }
  ],
  "iv": "...",
  "ciphertext": "...",
  "tag": "..."
}
```

#### Sync Model

With envelope encryption, a system can hold a spare copy of a record it may not read:

- **Replicate all encrypted VCs** for a transaction — they're opaque blobs to non-participants
- **Only participants with a wrapped key can decrypt** — decryption requires the X25519 private key matching one of the `recipients`
- **A repository that can't decrypt has far less exposure** for that content. Whether encrypted personal data is personal data in the repository's hands, and whether the repository is then a controller, processor or neither, is a legal question this architecture does not settle; the design aims to minimise what a non-participant repository can read, not to determine its status
- **Revocation status is still public.** Status lists are signed by their issuer but not encrypted ([14 §4](/specs/14-credential-revocation/)), so platforms can check revocation without decrypting content
- **VC signatures remain valid inside the encryption envelope** — decrypt first, then verify the inner `vc+jwt`

#### Recipient Management

When a new participant joins a transaction (e.g. buyer's conveyancer appointed):

1. New Representation credential is issued and deposited ([11 §6](/specs/11-api-design/))
2. Existing encrypted VCs are **re-wrapped** — the CEK for each VC is wrapped with the new participant's X25519 public key and added to the `recipients` array
3. No re-encryption of the content needed — only the key wrapping changes

When a participant is removed or a credential is revoked:

1. The revoked participant's wrapped key entry is removed
2. Optionally, re-key: generate new CEK, re-encrypt content, wrap for remaining participants (provides forward secrecy)

#### Confidentiality Tiers

Not all VCs need encryption. The encryption model follows the `termsOfUse` confidentiality levels defined in [02 §7.2–7.3](/specs/02-vc-data-model/), which are provisional (consultation Q-ACCESS-CONTROL, Q-FILE-ACCESS):

The policy on each VC decides its encryption, whatever data it holds. The last column gives examples only.

| Confidentiality | Encryption | For Example |
|----------------|------------|-----------|
| `public` | None — plaintext VC | An energy rating, a flood zone |
| `transactionParticipants` | Encrypted, all participant DIDs as recipients | A search result, the seller's answers about the property |
| `roleRestricted` | Encrypted, only DIDs holding a role in `roleRestrictions` as recipients | Contact details, offer and gift terms |
| `partyOnly` | Encrypted, only the DIDs in the policy's `recipients`, or the data subject's DID if none are named | Identity verification details |

### 12.5 Key Agreement Key Derivation

X25519 key agreement keys are derived alongside Ed25519 signing keys:

- **`did:key` (self-custody Persons):** The Ed25519 private key is converted to an X25519 private key using the birational map (RFC 7748 §6.1). The `did:key` document implicitly includes both verification and key agreement methods.
- **`did:web` (provider-hosted Persons and Organisations, self-hosting Organisations, Transactions):** The DID document explicitly lists both an `Ed25519VerificationKey2020` (for signing) and an `X25519KeyAgreementKey2020` (for encryption) in `verificationMethod`, with the latter referenced from `keyAgreement`.

*(Exchange and API: [11](/specs/11-api-design/). Encryption: sub-spec 12, not yet written.)*

### 12.6 Environment Separation

PDTF 2.0 uses `did:web` domains as the structural trust boundary between environments. A credential signed in staging is cryptographically untrusted in production because the issuer DID resolves to a different domain — no configuration flags or environment variables control this; it is an intrinsic property of the identifier.

#### Three-tier model

| Tier | Identity Model | Key Storage | Trust Source | DID Document Hosting |
|------|---------------|-------------|--------------|---------------------|
| **Local dev** | `did:key` only | In-memory | Local JSON file | None (no did:web resolution needed) |
| **Staging** | `did:web:*.staging.propdata.org.uk` | Software keys in a managed store | Staging federation metadata | Object storage (staging) |
| **Production** | `did:web:*.propdata.org.uk` | HSM-backed key management service | Production federation trust anchor | Object storage (production) + CDN |

#### Domain conventions

```
Production:    did:web:adapters.propdata.org.uk:{adapter}
Staging:       did:web:adapters.staging.propdata.org.uk:{adapter}

Production:    did:web:transactions.propdata.org.uk:txn:{id}
Staging:       did:web:transactions.staging.propdata.org.uk:txn:{id}

Production:    did:web:auth.platform.example.com
Staging:       did:web:auth.staging.platform.example.com

Federation:
Production:    https://propdata.org.uk/.well-known/openid-federation
Staging:       https://staging.propdata.org.uk/.well-known/openid-federation
```

#### What differs per environment

- **Adapter DIDs** — different domain, different key pairs, different DID documents
- **Transaction DIDs** — different domain prefix, separate GCS bucket / CDN
- **Account provider DID** — different auth domain
- **Federation trust anchor** — separate trust anchor with separate signing key
- **Trust marks** — issued by environment-specific trust anchor
- **Status lists** — separate hosting domain (`status.staging.propdata.org.uk`)
- **Key material** — staging uses software keys for convenience; production uses an HSM-backed key management service with audit logging

#### What stays the same

- **Application code** — `@pdtf/core`, adapters, CLI tooling are environment-agnostic. The environment is determined entirely by configuration: which domain, which `KeyProvider` implementation, which federation trust anchor URL.
- **Schemas** — entity graph structure, VC data model, and JSON Schema definitions are identical across all tiers.
- **Trust mark definitions** — the trust mark IDs and their semantics are the same; only the issuer differs.

#### Cross-contamination protection

Because `did:web` encodes the domain into the identifier itself, a staging credential presented to a production verifier will fail federation trust chain resolution — the issuer's entity configuration points to the staging trust anchor, not the production one. This is not a policy check; it is a structural impossibility. No "wrong environment" bug can cause staging data to be trusted in production unless someone manually copies keys, federation metadata, and trust marks between environments.

#### Local development

For local development and unit testing, `did:key` eliminates all infrastructure dependencies. The `MemoryKeyProvider` generates ephemeral keys, the `VcValidator` resolves `did:key` DIDs locally without network access, and an in-memory mock federation (Entity Statements + Trust Marks signed by a dev-only Trust Anchor key) replaces the live Trust Anchor endpoints at `propdata.org.uk`. This means a developer can sign, verify, and compose credentials on a laptop with zero cloud access.

---

## 13. Sub-Specs Index

| # | Document | Status | Description |
|---|----------|--------|-------------|
| 00 | `00-architecture-overview.md` | **This document** | Master reference |
| 01 | `01-entity-graph.md` | DRAFTED | V4 schema decomposition, ID-keyed collections, entity relationships |
| 02 | `02-vc-data-model.md` | DRAFTED | W3C VC mapping, evidence model, termsOfUse, claims representation |
| 03 | `03-did-methods.md` | DRAFTED | did:key, did:web, URN schemes, DID document structure |
| 04 | [`04-openid-federation.md`](/specs/04-openid-federation/) | Drafted | OpenID Federation trust architecture: Trust Anchor, Entity Statements, Trust Marks, authority to issue by instrument. |
| 05 | `05-hosted-adapter-services.md` | TODO | Adapter architecture, federation leaf entities, deployment |
| 06 | `06-key-management.md` | DRAFTED | Key management service, key hierarchy, rotation, wallet binding, federation key handling. X25519 encryption key management deferred to Sub-spec 12. |
| 07 | `07-state-assembly.md` | DRAFTED | composeV3/V4StateFromGraph, dependency pruning, migration |
| 08 | `08-diligence-engine-migration.md` | TODO | entity:path mapping, pdtfPaths.js evolution |
| 09 | `09-data-hub-integration.md` | TODO | Credential exchange through an existing PDTF v1 data hub; migration guide |
| 10 | `10-implementer-guide.md` | TODO | Architecture guide for implementers |
| 11 | [`11-api-design.md`](/specs/11-api-design/) | Draft | Exchange and API design: the property API between systems, proving identity and role, orders, deposits, events, and where OID4VCI and OID4VP apply |
| 12 | `12-access-control-and-encryption.md` | TODO | VC envelope encryption *(Phase 2+)*, platform sync. Authentication and role are in 11 §4 |
| 13 | `13-reference-implementations.md` | DRAFTED | VC validator, federation client, graph composer, DID resolver specs |
| 14 | `14-credential-revocation.md` | DRAFTED | Status mechanism (Bitstring Status List, provisional), status list hosting, revocation flows, cache strategy |
| 15 | `15-conformance-testing.md` | DRAFTED | Conformance by role, refusal reasons, kinds of test |
| 16 | [`16-framework-ontology.md`](/specs/16-framework-ontology/) | Draft proposal | The framework's own model as an ontology: entity definitions, role vocabulary, constraints, access policy as an ODRL profile, issuing authority, competency questions |
| 17 | [`17-decision-trace.md`](/specs/17-decision-trace/) | Draft | For each decision in the governance decision map, the option this specification's design corresponds to, in requirement terms, with the strongest counter-argument. Evidence, not a decision |
| 18 | [`18-architecture-alternatives.md`](/specs/18-architecture-alternatives/) | Draft | The ecosystem architecture of §6.6 compared with the alternatives (a single hub, an encrypted single repository, a central index, point-to-point APIs, replication, holder wallets), requirement by requirement. Evidence, not a decision |
| 19 | [`19-instruments.md`](/specs/19-instruments/) | Draft | What a data credential contains: what an instrument is, what its publisher provides, who can publish one, how new meanings are introduced, and how editions, formats and meanings are versioned |
| 20 | [`20-meaning.md`](/specs/20-meaning/) | Draft | Why meaning is part of the infrastructure: from a signed answer to a grounded fact to a knowledge graph, with the evidence and the case against |

---

## 14. Decisions Log

All architectural decisions made through v0.4 of this document are baked into the spec text above. The decision log below tracks the consensus questions identified for industry review.

### 14.1 Resolved consensus decisions

| # | Question | Decision | Date |
|---|----------|----------|------|
| Q1.1 | Claims merge strategy: REPLACE vs MERGE vs hybrid | MERGE with schema-driven dependency pruning. Credentials are sparse objects deep-merged per entity; after merging, the composer MUST remove every branch that the entity schema's `if/then/else` and `oneOf` discriminators make inapplicable. Pruning changes the composed view only: the pruned credentials remain valid and are listed in the provenance. Section-level REPLACE is not adopted, because it requires each issuer to know the path boundaries of data it did not issue, and seller-attested data arrives piecemeal. ([02 §5.7](/specs/02-vc-data-model/), [07 §6](/specs/07-state-assembly/)) | Dec 2026 |
| Q1.2 | Credential granularity for seller attestations | PDTF does not prescribe granularity. An issuer may sign a response whole or by section ([02 §4.4](/specs/02-vc-data-model/)), and SHOULD put data of different confidentiality classes in separate credentials, because `termsOfUse` applies to a whole credential ([02 §7](/specs/02-vc-data-model/)). MERGE with pruning (Q1.1) makes any granularity compose correctly. | Dec 2026 |
| Q1.3 | Multi-credential merge conflicts | PDTF does not prescribe how a relying party resolves conflicting claims. Every contributing credential remains available for inspection, and a verifier may apply its own policy (trust level weighting, recency, source preference). The reference composer's default is stated once, in [07 §7](/specs/07-state-assembly/): higher trust level first, then the later `validFrom`. | Dec 2026 |
| Q2.2 | Trust-level conflict visibility | How a conflict is shown is a verifier and interface concern. A Composer records every credential that loses a conflict in the provenance ([07 §7.5](/specs/07-state-assembly/); [15](/specs/15-conformance-testing/)), and trust levels and sources travel in the credentials, so consumers can surface conflicts however they wish. | Dec 2026 |
| Q3.3 | Credential `id` required | Yes — every credential MUST include an `id` for deduplication during state assembly. Privacy implications of credential correlation are secondary to assembly determinism. Format: `urn:pdtf:vc:{uuid}`. | Apr 2026 |
| Q4.1 | Organisation DID hosting for small firms | Both self-hosted `did:web` and orchestrator-hosted DIDs are supported. In Phase 1 and beyond, small firms are expected to use orchestrator-hosted identities — orchestrators provide the account and auth UX firms already rely on, and host their DIDs under the provider's domain, holding the keys ([03 D35](/specs/03-did-methods/), revised Dec 2026). | Apr 2026 |
| Q4.2 | Lender access pattern | **Revised Oct 2026 (D32).** Lenders are parties to the transaction: added to the roster and issued a TransactionRoleCredential (`role: "Lender"`) per application (see sub-spec 02 §3.7). Restricted data requires a relationship credential on the transaction (SellerCapacity / Offer / Representation / TransactionRole), composed with `termsOfUse.roleRestrictions`. The earlier DelegatedConsentCredential, which carried an access `scope` and expiry, is withdrawn as an entity; whether a scoped consent credential should be layered on top for finer-grained access is an open consultation question. A credential can now be restricted to named parties with `termsOfUse.recipients` (02 §7.7), and a lender can use a shared check as evidence in its own due diligence or ask for a reliance credential made out to it (02 §7.8). No role-based lender pooling. | Oct 2026 |
| Q5.2 | Multiple issuers of the same data | Permitted and expected. Multiple commercial search providers, valuation services, and similar will legitimately issue responses to the same instrument, or state the same facts through different ones. Trust marks do not enforce exclusivity. | Apr 2026 |
| Q6.1–Q6.3 | Migration strategy | Migration proceeds by running PDTF v1 and v2 operations in parallel. New transactions start on v2; in-flight transactions continue on v1 until they close. When all active transactions support v2 output, v1 is retired. State assembly supports both formats throughout the overlap. | Apr 2026 |

### 14.2 Open consensus questions

| # | Question | Spec Ref | Decision | Date |
|---|----------|----------|----------|------|
| Q2.1 | Multi-property transactions: how do overlays, form mappings, and v3 `propertyPack` (singular) handle multiple properties? | 01 §9.1 Q2, 07 §12.1 | Working assumption: one Property, one or more Titles per Transaction (01 §9.1 Q2). Held open by consultation Q-MULTI-TITLE. | |

| Q8.1 | Credential format and securing mechanism | 02 §2.4, §13.4 | **Revised Dec 2026.** Working assumption: W3C VCDM 2.0 in compacted JSON-LD, issuers MUST issue `vc+jwt`, Data Integrity MAY be added alongside, Bitstring Status List. Open: whether Data Integrity stays permitted, and whether PDTF also defines an SD-JWT VC form of person-centric credentials. Consultation Q-CREDENTIAL-FORMAT. | Dec 2026 |
| Q8.2 | Schema neutrality: may claims built to other grounded property-data schemas be accepted and composed? | 01 §2.4, 02 §10, §15.1, 07 §3.5 | Working assumption: yes, on the conditions in 02 §15.1. Another organisation's schema is an instrument it publishes (19 §7). Open: the harmonisation route for provisional terms. Consultation Q-GROUNDING. | Dec 2026 |
| Q8.3 | Other credential formats and multi-format presentation | 02 §3.9, §15.2–15.3 | Working assumption: verified natively as first-class; bound to one holder by presentation and attribute matching, and by an account provider's `IdentityBindingCredential` recording a check it procured. Open: whether relying parties may rely on a binding for their own obligations, recognition of external trust frameworks (04 §13 Q7), and cryptographic binding across formats. Consultation Q-OTHER-FORMATS. | Dec 2026 |

### 14.2.1 Theme 7: Entity Model Boundaries

Decomposing the v1 monolithic property pack schema into entity-scoped schemas raises design questions that weren't captured in the original themes. The Entity Graph (sub-spec 01) defines the entities and their relationships, but the exact field-level seams between them require validation. This theme collects those decisions.

| # | Question | Preferred direction | Status |
|---|----------|---------------------|--------|
| Q7.1 | Where does the schema-level `ownership` object decompose to? | Top-level properties of v1 `ownership` (numberOfSellers, outstandingMortgage, existingLender, helpToBuyEquityLoan, limitedCompanySale, etc.) move to `Transaction.saleContext.*`. The legal interest being transferred (formerly `ownershipsToBeTransferred[]`) moves to the top level of the `Title` entity, because a `TitleCredential` fundamentally represents an ownership interest being conveyed. Supporting register evidence (register extract, charges) moves under a `title` sub-object on the `Title` entity. Note: this is the schema decomposition question — distinct from the entity-graph-level SellerCapacity credential (the thin Person↔Title assertion, see sub-spec 02 §3.4), which is unchanged. | Preferred |
| Q7.2 | Identifier for unregistered titles | `urn:pdtf:unregisteredTitle:{id}` per sub-spec 03 §10.1. **First-registration transition proposed (Nov 2026, 01 §4.2.2):** the new Title lists the unregistered URN in `alsoKnownAs`, and HMLR's PropertyTitleLink to the new title number supersedes the seller's conveyancer's epitome link. **Still open:** who mints the identifier and how duplicates are avoided. The options are conveyancer-minted UUID v4, UUID v5 from the UPRN, UUID v5 from the root of title, or look-up-before-mint (01 §9.1 Q7). This is a hard dependency for Q7.1 — `Title.ownershipToBeTransferred` applies to registered and unregistered titles equally, so the identifier question blocks finalisation. | Open |
| Q7.3 | Field-level seams between Property and Title | The boundary between physical property facts (EPC, flood, construction) and legal title facts (charges, proprietorship, lease terms) is clear in principle, but edge cases exist (e.g., boundary disputes, rights of way). Validate on a field-by-field basis during schema review. | Open |

---

## 15. Implementation Priority

Reordered to reflect the OpenID ecosystem alignment:

1. **Entity graph spec** (01) — formalise v4 schemas, build on existing branch work
2. **VC data model** (02) — define the credential format, evidence, termsOfUse
3. **OpenID Federation** (04) — Trust Anchor, Entity Statements, Trust Marks, authority to issue by instrument
4. **DID methods** (03) — key generation, DID document hosting, federation entity configuration
5. **Key management** (06) — key management service setup, federation key handling
6. **One adapter PoC** (05) — EPC adapter as a credential issuer with federation entity configuration
7. **State assembly** (07) — composeV3StateFromGraph with validation against existing output
8. **Reference implementations** (13) — VC validator with federation trust chain resolution, federation client
9. **API design** (11) — the property API of sub-spec 11, FAPI 2.0 security profile, MCP binding
10. **Access control** (11 §4, 12) — role from relationship credentials, then encryption
11. **DE migration** (08) — entity:path mapping
12. **Data hub integration** (09) — credential exchange through an existing data hub
13. **Implementer guide** (10) — stakeholder guide

---


