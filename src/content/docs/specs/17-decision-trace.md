---
title: "17 Decision Trace"
description: "PDTF 2.0 specification document."
---


**Version:** 0.1 (Draft)
**Date:** 9 December 2026
**Author:** Ed Molyneux
**Status:** Draft. The root decisions are traced; the decisions within the strands are not yet
**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

---

## 1. Purpose

The governance record for a property data trust framework sets out a map of decisions: ten root decisions, one for each strand, and the decisions within each strand beneath them ([decision map](https://github.com/property-data-standards-co/governance/blob/main/decision-map.md)). Each decision has a question, lettered options and the requirements it is traced to. Existing work enters those decisions as evidence rather than as a starting assumption, and this specification is existing work.

This sub-spec records, decision by decision, which option the design of this specification corresponds to, and why, in terms of the governance record's requirements. It is evidence for those decisions. It is not an answer to any of them, and nothing in it has been adopted by anyone other than this specification's authors.

## 2. How to Read the Trace

### 2.1 Readings

Each entry gives a **reading**: the option letter, or letters, in the decision map that the specification's design corresponds to. Where the design composes options, the first letter is the principal one. Where it fits no option well, the entry says so.

Each entry then gives the **reasons**, stated in requirement terms only; the **strongest counter-argument** to the reading; **what would change the reading**; the **status** of the relevant text in this specification (specified, provisional with the consultation question that holds it open, or proposed); the **requirements** the reading bears on; and the **sections** of this specification where the design is stated.

The counter-argument is part of the entry, not an afterthought. A reading with no counter-argument and no condition under which it would change is a preference, not evidence.

### 2.2 No Position

"No position" is a legitimate reading. This specification is a technical framework. Who operates a framework built from it, what such a framework covers, and how and when the sector adopts it are not this specification's decisions to take. Where a decision is of that kind, the entry says so, and states what the specification nonetheless constrains, so that the constraint is visible rather than implicit.

### 2.3 Source and Maintenance

The trace cites the decision map and the requirement set at the governance commit named in `trace/decisions.json`. Option letters are cited as the decision map gives them; the map never renumbers an option, so a letter keeps its meaning when options are added.

The entries are kept in `trace/decisions.json`. `scripts/build-registry.py` checks each entry (identifier, option letters, requirement identifiers against the requirement set, specification references), writes the generated sections of this document from it, and copies the trace into the registry. Edit the data file, not the generated sections; the check fails if they differ.

When a design changes, the entry for each decision it bears on changes in the same pull request. When the decision map or the requirement set changes, the source commit moves and the entries are re-read against it.

<!-- trace:begin. Generated from trace/decisions.json by scripts/build-registry.py: do not edit by hand -->

## 3. Summary

| Decision | Reading | Status in the specification | Requirements | Specification |
|---|---|---|---|---|
| [PDR-S0-1](#41-pdr-s0-1-scope) Scope | (b) | Specified | R-REUSE, R-SUBJECT, R-INCREMENTAL | [00 §1.1, §3.8](/specs/00-architecture-overview/); [01 §2.1](/specs/01-entity-graph/); [16 §2, §5.3](/specs/16-framework-ontology/) |
| [PDR-S1-1](#42-pdr-s1-1-vocabulary-inheritance) Vocabulary inheritance | (d) | Provisional (consultation Q-GROUNDING) | R-SEMANTICS, R-EXTENSION, R-INTEROPERATION, R-INCREMENTAL | [00 §4.6](/specs/00-architecture-overview/); [01 §2.3, §2.4](/specs/01-entity-graph/); [02 §10.3, §15.1](/specs/02-vc-data-model/) |
| [PDR-S2-1](#43-pdr-s2-1-subject-model) Subject model | (c) | Specified (D26, D30) | R-SUBJECT, R-REUSE, R-MINIMISATION | [00 §3.6, §3.8](/specs/00-architecture-overview/); [01 §2.1, §3.3](/specs/01-entity-graph/); [02 §2.5](/specs/02-vc-data-model/) |
| [PDR-S3-1](#44-pdr-s3-1-unit-of-assertion) Unit of assertion | (c) | Specified (design basis) | R-INDEPENDENCE, R-PROVENANCE, R-WITHDRAWAL, R-MINIMISATION, R-ALIGNMENT | [00 §4.1](/specs/00-architecture-overview/); [02 §2.1, §6.1, §8.1](/specs/02-vc-data-model/) |
| [PDR-S4-1](#45-pdr-s4-1-locus-of-trust) Locus of trust | (c), with (e), (f) | Specified (D8); the anchor's operator is provisional (consultation Q-TRUST-ANCHOR) | R-PARTICIPATION, R-DATA-PATH, R-INDEPENDENCE, R-ENTRY, R-AUTHORITY | [00 §6.1, §6.4](/specs/00-architecture-overview/); [04 §1.2, §2.3, §6.5, §10.5](/specs/04-openid-federation/) |
| [PDR-S5-1](#46-pdr-s5-1-exchange-model) Exchange model | (c), with (e) | Specified for (c); replication is a target, not specified | R-ALIGNMENT, R-DATA-PATH, R-PARTICIPATION, R-MINIMISATION, R-COPIES | [00 §4.5, §12.4](/specs/00-architecture-overview/); [03 §6.4, §6.5](/specs/03-did-methods/) |
| [PDR-S6-1](#47-pdr-s6-1-access-and-consent-model) Access and consent model | (c) | Provisional (consultation Q-ACCESS-CONTROL) | R-MINIMISATION, R-ENTITLEMENT, R-CONTROLLER, R-DATA-PATH, R-ABSENCE | [00 §3.4, §5.4](/specs/00-architecture-overview/); [02 §7.1, §7.5](/specs/02-vc-data-model/); [16 §8.5](/specs/16-framework-ontology/) |
| [PDR-S7-1](#48-pdr-s7-1-lifecycle-and-currency) Lifecycle and currency | (c), with (b), (d) | Provisional (consultation Q-CREDENTIAL-FORMAT, through the status mechanism); 14 §16 is proposed | R-WITHDRAWAL, R-REUSE, R-LIABILITY | [02 §8.1](/specs/02-vc-data-model/); [14 §1, §2, §16](/specs/14-credential-revocation/) |
| [PDR-S8-1](#49-pdr-s8-1-framework-operation) Framework operation | No position | Not a matter for the specification (consultation Q-TRUST-ANCHOR) | R-PARTICIPATION, R-DATA-PATH, R-ENTRY | [04 §1.2, §3, §10.1, §10.4, §10.5](/specs/04-openid-federation/) |
| [PDR-S9-1](#410-pdr-s9-1-adoption-path) Adoption path | No position | Not a matter for the specification | R-INCREMENTAL, R-SMALL-FIRM | [00 §8.2](/specs/00-architecture-overview/); [07 §5.1, §8](/specs/07-state-assembly/) |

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

**Reading: (d).** Closest to (d), and wider than it. The PDTF schema is the reference shape for the entity schemas, each field is grounded in external vocabularies, and a credential built to any other grounded schema is admissible. The shared layer is the entity graph and the grounding, not one field vocabulary.

**Reasons.** An existing schema in production use gives the first increment a vocabulary that already covers the property information forms (R-INCREMENTAL). Grounding each field in an external vocabulary gives a field a meaning that does not depend on one schema's documentation (R-SEMANTICS). Admitting other grounded schemas means an extension, or another sector's vocabulary, does not have to be mapped field by field into this one (R-EXTENSION, R-INTEROPERATION).

**Strongest counter-argument.** Taking any participant's existing schema as the reference shape makes that schema's structure the starting point, and the burden of argument falls on whoever wants it changed. The grounding that is meant to make the schema one option among several is a pilot: its terms are unreviewed and its entity anchors undecided (02 §10.6). Until the grounding is complete, admissibility of other schemas is a mechanism rather than a demonstrated result.

**What would change the reading.** If an external ontology were shown to cover residential conveyancing facts to a comparable depth, (b) would cost less in the long run. If grounding cannot carry the meaning of a field well enough for two schemas to be composed, the option narrows to (a).

**Status in the specification.** Provisional (consultation Q-GROUNDING).

**Requirements.** R-SEMANTICS, R-EXTENSION, R-INTEROPERATION, R-INCREMENTAL.

**Specification.** [00 §4.6](/specs/00-architecture-overview/); [01 §2.3, §2.4](/specs/01-entity-graph/); [02 §10.3, §15.1](/specs/02-vc-data-model/).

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

**Reading: (c), with (e), (f).** (c) Federated, composed with (e) and (f) for some issuers. A trust anchor publishes signed statements and trust marks carrying path-level authorisation, verifiable offline. Primary sources can act as root issuers, and regulators issuing professional trust marks is a possible target. (b) is compared and not taken.

**Reasons.** A verifier trusts a pinned anchor key and follows a signed chain, so it needs no call to a registry at verification time (R-INDEPENDENCE, R-DATA-PATH). Authority is itself a signed, dated statement with a stated basis (R-AUTHORITY). Path-level authorisation lets an issuer be authoritative for particular facts rather than a whole category. Accreditation follows published criteria with recorded refusals and review (R-ENTRY, proposed in 04 §10.5).

**Strongest counter-argument.** Federation depends on operational capability that is not widely deployed in the UK, and an anchor every verifier pins is a dependency even if no data flows through it. In the first phase one organisation holds the anchor and every trust-mark role (04 §10.1), which is the condition R-PARTICIPATION tests for. The decision map's distinction between expressing an authority that already exists and establishing one is not yet drawn in the specification.

**What would change the reading.** If a registry consulted only about authority were shown to meet R-PARTICIPATION and R-DATA-PATH as well, offline verification would be the remaining difference. If statutory designation covers most sources, federation is needed for far fewer issuers than the design assumes.

**Status in the specification.** Specified (D8); the anchor's operator is provisional (consultation Q-TRUST-ANCHOR).

**Requirements.** R-PARTICIPATION, R-DATA-PATH, R-INDEPENDENCE, R-ENTRY, R-AUTHORITY.

**Specification.** [00 §6.1, §6.4](/specs/00-architecture-overview/); [04 §1.2, §2.3, §6.5, §10.5](/specs/04-openid-federation/).

---

### 4.6 PDR-S5-1: Exchange model

**Reading: (c), with (e).** (c), with (e) as a target, which together approach (f). Issuance and presentation use OpenID for Verifiable Credential Issuance and for Verifiable Presentations, with issuers discovered through the federation. Encrypted replication between platforms is a target, to be specified in a sub-spec not yet written.

**Reasons.** Standard issuance and presentation protocols are those that wallet and smart-data ecosystems use, so an extension or a new participant needs no coordinated change to a bespoke interface (R-ALIGNMENT, R-PARTICIPATION). Presentation puts a disclosure decision at the moment a party asks (R-MINIMISATION), and no hub sits between parties (R-DATA-PATH). Encrypting replicated credentials per recipient is the route by which a copy stays subject to the original's conditions (R-COPIES).

**Strongest counter-argument.** Much property data moves today by replication, and under replication the disclosure decision at the time of asking disappears, as the decision map notes. The specification names replication as a target without its conditions, so the part of the design that matches current practice is the part that is least specified.

**What would change the reading.** If replication cannot be conditioned to meet R-COPIES, the reading narrows to (c) alone. If the presentation protocols prove too immature for machine-to-machine use at sector volumes, (b) against a common specification becomes the practical alternative.

**Status in the specification.** Specified for (c); replication is a target, not specified.

**Requirements.** R-ALIGNMENT, R-DATA-PATH, R-PARTICIPATION, R-MINIMISATION, R-COPIES.

**Specification.** [00 §4.5, §12.4](/specs/00-architecture-overview/); [03 §6.4, §6.5](/specs/03-did-methods/).

---

### 4.7 PDR-S6-1: Access and consent model

**Reading: (c).** (c) Graph-derived, first part only. Read access follows from a role-bearing relationship credential on the transaction, presented by the party and filtered by each credential's terms of use. The second part, explicit delegated consent for parties outside the transaction, is not specified.

**Reasons.** Entitlement follows from a verifiable relationship rather than from a central access list, so no service sits in the path of every read (R-DATA-PATH). Terms of use on each credential narrow what a role sees (R-ENTITLEMENT, R-MINIMISATION). Access does not wait on the data subject presenting each fact (R-ABSENCE).

**Strongest counter-argument.** The controller and processor analysis for each flow is not done: 16 §8.5 lists the flows with their lawful basis still to be stated, and the decision map warns that getting it wrong invalidates decisions downstream. Membership is granted by whoever issues role credentials, so access depends on that issuer, and in the first phase enforcement is platform-level. Parties outside the transaction have no route.

**What would change the reading.** If the flow-by-flow analysis finds a flow whose lawful basis cannot follow from a role relationship, that flow needs consent or another basis, and the reading moves towards (c) in full or (d) for that flow.

**Status in the specification.** Provisional (consultation Q-ACCESS-CONTROL).

**Requirements.** R-MINIMISATION, R-ENTITLEMENT, R-CONTROLLER, R-DATA-PATH, R-ABSENCE.

**Specification.** [00 §3.4, §5.4](/specs/00-architecture-overview/); [02 §7.1, §7.5](/specs/02-vc-data-model/); [16 §8.5](/specs/16-framework-ontology/).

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

**Strongest counter-argument.** The specification assumes a single anchor with the powers 04 lists. An arrangement with several anchors, or none, would need parts of 04 rewritten, so the specification is not neutral between every option the decision might consider.

**What would change the reading.** Not applicable. A decision that placed the operator in the data path would conflict with 04 §1.2 and require it to change.

**Status in the specification.** Not a matter for the specification (consultation Q-TRUST-ANCHOR).

**Requirements.** R-PARTICIPATION, R-DATA-PATH, R-ENTRY.

**Specification.** [04 §1.2, §3, §10.1, §10.4, §10.5](/specs/04-openid-federation/).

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

None is traced yet.
<!-- trace:end -->
