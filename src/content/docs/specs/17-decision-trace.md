---
title: "17 Decision Trace"
description: "PDTF 2.0 specification document."
---


**Version:** 0.10 (Draft)
**Date:** 2 January 2027
**Author:** Ed Molyneux
**Status:** Draft. The ten root decisions are traced, and thirteen of the decisions within the strands

**Changes in v0.10:** PDR-S6-9 follows [02 §7.1 and §7.9](/specs/02-vc-data-model/): the issuer's policy decides, and never the kind of data. PDR-S5-10 follows [03 §6.5](/specs/03-did-methods/): a marketed sale is confirmed to anyone who asks about that property.

**Changes in v0.9:** PDR-S1-1, PDR-S3-9 and PDR-S7-5 follow the change to instruments only (D39) and their versioning (D40) in [19](/specs/19-instruments/) and [20](/specs/20-meaning/).

**Changes in v0.8:** PDR-S5-9 (replication) is traced, and PDR-S5-1 follows [11 §3.1](/specs/11-api-design/): a record has one home and is not mirrored.

**Changes in v0.7:** PDR-S5-1, PDR-S6-1 and PDR-S6-10 follow sub-spec [11](/specs/11-api-design/).

**Changes in v0.6:** §5.5 counts the proposed PersonCredential.

**Changes in v0.5:** The PDR-S3-9 entry records that an instrument response ([02 §4.4](/specs/02-vc-data-model/)) keeps the entity type, and gives a provisional position on facts that span entities (S3-9e). PDR-S7-5 moves from (d) to (b), and PDR-S7-4 follows, because the `replaces` link is withdrawn ([14 §16.1](/specs/14-credential-revocation/)).

**Changes in v0.4:** The PDR-S2-4 counter-argument names the orchestrator ([00 §6.6](/specs/00-architecture-overview/)) in place of "the platform running the transaction".

**Changes in v0.3:** §1 points to sub-spec 18, which compares the architecture as a whole with its alternatives. The entries for PDR-S5-1, PDR-S5-10 and PDR-S8-1 cite it.

**Changes in v0.2:** Twelve decisions within the strands are traced: S2-3, S2-4, S2-5, S3-2, S3-9, S5-10, S6-5, S6-9, S6-10, S7-3, S7-4 and S7-5. The trace also cites the governance options paper, which letters the options for some of them.
**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

---

## 1. Purpose

