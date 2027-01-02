---
title: "18 Architecture Alternatives"
description: "PDTF 2.0 specification document."
---


**Version:** 0.1 (Draft)
**Date:** 10 December 2026
**Author:** Ed Molyneux
**Status:** Draft. Evidence for the governance record's decisions, not an answer to them
**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

---

## 1. Purpose

This sub-spec compares the ecosystem architecture of [00 §6.6](/specs/00-architecture-overview/) with the other shapes a property data framework could take, requirement by requirement. It is evidence for the decisions that choose a shape, chiefly PDR-S5-1 (exchange model), PDR-S5-10 (subject discovery) and PDR-S8-1 (framework operation). It does not answer them. The requirements it uses are the 29 candidate requirements in the governance record ([requirements](https://github.com/property-data-standards-co/governance/blob/main/requirements.md)), at the commit named in `trace/decisions.json`, none of which is ratified, and a different requirement set would give a different comparison.

Where this architecture does worse than an alternative, that is stated first. The decision trace ([17](/specs/17-decision-trace/)) reads the same design one decision at a time; this sub-spec reads it as a whole.

## 2. What Is Being Compared

An architecture here is an answer to three questions: who holds credentials for others, who runs a transaction, and how a party finds what is held. Everything else is held constant where the alternative allows it: signed credentials ([02](/specs/02-vc-data-model/)), issuer authority resolved through the federation ([04](/specs/04-openid-federation/)), and the vocabulary ([01](/specs/01-entity-graph/)).

### 2.1 What Every Candidate Needs

Three things do not go away under any candidate that meets R-INDEPENDENCE, so they do not distinguish one candidate from another.

- **Signed credentials.** A consumer can check a fact without trusting whoever passed it on only if the issuer signed it. A central store does not change that. It changes where the signed credential sits.
- **A way to establish who may assert what.** A relying party still has to learn that an issuer was entitled to sign. That is PDR-S4-1, and a central store answers it only by becoming the registry of issuers, which is option (b) of that decision.
- **Keys held for people who will not hold them.** A consumer or a two-person firm still needs a key to sign and, under encryption, to decrypt (R-SMALL-FIRM, R-ABSENCE). Some account provider holds it.

A central hub therefore removes discovery, replication between platforms, and the work of proving that many implementations interoperate. It does not remove the federation, the account providers or the keys.

### 2.2 The Candidates

| | Candidate | Holding | Running a transaction | Finding what is held |
|---|---|---|---|---|
| **A** | Federated roles (this specification) | Many repositories, each accredited ([00 §6.6](/specs/00-architecture-overview/)) | Many orchestrators, one per transaction | A query each repository answers for itself ([03 §6.5](/specs/03-did-methods/)) |
| **B** | Single hub, access-controlled | One store; data trusted because the hub holds it | The hub | Look in the hub |
| **C1** | Single encrypted repository | One store of signed credentials, each encrypted to the transaction's and its recipients' keys ([00 §12.4](/specs/00-architecture-overview/)) | Many orchestrators | Look in the repository |
| **C2** | Single encrypted hub | As C1 | The hub, for every transaction | Look in the hub |
| **D** | Central index, federated holding | Many repositories | Many orchestrators | A register mapping each subject to the repositories holding data about it |
| **E** | Point-to-point APIs | Each system holds its own data, unsigned | Each system | Bilateral arrangement |
| **F** | Replication between platforms | Every participating platform holds a full copy | Whichever platform started it | Ask any platform in the group |
| **G** | Holder wallets only | Each data subject and firm, in its own wallet | Nobody; parties present directly | Ask the holder |

B is how a single industry platform usually works. E and F are how much property data moves today. C1 and C2 are the single industry-wide hub made safe by encryption: the hub holds only ciphertext, and only recipients can decrypt it.

## 3. Requirements That Do Not Discriminate

Fourteen requirements are met or failed by things other than the architecture's shape: the vocabulary, the credential model or the conformance suite. Any candidate that keeps signed credentials and the vocabulary meets them equally. They are R-SUBJECT, R-IDENTIFIERS, R-SEMANTICS, R-EXTENSION (for C1, C2 and A, where the store does not need to understand what it holds), R-BOUNDARY, R-PROVENANCE, R-ARTEFACT, R-AUTHORITY, R-LIABILITY, R-CLASSIFICATION, R-PUBLIC, R-RENDERING and R-ALIGNMENT, plus R-WITHDRAWAL wherever status lists are kept. B, E and F fail several of them, but because their data is unsigned or their interfaces are bespoke, not because of their topology. G fails R-PUBLIC, because every disclosure waits on the holder; it also fails R-ABSENCE, which is in the table below.

The comparison below uses the fifteen that do discriminate.

## 4. Comparison

**Met** means met by the structure. **Governed** means met only if the operator of a single point is governed to meet it, through published and appealable criteria, regulation or statute, so the requirement is answered by S8 rather than by the architecture. **Partly** means met with a stated gap. **Fails** means the structure prevents it.

| Requirement | A | B | C1 | C2 | D | E | F | G |
|---|---|---|---|---|---|---|---|---|
| R-DISCOVERY | Partly | Met | Met | Met | Met | Fails | Partly | Fails |
| R-PARTICIPATION | Met | Governed | Governed | Governed | Governed | Met | Governed | Met |
| R-DATA-PATH | Met | Governed | Governed | Governed | Met | Met | Met | Met |
| R-ENTRY | Met | Governed | Governed | Governed | Governed | Fails | Fails | Met |
| R-INDEPENDENCE | Met | Fails | Met | Met | Met | Fails | Fails | Met |
| R-REUSE | Met | Partly | Met | Met | Met | Fails | Partly | Met |
| R-CONTROLLER | Partly | Met | Met | Met | Partly | Partly | Fails | Met |
| R-CONFIDENTIALITY | Met | Fails | Met | Met | Met | Fails | Fails | Met |
| R-MINIMISATION | Met | Governed | Partly | Partly | Partly | Met | Fails | Met |
| R-COPIES | Met | Met | Met | Met | Met | Partly | Fails | Met |
| R-ENTITLEMENT | Met | Governed | Met | Met | Met | Partly | Fails | Met |
| R-ABSENCE | Met | Met | Met | Met | Met | Met | Met | Fails |
| R-SMALL-FIRM | Met | Met | Met | Met | Met | Met | Met | Fails |
| R-INCREMENTAL | Met | Fails | Partly | Fails | Met | Met | Met | Fails |
| R-INTEROPERATION | Partly | Met | Met | Met | Partly | Partly | Partly | Partly |

Some of the ratings are not obvious:

- **R-DATA-PATH for B, C1 and C2.** The test asks whether data transits a body that *governs the framework*. A single hub run by a venture separate from the framework's governing body passes as worded, even though every transaction transits it. It fails if the same body governs the framework and runs the hub. A single hub therefore needs the separation between operating the framework and operating infrastructure that the governance record's decision map asks PDR-S8-1 to test.
- **R-MINIMISATION for C1 and C2.** Encryption hides content, not activity. The hub learns which properties are in a transaction, which parties are admitted to each, and who reads what and when. That is the leak the requirements record names between R-DISCOVERY and R-CONTROLLER, concentrated in one body. D has the same exposure for queries. A spreads it across repositories, each of which sees only what it holds.
- **R-CONTROLLER for A.** Where the controller of each flow is is stated per flow ([16 §8.5](/specs/16-framework-ontology/)), but with many repositories and orchestrators the mapping has more parties. One hub is one controller.
- **R-INTEROPERATION for A.** Two conformant implementations must exchange without agreement. With one hub there is only one counterparty, so the requirement is met trivially. With many, it rests on the conformance suite ([15](/specs/15-conformance-testing/)).

## 5. Where This Architecture Does Worse

**Discovery is incomplete by construction.** A federated query finds what is held only if every repository answers, and it finds nothing between sales if nobody holds Property and Title credentials then ([03 §6.5](/specs/03-did-methods/)). C1, C2 and D are complete as long as everyone deposits.

**The controller mapping has more parties.** Each repository, orchestrator and account provider is a controller or a processor for something. That makes R-CONTROLLER harder to meet and harder to explain to a data subject than one hub would.

**There are more moving parts.** Accreditation, conformance and interoperation testing are needed for every repository and orchestrator, where a single hub needs them once. That cost lands on the framework and on every implementer, and it is the main practical argument for a single hub.

**There is no single place to audit.** One hub can hold a complete record of who read what about a property. A has to assemble that record from each repository's query records, which [03 §6.5](/specs/03-did-methods/) (item 6) recommends but does not require.

## 6. Where This Architecture Does Better

**No single point of refusal.** In A, no organisation can keep a conformant party out of the framework. An orchestrator can refuse admission to one sale, but only against evidence it has published, with the refusal recorded ([00 §6.6.2](/specs/00-architecture-overview/)), and a party can take its business to another orchestrator. In B, C1 and C2, the hub decides who may hold, and in C2 also who may take part in any sale. That can be governed, but then R-PARTICIPATION is met by the hub's governance and not by the architecture, and it is only as good as that governance.

**Activity is not concentrated.** No body in A learns of every transaction. Under C1 and C2 one body does, encryption notwithstanding.

**Adoption is incremental.** Existing hubs and case-management systems can take part role by role, keeping their own stores, without every participant moving at once (R-INCREMENTAL). A single hub needs everyone to deposit with it before discovery through it is complete, and C2 displaces every existing orchestration system.

**Failure stays local.** An outage, breach or insolvency affects the holdings of one repository. No requirement tests resilience or market concentration, so this advantage does not appear in §4. A coalition that weighs it should add a requirement for it rather than carry it as an unstated reason.

## 7. A Single Repository Is a Configuration of This Architecture

Nothing in A forbids a single repository. If the sector set up one industry-wide repository and every orchestrator deposited there, A would become C1. Discovery would collapse to a query with one respondent, and the rest of the architecture would be unchanged. C1 uses the same credentials, encryption, account providers and federation as A.

So the choice is not between A and C1. It is whether the framework **requires** one repository or **permits** many:

| | Requires one repository | Permits many |
|---|---|---|
| Discovery | Complete, if deposit is mandatory | Federated query; complete only if every repository answers |
| Controller mapping | One holder | One per repository |
| Who can refuse | The repository, governed | Nobody across the framework; an orchestrator for one sale, on published evidence |
| What one body sees | Every transaction's existence and access pattern | Its own holdings |
| Adoption | Everyone deposits | Role by role |
| A single shared repository | Mandatory | Possible, by choice |

Permitting many keeps a single repository possible without making it mandatory. Requiring one buys complete discovery and a single controller, and pays with a governed point of refusal and with concentrated activity.

### 7.1 The Enduring Record

The strongest case for a shared repository is the gap left by A: between sales there is no transaction and no orchestrator, so nothing in A says who holds a property's Property and Title credentials. A shared repository for that enduring record only, with transactions orchestrated and held as in A, would close the gap without routing live sales through one body. A could adopt it as an optional custodian holding the `repository` Trust Mark, and nothing else in A would change. Who operates it, and whether deposit would be required, are questions for S2 and S8, not for this specification.

## 8. What Would Change This Comparison

- **The federated query proves incomplete in practice.** If repositories do not answer reliably, the case for D or C1 strengthens. The obligation in [03 §6.5](/specs/03-did-methods/) is tested for the Repository role, so this can be measured.
- **A single hub can be governed with published, appealable admission and statutory backing.** If so, C1 matches A on R-PARTICIPATION and R-ENTRY, and the remaining difference is concentration of activity.
- **Ciphertext held by a hub is treated as personal data with the hub as controller.** That bears on A's repositories as well, but it costs C1 and C2 most, because they hold everything.
- **Metadata can be protected.** If private information retrieval, or something like it, can hide the access pattern from the store at acceptable cost, C1 loses its main privacy disadvantage.
- **The requirement set changes.** A ratified requirement on resilience or market concentration would weigh against B, C1 and C2. Dropping R-PARTICIPATION or R-INCREMENTAL would remove most of A's advantage.