The governance record for a property data trust framework sets out a map of decisions: ten root decisions, one for each strand, and the decisions within each strand beneath them ([decision map](https://github.com/property-data-standards-co/governance/blob/main/decision-map.md)). Each decision has a question, lettered options and the requirements it is traced to. Existing work enters those decisions as evidence rather than as a starting assumption, and this specification is existing work.

This sub-spec records, decision by decision, which option the design of this specification corresponds to, and why, in terms of the governance record's requirements. It is evidence for those decisions. It is not an answer to any of them, and nothing in it has been adopted by anyone other than this specification's authors.

The trace reads the design one decision at a time. The architecture as a whole (who holds credentials for others, who runs a transaction, and how a party finds what is held) is compared with the alternatives, requirement by requirement, in [18](/specs/18-architecture-alternatives/).

## 2. How to Read the Trace

### 2.1 Readings

Each entry gives a **reading**: the option letter, or letters, in the decision map or the options paper that the specification's design corresponds to. Where the design composes options, the first letter is the principal one. Where it fits no option well, the entry says so. Most decisions within the strands have no lettered options in the governance record; for those the reading is "options not lettered", and the entry states the design in words. That is different from "no position".

Each entry then gives the **reasons**, stated in requirement terms only; the **strongest counter-argument** to the reading; **what would change the reading**; the **status** of the relevant text in this specification (specified, provisional with the consultation question that holds it open, or proposed); the **requirements** the reading bears on; and the **sections** of this specification where the design is stated.

The counter-argument is part of the entry, not an afterthought. A reading with no counter-argument and no condition under which it would change is a preference, not evidence.

### 2.2 No Position

"No position" is a legitimate reading. This specification is a technical framework. Who operates a framework built from it, what such a framework covers, and how and when the sector adopts it are not this specification's decisions to take. Where a decision is of that kind, the entry says so, and states what the specification nonetheless constrains, so that the constraint is visible rather than implicit.

### 2.3 Source and Maintenance

The trace cites the decision map, the options paper and the requirement set at the governance commit named in `trace/decisions.json`. Option letters are cited as the decision map gives them; the map never renumbers an option, so a letter keeps its meaning when options are added.

The entries are kept in `trace/decisions.json`. `scripts/build-registry.py` checks each entry (identifier, option letters, requirement identifiers against the requirement set, specification references), writes the generated sections of this document from it, and copies the trace into the registry. Edit the data file, not the generated sections; the check fails if they differ.

When a design changes, the entry for each decision it bears on changes in the same pull request. When the decision map or the requirement set changes, the source commit moves and the entries are re-read against it.

<!-- trace:begin. Generated from trace/decisions.json by scripts/build-registry.py: do not edit by hand -->

## 3. Summary

| Decision | Reading | Status in the specification | Requirements | Specification |
|---|---|---|---|---|
| [PDR-S0-1](#41-pdr-s0-1-scope) Scope | (b) | Specified | R-REUSE, R-SUBJECT, R-INCREMENTAL | [00 §1.1, §3.8](/specs/00-architecture-overview/); [01 §2.1](/specs/01-entity-graph/); [16 §2, §5.3](/specs/16-framework-ontology/) |
| [PDR-S1-1](#42-pdr-s1-1-vocabulary-inheritance) Vocabulary inheritance | (d) | Provisional (consultation Q-GROUNDING) | R-SEMANTICS, R-EXTENSION, R-INTEROPERATION, R-INCREMENTAL | [19 §2, §7](/specs/19-instruments/); [20 §5](/specs/20-meaning/); [00 §4.6](/specs/00-architecture-overview/); [01 §2.4](/specs/01-entity-graph/); [02 §10.3](/specs/02-vc-data-model/) |
| [PDR-S2-1](#43-pdr-s2-1-subject-model) Subject model | (c) | Specified (D26, D30) | R-SUBJECT, R-REUSE, R-MINIMISATION | [00 §3.6, §3.8](/specs/00-architecture-overview/); [01 §2.1, §3.3](/specs/01-entity-graph/); [02 §2.5](/specs/02-vc-data-model/) |
| [PDR-S3-1](#44-pdr-s3-1-unit-of-assertion) Unit of assertion | (c) | Specified (design basis) | R-INDEPENDENCE, R-PROVENANCE, R-WITHDRAWAL, R-MINIMISATION, R-ALIGNMENT | [00 §4.1](/specs/00-architecture-overview/); [02 §2.1, §6.1, §8.1](/specs/02-vc-data-model/) |
| [PDR-S4-1](#45-pdr-s4-1-locus-of-trust) Locus of trust | (c), with (e), (f) | Specified (D8); the anchor's operator is provisional (consultation Q-TRUST-ANCHOR) | R-PARTICIPATION, R-DATA-PATH, R-INDEPENDENCE, R-ENTRY, R-AUTHORITY | [00 §6.1, §6.4](/specs/00-architecture-overview/); [04 §1.2, §2.3, §6.5, §10.5](/specs/04-openid-federation/) |
| [PDR-S5-1](#46-pdr-s5-1-exchange-model) Exchange model | (b), with (c), (e) | Provisional (consultation Q-EXCHANGE); an encrypted spare copy is not specified | R-ALIGNMENT, R-DATA-PATH, R-PARTICIPATION, R-MINIMISATION, R-COPIES | [11 §2, §3, §3.1](/specs/11-api-design/); [00 §4.5, §12.4](/specs/00-architecture-overview/); [03 §6.4, §6.5](/specs/03-did-methods/); [18 §4, §7](/specs/18-architecture-alternatives/) |
| [PDR-S6-1](#47-pdr-s6-1-access-and-consent-model) Access and consent model | (c) | Provisional (consultation Q-ACCESS-CONTROL) | R-MINIMISATION, R-ENTITLEMENT, R-CONTROLLER, R-DATA-PATH, R-ABSENCE | [11 §4](/specs/11-api-design/); [00 §3.4, §5.4](/specs/00-architecture-overview/); [02 §7.1, §7.5](/specs/02-vc-data-model/); [16 §8.5](/specs/16-framework-ontology/) |
| [PDR-S7-1](#48-pdr-s7-1-lifecycle-and-currency) Lifecycle and currency | (c), with (b), (d) | Provisional (consultation Q-CREDENTIAL-FORMAT, through the status mechanism); 14 §16 is proposed | R-WITHDRAWAL, R-REUSE, R-LIABILITY | [02 §8.1](/specs/02-vc-data-model/); [14 §1, §2, §16](/specs/14-credential-revocation/) |
| [PDR-S8-1](#49-pdr-s8-1-framework-operation) Framework operation | No position | Not a matter for the specification (consultation Q-TRUST-ANCHOR) | R-PARTICIPATION, R-DATA-PATH, R-ENTRY | [04 §1.2, §3, §10.1, §10.4, §10.5](/specs/04-openid-federation/); [00 §6.6](/specs/00-architecture-overview/); [18 §4, §6](/specs/18-architecture-alternatives/) |
| [PDR-S9-1](#410-pdr-s9-1-adoption-path) Adoption path | No position | Not a matter for the specification | R-INCREMENTAL, R-SMALL-FIRM | [00 §8.2](/specs/00-architecture-overview/); [07 §5.1, §8](/specs/07-state-assembly/) |
| [PDR-S2-3](#51-pdr-s2-3-identifier-scheme-per-subject-type) Identifier scheme per subject type | Options not lettered | Specified; the Person identifier is provisional (consultation Q-CONSUMER-WALLET) | R-SUBJECT, R-IDENTIFIERS | [01 §5.1](/specs/01-entity-graph/); [03 §1.3, §2.2, §3.2](/specs/03-did-methods/); [02 §3.2](/specs/02-vc-data-model/) |
| [PDR-S2-4](#52-pdr-s2-4-relationship-model) Relationship model | Options not lettered | Specified (D32, D33, D34) | R-INDEPENDENCE, R-WITHDRAWAL, R-ENTITLEMENT | [00 §3.3, §3.4](/specs/00-architecture-overview/); [01 §3.2, §3.3](/specs/01-entity-graph/); [16 §6.1](/specs/16-framework-ontology/) |
| [PDR-S2-5](#53-pdr-s2-5-identifier-evolution) Identifier evolution | Options not lettered | Provisional (consultation Q-EVOLVING-IDS) | R-SUBJECT, R-IDENTIFIERS | [01 §4.2, §9.1](/specs/01-entity-graph/); [03 §10.1](/specs/03-did-methods/) |
| [PDR-S3-2](#54-pdr-s3-2-credential-format) Credential format | (b), with (d) | Provisional (consultation Q-CREDENTIAL-FORMAT) | R-SEMANTICS, R-INTEROPERATION, R-ALIGNMENT, R-MINIMISATION, R-CLASSIFICATION, R-ARTEFACT | [02 §2.4, §9, §15.2](/specs/02-vc-data-model/); [00 §4.4](/specs/00-architecture-overview/); [14 §1](/specs/14-credential-revocation/) |
| [PDR-S3-9](#55-pdr-s3-9-credential-typology) Credential typology | Options not lettered | Specified (D4) for S3-9a, S3-9b, S3-9c, S3-9g and S3-9h; provisional (consultation Q-GROUNDING) for S3-9e; proposed for S3-9d; no position on S3-9f | R-SEMANTICS, R-EXTENSION, R-INDEPENDENCE, R-LIABILITY | [00 §1.1](/specs/00-architecture-overview/); [02 §3.1, §3.2, §4.4](/specs/02-vc-data-model/); [04 §6.1](/specs/04-openid-federation/); [07 §3.5](/specs/07-state-assembly/); [19 §2, §8](/specs/19-instruments/) |
| [PDR-S5-9](#56-pdr-s5-9-replication) Replication | Options not lettered | Provisional (consultation Q-EXCHANGE) | R-COPIES, R-CONFIDENTIALITY, R-MINIMISATION, R-DATA-PATH | [11 §3.1, §7.3, §8.1](/specs/11-api-design/); [00 §12.4](/specs/00-architecture-overview/) |
| [PDR-S5-10](#57-pdr-s5-10-subject-discovery) Subject discovery | Options not lettered | Provisional (consultation Q-SUBJECT-DISCOVERY) | R-DISCOVERY, R-ENTITLEMENT, R-CONTROLLER, R-DATA-PATH | [03 §6.4, §6.5](/specs/03-did-methods/); [11 §7.4](/specs/11-api-design/); [00 §5.3](/specs/00-architecture-overview/); [04 §5](/specs/04-openid-federation/); [18 §5, §7](/specs/18-architecture-alternatives/) |
| [PDR-S6-5](#58-pdr-s6-5-encryption-between-parties-and-at-rest) Encryption between parties and at rest | Options not lettered | Specified as a target only; the access tiers are provisional (consultation Q-ACCESS-CONTROL, Q-FILE-ACCESS) | R-CONFIDENTIALITY, R-MINIMISATION, R-CONTROLLER, R-ARTEFACT, R-COPIES | [00 §12.4, §12.5](/specs/00-architecture-overview/); [02 §6.6, §7.7](/specs/02-vc-data-model/) |
| [PDR-S6-9](#59-pdr-s6-9-disclosure-classification) Disclosure classification | Options not lettered | Provisional (consultation Q-ACCESS-CONTROL, Q-FILE-ACCESS) | R-CLASSIFICATION, R-PUBLIC, R-ENTITLEMENT, R-COPIES | [02 §7.1, §7.2, §7.3, §7.9](/specs/02-vc-data-model/); [07 §4.5](/specs/07-state-assembly/); [16 §8.2](/specs/16-framework-ontology/) |
| [PDR-S6-10](#510-pdr-s6-10-entitlement-demonstration) Entitlement demonstration | Options not lettered | Provisional (consultation Q-ACCESS-CONTROL) | R-ENTITLEMENT, R-ABSENCE, R-PARTICIPATION | [11 §4](/specs/11-api-design/); [00 §5.4, §6.6](/specs/00-architecture-overview/); [02 §7.4, §7.5, §7.7](/specs/02-vc-data-model/) |
| [PDR-S7-3](#511-pdr-s7-3-validity-and-refresh-policy-per-data-type) Validity and refresh policy per data type | (c), with (b) | Proposed (14 §16, no consultation question) | R-REUSE, R-WITHDRAWAL, R-LIABILITY | [14 §16.2, §16.3, §16.4, §16.5](/specs/14-credential-revocation/); [07 §4.5](/specs/07-state-assembly/) |
| [PDR-S7-4](#512-pdr-s7-4-correction-versus-withdrawal) Correction versus withdrawal | Options not lettered | Specified for revocation and suspension; that no reason is recorded is proposed (14 §16.1) | R-WITHDRAWAL, R-LIABILITY | [14 §1, §8, §16.1, §16.6](/specs/14-credential-revocation/) |
| [PDR-S7-5](#513-pdr-s7-5-supersession) Supersession | (b) | Specified for revocation (14 §1); that the new credential stands alone is proposed (14 §16.1) | R-WITHDRAWAL, R-LIABILITY | [14 §1, §16.1](/specs/14-credential-revocation/); [02 §5.5](/specs/02-vc-data-model/); [07 §7.3](/specs/07-state-assembly/) |

## 4. Root Decisions

### 4.1 PDR-S0-1: Scope

**Reading: (b).** Closest to (b). The specification models residential sale and purchase in England and Wales, with Property and Title kept beyond any one sale. Lettings are named and not specified; remortgage, transfer of equity and Scotland are not modelled.

**Reasons.** R-REUSE needs something to outlive the transaction: a fact attached only to a sale cannot be reused by the next one. Keeping enduring facts on Property and Title, which reference no transaction, is what lets the next sale find and reuse them (R-SUBJECT). Limiting the model to one transaction type keeps the first increment small (R-INCREMENTAL).

**Strongest counter-argument.** An enduring record needs somebody to keep it between sales, and the specification does not say who holds Property and Title credentials once a sale completes, or how a later sale finds them beyond the discovery proposal in 03 §6.5. Until that is answered, (b) is a data model rather than a working logbook, and the practical difference from (a) is smaller than the decision map's note implies.

**What would change the reading.** A scope decision of (a) leaves the entity model usable but removes any obligation to keep enduring facts. A decision of (c) or (d) needs lettings, remortgage or the Scottish process modelled, which the entity set does not yet cover.

**Status in the specification.** Specified.

**Requirements.** R-REUSE, R-SUBJECT, R-INCREMENTAL.

**Specification.** [00 §1.1, §3.8](/specs/00-architecture-overview/); [01 §2.1](/specs/01-entity-graph/); [16 §2, §5.3](/specs/16-framework-ontology/).

---

### 4.2 PDR-S1-1: Vocabulary inheritance

**Reading: (d).** Closest to (d), and wider than it. No field vocabulary is shared. Each form and source is described in its own words as an instrument, its answers are grounded in published terms, and anyone can publish an instrument with terms of its own. The PDTF schema shapes the relationship credentials and the composed view, and is not a shape that sources issue in. The shared layer is the entity graph and the way a term is described.

**Reasons.** Describing each source once, in its own words, lets existing forms and registers take part without restating their data, and the drafts already cover the property information forms (R-INCREMENTAL). Grounding gives each answer a meaning that does not depend on one schema's documentation (R-SEMANTICS). A publisher with a new use mints its own terms and says what they are made of, so an extension, or another sector's vocabulary, needs no one's agreement first (R-EXTENSION, R-INTEROPERATION).

**Strongest counter-argument.** Most of the published terms are this specification's own, so a shared schema could in practice be replaced by a shared ontology from one author. The terms are candidates that no one outside has reviewed (02 §10.6), every source needs an instrument before it can issue at all, and no second organisation has yet published one (20 §7). Until one does, the claim that a stranger can understand a new instrument is a design and not a demonstrated result.

**What would change the reading.** If an external ontology were shown to cover residential conveyancing facts to a comparable depth, (b) would cost less in the long run. If two organisations grounding the same form reach different facts for a material share of its questions, or sources cannot be brought to publish instruments at the rate needed, the option narrows to (a).

**Status in the specification.** Provisional (consultation Q-GROUNDING).

**Requirements.** R-SEMANTICS, R-EXTENSION, R-INTEROPERATION, R-INCREMENTAL.

**Specification.** [19 §2, §7](/specs/19-instruments/); [20 §5](/specs/20-meaning/); [00 §4.6](/specs/00-architecture-overview/); [01 §2.4](/specs/01-entity-graph/); [02 §10.3](/specs/02-vc-data-model/).

---

### 4.3 PDR-S2-1: Subject model

**Reading: (c).** (c) Hybrid. Facts that endure attach to Property and Title, which never reference a transaction; facts about this sale attach to the Transaction, which references them. The boundary criterion is the Logbook Test. It can also be read as (b) with the Transaction as one more subject.

**Reasons.** Facts on Property and Title persist beyond the sale and can be reused by the next one (R-SUBJECT, R-REUSE). Facts about this sale, such as the number of sellers or whether the seller is a company, stay on the Transaction rather than distorting the property record. One subject per credential means a fact can be disclosed without the rest of a pack (R-MINIMISATION).

**Strongest counter-argument.** The Logbook Test is a criterion written by the schema's authors and applied by them. The decision map notes that agreeing a boundary criterion different parties apply consistently may matter more than the option, and consistent application by independent parties has not been tested.

**What would change the reading.** Evidence that independent parties applying the Logbook Test to the same fields reach different answers often would mean the criterion needs restating, or that (b), with no boundary to draw, is the more workable option.

**Status in the specification.** Specified (D26, D30).

**Requirements.** R-SUBJECT, R-REUSE, R-MINIMISATION.

**Specification.** [00 §3.6, §3.8](/specs/00-architecture-overview/); [01 §2.1, §3.3](/specs/01-entity-graph/); [02 §2.5](/specs/02-vc-data-model/).

---

### 4.4 PDR-S3-1: Unit of assertion

**Reading: (c).** (c) Verifiable credentials. Every fact enters as a signed credential carrying issuer, subject, validity, status and, where the issuer is not the source, evidence.

**Reasons.** A relying party verifies a signed credential against the issuer's published key and federation statement, so trust in the fact does not reduce to trust in whoever served it (R-INDEPENDENCE). Evidence travels with the claim (R-PROVENANCE), status makes withdrawal visible (R-WITHDRAWAL), and one subject per credential allows a fact to be disclosed alone (R-MINIMISATION). The data model is the W3C standard that wallet ecosystems use (R-ALIGNMENT).

**Strongest counter-argument.** Where a provider holds signing keys for persons and organisations (00 §7.5, 06 §10.1), verification shows that the provider signed with a key bound to the subject's identifier. Independence from that provider is then a matter of its conduct, not of cryptography, for as long as custodial keys are the norm.

**What would change the reading.** If relying parties could not in practice verify credentials without calling the issuing platform, the design would deliver (b) in effect, and the reasons above would not hold.

**Status in the specification.** Specified (design basis).

**Requirements.** R-INDEPENDENCE, R-PROVENANCE, R-WITHDRAWAL, R-MINIMISATION, R-ALIGNMENT.

**Specification.** [00 §4.1](/specs/00-architecture-overview/); [02 §2.1, §6.1, §8.1](/specs/02-vc-data-model/).

---

### 4.5 PDR-S4-1: Locus of trust

**Reading: (c), with (e), (f).** (c) Federated, composed with (e) and (f) for some issuers. A trust anchor publishes signed statements and trust marks naming the instruments each issuer may issue, verifiable offline. Primary sources can act as root issuers, and regulators issuing professional trust marks is a possible target. (b) is compared and not taken.

**Reasons.** A verifier trusts a pinned anchor key and follows a signed chain, so it needs no call to a registry at verification time (R-INDEPENDENCE, R-DATA-PATH). Authority is itself a signed, dated statement with a stated basis (R-AUTHORITY). Authorisation by instrument lets an issuer be authoritative for the particular certificate, search or report it answers for, rather than for a whole category. Accreditation follows published criteria with recorded refusals and review (R-ENTRY, proposed in 04 §10.5).

**Strongest counter-argument.** Federation depends on operational capability that is not widely deployed in the UK, and an anchor every verifier pins is a dependency even if no data flows through it. In the first phase one organisation holds the anchor and every trust-mark role (04 §10.1), which is the condition R-PARTICIPATION tests for. The decision map's distinction between expressing an authority that already exists and establishing one is not yet drawn in the specification.

**What would change the reading.** If a registry consulted only about authority were shown to meet R-PARTICIPATION and R-DATA-PATH as well, offline verification would be the remaining difference. If statutory designation covers most sources, federation is needed for far fewer issuers than the design assumes.

**Status in the specification.** Specified (D8); the anchor's operator is provisional (consultation Q-TRUST-ANCHOR).

**Requirements.** R-PARTICIPATION, R-DATA-PATH, R-INDEPENDENCE, R-ENTRY, R-AUTHORITY.

**Specification.** [00 §6.1, §6.4](/specs/00-architecture-overview/); [04 §1.2, §2.3, §6.5, §10.5](/specs/04-openid-federation/).

---

### 4.6 PDR-S5-1: Exchange model

**Reading: (b), with (c), (e).** (b) between systems and (c) for wallets. Systems order, deposit, read and watch credentials through one common interface, found through the federation. The record of a transaction has one home, which every party reads, and which may be a repository serving many orchestrators. OpenID for Verifiable Credential Issuance and for Verifiable Presentations serve a person's wallet and identities from other frameworks. Replication between platforms is not needed for a party to have current data; an encrypted spare copy (e) remains possible and is not specified.

**Reasons.** The standard issuance and presentation protocols assume a wallet whose holder is the credential's subject, and have no way to name a property or deliver a result days later, so they are used where a wallet is present and not between servers (R-PARTICIPATION). The interface carries standard credentials and does not describe their contents, so a new instrument needs no change to it. Identity, authorisation and events use existing standards (R-ALIGNMENT). A disclosure decision is made each time a party asks (R-MINIMISATION), and no intermediary sits between parties (R-DATA-PATH). Encrypting replicated credentials per recipient is the route by which a copy stays subject to the original's conditions (R-COPIES).

**Strongest counter-argument.** The decision map's note applies: a bespoke interface can strand the sector from the wallet ecosystem, and a change to it needs coordination. Keeping the credential standard limits that and does not remove it. Much property data also moves today by replication, so systems that mirror each other would have to change how they work, and a single home makes every party to a sale depend on one system for it.

**What would change the reading.** If the OpenID issuance protocol, or a profile of it, gains a way to name a subject and deliver later, or presentation between servers is shown to work at sector volumes, the reading moves towards (c) alone. If replication cannot be conditioned to meet R-COPIES, (e) drops out.

**Status in the specification.** Provisional (consultation Q-EXCHANGE); an encrypted spare copy is not specified.

**Requirements.** R-ALIGNMENT, R-DATA-PATH, R-PARTICIPATION, R-MINIMISATION, R-COPIES.

**Specification.** [11 §2, §3, §3.1](/specs/11-api-design/); [00 §4.5, §12.4](/specs/00-architecture-overview/); [03 §6.4, §6.5](/specs/03-did-methods/); [18 §4, §7](/specs/18-architecture-alternatives/).

---

### 4.7 PDR-S6-1: Access and consent model

**Reading: (c).** (c) Graph-derived, first part only. Read access follows from a role-bearing relationship credential on the transaction, presented by the party or already held by the system asked, and filtered by each credential's terms of use. The second part, explicit delegated consent for parties outside the transaction, is not specified.

**Reasons.** Entitlement follows from a verifiable relationship rather than from a central access list, so no service sits in the path of every read (R-DATA-PATH). Terms of use on each credential narrow what a role sees (R-ENTITLEMENT, R-MINIMISATION). Access does not wait on the data subject presenting each fact (R-ABSENCE).

**Strongest counter-argument.** The controller and processor analysis for each flow is not done: 16 §8.5 lists the flows with their lawful basis still to be stated, and the decision map warns that getting it wrong invalidates decisions downstream. A buyer's own offer opens data classified for transaction participants as soon as it is made, so that class is only as private as the willingness to sign an offer. In the first phase enforcement is platform-level. Parties outside the transaction have no route.

**What would change the reading.** If the flow-by-flow analysis finds a flow whose lawful basis cannot follow from a role relationship, that flow needs consent or another basis, and the reading moves towards (c) in full or (d) for that flow.

**Status in the specification.** Provisional (consultation Q-ACCESS-CONTROL).

**Requirements.** R-MINIMISATION, R-ENTITLEMENT, R-CONTROLLER, R-DATA-PATH, R-ABSENCE.

**Specification.** [11 §4](/specs/11-api-design/); [00 §3.4, §5.4](/specs/00-architecture-overview/); [02 §7.1, §7.5](/specs/02-vc-data-model/); [16 §8.5](/specs/16-framework-ontology/).

---

### 4.8 PDR-S7-1: Lifecycle and currency

**Reading: (c), with (b), (d).** (c) Active status checking, mandatory on every credential, with (b) issuer-declared validity where expiry is known, and (d) re-issuance when a fact changes. Supersession, capture dates, currency classes, acceptance windows and refresh are proposed in 14 §16.

**Reasons.** Without status, a withdrawn credential cannot be told from a current one (R-WITHDRAWAL). A capture date and a currency class let a later relying party judge whether a fact is recent enough to reuse (R-REUSE). A replacement names what it replaces and why, so a party relying on the earlier credential can see that it changed (R-LIABILITY).

**Strongest counter-argument.** Status answers whether an issuer has withdrawn a credential, not whether the fact is still true, and the currency model that addresses the second is a proposal. Status lookups reveal interest in a subject (S7-6). Running a status list is a standing cost for every issuer, which bears on R-SMALL-FIRM.

**What would change the reading.** The status mechanism follows the credential format (S3-2), as the decision map notes: a different format brings a different status list. If acceptance windows set by relying parties prove unworkable without industry limits, the currency model needs a shared floor.

**Status in the specification.** Provisional (consultation Q-CREDENTIAL-FORMAT, through the status mechanism); 14 §16 is proposed.

**Requirements.** R-WITHDRAWAL, R-REUSE, R-LIABILITY.

**Specification.** [02 §8.1](/specs/02-vc-data-model/); [14 §1, §2, §16](/specs/14-credential-revocation/).

---

### 4.9 PDR-S8-1: Framework operation

**Reading: No position.** No position. The specification describes an interim, project-led operator of the trust anchor and holds the long-term operator open. It constrains the answer in one respect: the anchor publishes signed statements that verifiers fetch and cache, and is outside the data path.

**Reasons.** Who operates the framework is a governance decision. What the specification can state is the technical consequence of any choice: an operator that signs statements, rather than carries data, meets R-DATA-PATH whoever it is, and criteria, refusal and review written into the accreditation process (04 §10.5) apply to any operator.

**Strongest counter-argument.** The specification assumes a single anchor with the powers 04 lists. An arrangement with several anchors, or none, would need parts of 04 rewritten, so the specification is not neutral between every option the decision might consider. The ecosystem roles of 00 §6.6 (proposed) hold each role in a separate federation entity, so roles can be handed over one at a time, but they still assume one anchor.

**What would change the reading.** Not applicable. A decision that placed the operator in the data path would conflict with 04 §1.2 and require it to change.

**Status in the specification.** Not a matter for the specification (consultation Q-TRUST-ANCHOR).

**Requirements.** R-PARTICIPATION, R-DATA-PATH, R-ENTRY.

**Specification.** [04 §1.2, §3, §10.1, §10.4, §10.5](/specs/04-openid-federation/); [00 §6.6](/specs/00-architecture-overview/); [18 §4, §6](/specs/18-architecture-alternatives/).

---

### 4.10 PDR-S9-1: Adoption path

**Reading: No position.** No position. The parallel running in the specification is a migration path for an implementation moving from the v3 shape to the entity graph, keeping v3-shaped output for existing consumers. It is not a sector adoption path.

**Reasons.** How the sector moves, and whether by mandate, incentive or flag day, is for the bodies that own adoption. The specification's contribution is that an adopter can keep emitting the v3 shape for consumers that have not moved (R-INCREMENTAL).

**Strongest counter-argument.** Backward-compatible output makes parallel running and voluntary adoption cheaper than a flag day, so the specification is not neutral in effect between (a) and the others. It also says nothing about transacting with a party that has not adopted at all.

**What would change the reading.** Not applicable.

**Status in the specification.** Not a matter for the specification.

**Requirements.** R-INCREMENTAL, R-SMALL-FIRM.

**Specification.** [00 §8.2](/specs/00-architecture-overview/); [07 §5.1, §8](/specs/07-state-assembly/).


## 5. Decisions Within the Strands

### 5.1 PDR-S2-3: Identifier scheme per subject type

**Reading: Options not lettered.** Property by UPRN and Title by title number, as URNs; a Transaction, an Organisation and a Person by `did:web`, a Person's hosted by the account provider, with `did:key` for a person who holds their own key; relationship credentials by URN with a random identifier.

**Reasons.** Property and Title take identifiers that already exist and persist beyond any transaction, so the next sale reaches the same subject (R-SUBJECT). Parties that sign or host endpoints take a resolvable identifier; a person gets one without running any infrastructure, and an organisation can host its own or use a provider's (R-IDENTIFIERS).

**Strongest counter-argument.** A URN for a UPRN or title number does not resolve to anything: knowing the identifier does not tell a party where facts about it are held (see S5-10). A person's identifier is hosted and keyed by a provider, which makes the provider's continuity part of the person's identity, mitigated but not removed by the succession rule (03 §8.4).

**What would change the reading.** A decision that persons hold their own keys in a wallet as the norm (S2-7, consultation Q-CONSUMER-WALLET) would make `did:key` or a wallet-native method the primary Person identifier, with hosted `did:web` the fallback.

**Status in the specification.** Specified; the Person identifier is provisional (consultation Q-CONSUMER-WALLET).

**Requirements.** R-SUBJECT, R-IDENTIFIERS.

**Specification.** [01 §5.1](/specs/01-entity-graph/); [03 §1.3, §2.2, §3.2](/specs/03-did-methods/); [02 §3.2](/specs/02-vc-data-model/).

---

### 5.2 PDR-S2-4: Relationship model

**Reading: Options not lettered.** Relationships are signed credentials, each separately revocable. A role exists only on such a credential, every role-bearing credential references the Transaction, and nothing nests. The standing link between a property and its titles references no transaction.

**Reasons.** A relationship that is a signed assertion can be checked against its issuer's key rather than taken from whoever serves the record (R-INDEPENDENCE). One copy of each role means revoking it removes it everywhere (R-WITHDRAWAL). The same credential is what a party presents to show entitlement, so the decision map's link from S2-4 to S6-10 holds by construction (R-ENTITLEMENT).

**Strongest counter-argument.** Relationship credentials are issued by the account provider or the transaction's orchestrator, so checking one independently shows that the provider asserted the relationship, not that it is true. Who may issue a role credential, and whether that issuer may refuse, is stated in prose (16 §9) rather than as a rule a verifier can check.

**What would change the reading.** If relationship issuers could not be held to a verifiable rule, the advantage over fields on a record would reduce to revocability, and S6-10 would need another source of entitlement.

**Status in the specification.** Specified (D32, D33, D34).

**Requirements.** R-INDEPENDENCE, R-WITHDRAWAL, R-ENTITLEMENT.

**Specification.** [00 §3.3, §3.4](/specs/00-architecture-overview/); [01 §3.2, §3.3](/specs/01-entity-graph/); [16 §6.1](/specs/16-framework-ontology/).

---

### 5.3 PDR-S2-5: Identifier evolution

**Reading: Options not lettered.** On first registration, the Title credential issued under the title number lists the unregistered identifier in `alsoKnownAs`, and the registry's link to the property supersedes the one asserted before registration. Who mints an identifier for unregistered land is held open.

**Reasons.** Facts recorded under the old identifier stay reachable after the change, and there is one authoritative link after registration rather than two competing ones (R-SUBJECT).

**Strongest counter-argument.** A property with no UPRN yet, such as a new build, has no identifier at all, because the Property identifier is UPRN only. De-duplicating minted identifiers for unregistered land needs a way to find existing ones, which depends on discovery (S5-10).

**What would change the reading.** An authority that mints identifiers for properties without a UPRN, or for unregistered land, would replace the minting options held open here.

**Status in the specification.** Provisional (consultation Q-EVOLVING-IDS).

**Requirements.** R-SUBJECT, R-IDENTIFIERS.

**Specification.** [01 §4.2, §9.1](/specs/01-entity-graph/); [03 §10.1](/specs/03-did-methods/).

---

### 5.4 PDR-S3-2: Credential format

**Reading: (b), with (d).** (b) for the specification's own credentials, with (d) on the accepting side. Its credentials use the W3C data model in JSON-LD, secured as `vc+jwt`, with Data Integrity permitted alongside. Credentials in other formats, mdoc and SD-JWT VC, are verified natively against their own frameworks.

**Reasons.** The JSON-LD context carries grounded meaning with each credential, which is what lets credentials built to different schemas be composed (R-SEMANTICS, R-INTEROPERATION). One required securing mechanism means a verifier that supports it can verify every conformant credential (R-INTEROPERATION). The access policy travels inside the signed credential and source documents are bound by digest, so classification and artefact references need no extension (R-CLASSIFICATION, R-ARTEFACT). Accepting other formats natively keeps identity wallets usable (R-ALIGNMENT).

**Strongest counter-argument.** The options paper names wallet acceptance as the deciding constraint, and wallets limited to the formats of current high-assurance profiles cannot hold these credentials (R-ALIGNMENT). There is no native selective disclosure (R-MINIMISATION). The decisive reason rests on grounding that is still a pilot (02 §10.6), and the reference libraries do not yet implement the required securing mechanism.

**What would change the reading.** Confirmation that the target wallets and profiles will not accept this format, or a grounding approach that works as well with SD-JWT VC, would move the reading to (a) or to (d) with SD-JWT VC as the required minimum.

**Status in the specification.** Provisional (consultation Q-CREDENTIAL-FORMAT).

**Requirements.** R-SEMANTICS, R-INTEROPERATION, R-ALIGNMENT, R-MINIMISATION, R-CLASSIFICATION, R-ARTEFACT.

**Specification.** [02 §2.4, §9, §15.2](/specs/02-vc-data-model/); [00 §4.4](/specs/00-architecture-overview/); [14 §1](/specs/14-credential-revocation/).

---

### 5.5 PDR-S3-9: Credential typology

**Reading: Options not lettered.** Yes: a fixed, flat set of eleven named types, one for each entity and relationship, and two about a person, of which one is proposed (02 §3.10), binding for the specification's own credentials. No type per category of data and no catch-all type. The sub-decisions: the axis is the entity (S3-9a); eleven types, flat (S3-9b); binding (S3-9c); migration by parallel running (S3-9h). Facts spanning types (S3-9e): provisionally, a response to a form takes the type of its main entity, and the others are identified from the transaction when state is composed. Versioning (S3-9d): proposed by instrument and not by type, with each edition a new instrument, numbered response formats, and meanings corrected by release (19 §8). Composition invariance (S3-9f) has no position.

**Reasons.** Types follow subjects, so a credential has one subject and its kind is fixed by the type (R-SEMANTICS). Where the data is a form or a source record, the schema names the instrument, so the type set does not grow with the sources. Authority within a type is expressed by naming instruments, a finer unit than the type, as the decision map anticipates is needed for a type that spans authorities (R-INDEPENDENCE, R-LIABILITY). Without a catch-all type, every fact has a defined home, and grounded facts with no equivalent go to a marked sidecar rather than an untyped credential (R-EXTENSION).

**Strongest counter-argument.** Typing by entity puts every property fact, from a flood risk to an EPC, under one type, so a type says little about what a credential contains or who may issue it; authorisation by instrument carries the weight, and every source needs a published instrument before it can. The versioning rules have not been through a real change of edition, and composition is not yet shown to be invariant (02 §5.5; 07 §3.5).

**What would change the reading.** If authorising by instrument proves unmanageable in practice, for example because editions change faster than trust marks are renewed, a typology by authoritative source (the S3-9a alternative) would serve R-LIABILITY better.

**Status in the specification.** Specified (D4) for S3-9a, S3-9b, S3-9c, S3-9g and S3-9h; provisional (consultation Q-GROUNDING) for S3-9e; proposed for S3-9d; no position on S3-9f.

**Requirements.** R-SEMANTICS, R-EXTENSION, R-INDEPENDENCE, R-LIABILITY.

**Specification.** [00 §1.1](/specs/00-architecture-overview/); [02 §3.1, §3.2, §4.4](/specs/02-vc-data-model/); [04 §6.1](/specs/04-openid-federation/); [07 §3.5](/specs/07-state-assembly/); [19 §2, §8](/specs/19-instruments/).

---

### 5.6 PDR-S5-9: Replication

**Reading: Options not lettered.** A system may keep a copy of what the parties it serves may read, obtained by asking as each of them, and no more. Complete copies are not exchanged between platforms, because each record has one home. The copy keeps the original's conditions, is held separately for each party, and is not offered to others as the record. Moving a record to a new home is the one case in which a system receives all of it. An encrypted spare copy is described as a possibility and not specified.

**Reasons.** A party can obtain nothing by copying that it could not obtain by asking, because asking is how the copy is made (R-COPIES). Access is decided at the home each time, and a system holds nothing that none of its parties may read (R-CONFIDENTIALITY, R-MINIMISATION). The home of each record is chosen by its orchestrator, so no body governing the framework is in the path (R-DATA-PATH).

**Strongest counter-argument.** The home is a single point of failure for its records, and nothing yet says what happens if it closes without handing them over. Each system serving several parties has to keep their copies apart, which no outside party can observe. Large records are fetched once for each party served and not once for each platform.

**What would change the reading.** Evidence that homes are not reliable enough in practice would strengthen the case for a required spare copy, which would need the encryption model completed and a view on whether a holder of ciphertext is a controller.

**Status in the specification.** Provisional (consultation Q-EXCHANGE).

**Requirements.** R-COPIES, R-CONFIDENTIALITY, R-MINIMISATION, R-DATA-PATH.

**Specification.** [11 §3.1, §7.3, §8.1](/specs/11-api-design/); [00 §12.4](/specs/00-architecture-overview/).

---

### 5.7 PDR-S5-10: Subject discovery

**Reading: Options not lettered.** The transaction's identifier travels with the sale and resolves to the system that holds it, which is the normal route. With only a property or title, a federated query: the federation's list is the registry of repositories, and each answers for itself about one subject at a time. A sale that is being marketed is confirmed to anyone who asks about that property; any other sale only to a party entitled to read a restricted credential in it. There is no central index, and no operation that lists holdings.

**Reasons.** A party holding only a UPRN or title number can locate every repository with holdings about it, without prior arrangement, and the obligation to answer makes the query complete (R-DISCOVERY). No party sees every query or sits in the data path (R-DATA-PATH). Restricted credentials are never returned by the query, only through the normal access route (R-ENTITLEMENT), and repositories are asked to record queries so a subject can learn who asked (R-CONTROLLER).

**Strongest counter-argument.** A party instructed before the property is marketed still gets no answer until its instruction is on the record, which is the newly instructed party the requirement describes. Confirming a marketed sale lets anyone willing to ask property by property assemble a list, and limits slow that without preventing it. If nobody holds Property and Title between sales, there is nothing to find.

**What would change the reading.** Evidence of bulk copying that the limits do not hold, or so many repositories that queries fail, would each reopen it: the first towards narrower disclosure, the second towards an index that names repositories. A decision on what evidence of instruction suffices before marketing would close the remaining gap.

**Status in the specification.** Provisional (consultation Q-SUBJECT-DISCOVERY).

**Requirements.** R-DISCOVERY, R-ENTITLEMENT, R-CONTROLLER, R-DATA-PATH.

**Specification.** [03 §6.4, §6.5](/specs/03-did-methods/); [11 §7.4](/specs/11-api-design/); [00 §5.3](/specs/00-architecture-overview/); [04 §5](/specs/04-openid-federation/); [18 §5, §7](/specs/18-architecture-alternatives/).

---

### 5.8 PDR-S6-5: Encryption between parties and at rest

**Reading: Options not lettered.** As a target, credentials replicated between platforms are encrypted, with a content key wrapped for each recipient chosen by the credential's access policy; source documents are referenced by digest and encrypted in the same way when synchronised. Not implemented in the first phase, and the detail is deferred to a sub-spec not yet written.

**Reasons.** A platform that relays credentials for a transaction it is not party to cannot read them (R-CONFIDENTIALITY). The recipient set follows the signed access policy, so a copy is readable only by those the original was for (R-COPIES). The digest binds a document to the credential wherever it was fetched from (R-ARTEFACT).

**Strongest counter-argument.** Until the sub-spec exists, confidentiality between parties rests on each host's access control, which R-CONFIDENTIALITY does not accept. Encryption at rest is not addressed apart from replication. Whether a platform that cannot decrypt is a processor, a controller or neither is for S6-4, and the design should not be read as answering it.

**What would change the reading.** If per-recipient wrapping proved unworkable at the rate parties join and leave a transaction, a service that re-encrypts on request would be needed, which reintroduces a party in the data path.

**Status in the specification.** Specified as a target only; the access tiers are provisional (consultation Q-ACCESS-CONTROL, Q-FILE-ACCESS).

**Requirements.** R-CONFIDENTIALITY, R-MINIMISATION, R-CONTROLLER, R-ARTEFACT, R-COPIES.

**Specification.** [00 §12.4, §12.5](/specs/00-architecture-overview/); [02 §6.6, §7.7](/specs/02-vc-data-model/).

---

### 5.9 PDR-S6-9: Disclosure classification

**Reading: Options not lettered.** Four levels (public, transaction participants, role-restricted, party only) and a personal-data flag. The issuer assigns them inside the signed credential, no system classifies by the kind of data, every credential carries exactly one access policy, and the policy travels with the fact into composed state and copies.

**Reasons.** A fact's class can be read from the fact itself, without asking the issuer, and no holder or relaying platform can change it (R-CLASSIFICATION). Anyone passing composed state on applies each path's policy to the receiver (R-COPIES). Role restrictions, and recipients named by identifier, narrow access below the transaction (R-ENTITLEMENT).

**Strongest counter-argument.** Everything rests on the issuer choosing well: a fact marked too openly is shared by every system that follows the policy, and the guidance for issuers is advice. The recommended policy for a title register extract is transaction participants although the register is open to anyone, so the framework adds a step the source does not, which is the case R-PUBLIC tests (02 §7.3 gives the reason). The participants level gives every role in a transaction every fact at that level, including personal data such as proprietors' names. The taxonomy is not reasoned against S6-4 and S6-8.

**What would change the reading.** A decision that facts public at source stay public in the framework would change that recommendation. Evidence that the participants level discloses more than roles need would argue for finer classes or per-recipient issue as the norm.

**Status in the specification.** Provisional (consultation Q-ACCESS-CONTROL, Q-FILE-ACCESS).

**Requirements.** R-CLASSIFICATION, R-PUBLIC, R-ENTITLEMENT, R-COPIES.

**Specification.** [02 §7.1, §7.2, §7.3, §7.9](/specs/02-vc-data-model/); [07 §4.5](/specs/07-state-assembly/); [16 §8.2](/specs/16-framework-ontology/).

---

### 5.10 PDR-S6-10: Entitlement demonstration

**Reading: Options not lettered.** A party proves control of its DID, and its role comes from a relationship credential on the transaction. A system that holds the credential checks it directly; any other receives it once, as a presentation exchanged for a short-lived access token. Status is checked and a revoked credential fails. The role reaches only that transaction's property, titles and parties, and the access policy of each credential is applied on every read. Public data needs no presentation.

**Reasons.** The credential that establishes the relationship is the proof of entitlement, so no separate access list is consulted (R-ENTITLEMENT). Relationship credentials are issued by providers, so the data subject need not be online for a party to be admitted (R-ABSENCE).

**Strongest counter-argument.** Entitlement is role-level unless the issuer names recipients, so a party with a role can obtain facts it has no need for at that role's level, and a buyer takes a role by making an offer, without the seller's agreement. Nothing signed by the seller's side records whether an offer was accepted. Exchanging a presentation for a token uses a grant outside the published analysis of the security profile, and needs review. A party whose role rests on a TransactionRole is admitted by the orchestrator, which could refuse a conformant participant (R-PARTICIPATION); the duty to admit on published evidence and record refusals is a proposal (00 §6.6.2), not yet a rule.

**What would change the reading.** If the flow-by-flow controller analysis (S6-4) finds a flow whose lawful basis does not follow from a role, entitlement for that flow needs a consent or delegation artefact (S6-3), which the specification does not define.

**Status in the specification.** Provisional (consultation Q-ACCESS-CONTROL).

**Requirements.** R-ENTITLEMENT, R-ABSENCE, R-PARTICIPATION.

**Specification.** [11 §4](/specs/11-api-design/); [00 §5.4, §6.6](/specs/00-architecture-overview/); [02 §7.4, §7.5, §7.7](/specs/02-vc-data-model/).

---

### 5.11 PDR-S7-3: Validity and refresh policy per data type

**Reading: (c), with (b).** (c), with (b), as a mechanism without periods. Each relying party publishes acceptance windows as policy, keyed to data type and milestone; the issuer can set a hard expiry; each schema path has a currency class; the composer flags a path outside a window and never drops it. Any body can publish a baseline policy that a party adopts or tightens, which approaches (d) without a framework-set maximum. The periods are left to the bodies that produce and rely on the data.

**Reasons.** Every credential has a capture date, so a later party can judge age without asking the issuer, and re-collection is forced by age rather than by structure (R-REUSE). A stale path is visible in composed state rather than silently used (R-LIABILITY).

**Strongest counter-argument.** The options paper notes that periods cannot be invented and that the producing bodies are not at the table. The mechanism is untested across more than one implementation, and an acceptance window set by each relying party may diverge enough to recreate the re-collection R-REUSE exists to avoid.

**What would change the reading.** If relying parties' windows diverge widely in a build round, framework-set periods for the categories concerned, (a) or (d), would serve R-REUSE better than consumer-set ones.

**Status in the specification.** Proposed (14 §16, no consultation question).

**Requirements.** R-REUSE, R-WITHDRAWAL, R-LIABILITY.

**Specification.** [14 §16.2, §16.3, §16.4, §16.5](/specs/14-credential-revocation/); [07 §4.5](/specs/07-state-assembly/).

---

### 5.12 PDR-S7-4: Correction versus withdrawal

**Reading: Options not lettered.** Not distinct operations on status: a correction is a revocation plus a reissue, a withdrawal is a revocation. A new credential does not say which it follows. Suspension is the one distinct status operation, for disputes and investigations.

**Reasons.** One status operation keeps the status list simple and cacheable. Each credential stands alone, so it can be read and checked without any other. Subscribers are told of a change of status (R-WITHDRAWAL).

**Strongest counter-argument.** Neither a withdrawal nor a reissue carries a reason, so a consumer cannot tell an error from an update or from the end of a relationship without comparing credentials or asking the issuer. That serves R-LIABILITY poorly. Revocation by a party other than the issuer is unresolved.

**What would change the reading.** Evidence that consumers act differently on withdrawal for error than on other revocations would argue for a reason on status itself, at a cost in status-list privacy (S7-6).

**Status in the specification.** Specified for revocation and suspension; that no reason is recorded is proposed (14 §16.1).

**Requirements.** R-WITHDRAWAL, R-LIABILITY.

**Specification.** [14 §1, §8, §16.1, §16.6](/specs/14-credential-revocation/).

---

### 5.13 PDR-S7-5: Supersession

**Reading: (b).** (b): the new credential does not name the one it follows, and the issuer revokes the old one where it should no longer be accepted. A credential whose paths are pruned by another issuer's later credential stays valid, and conflict resolution between issuers is not prescribed.

**Reasons.** Status makes the old credential's withdrawal discoverable by anyone holding it (R-WITHDRAWAL). Each credential stands alone, so an issuer needs no knowledge of what it issued before, and the current value comes from composition.

**Strongest counter-argument.** The options paper expects the difficulty to surface in interaction with versioning, which is proposed here by instrument (19 §8) and untested, and only in real reissue sequences across more than one implementation. With no back-reference there is no audit trail from old to new in the credentials themselves, and a consumer finds supersession only through composition (R-LIABILITY).

**What would change the reading.** A need in practice to show why a credential was reissued, or to trace one from its predecessor, would argue for restoring the back-reference, (d).

**Status in the specification.** Specified for revocation (14 §1); that the new credential stands alone is proposed (14 §16.1).

**Requirements.** R-WITHDRAWAL, R-LIABILITY.

**Specification.** [14 §1, §16.1](/specs/14-credential-revocation/); [02 §5.5](/specs/02-vc-data-model/); [07 §7.3](/specs/07-state-assembly/).

<!-- trace:end -->
