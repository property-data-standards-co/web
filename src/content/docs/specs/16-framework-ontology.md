---
title: "16 Framework Ontology"
description: "PDTF 2.0 specification document."
---


**Version:** 0.14 (Draft)
**Date:** 2 January 2027
**Author:** Ed Molyneux
**Status:** Draft proposal. The artefacts of §11 are in review; nothing is published
**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

**Changes in v0.14:** §8.2 and C15 follow [02 §7.7](/specs/02-vc-data-model/): with `partyOnly`, `recipients` names the readers (D47). The published artefacts of §11 still hold the earlier expansion, and need to follow.

**Changes in v0.13:** §8.4 and §8.5 follow [02 §7.8](/specs/02-vc-data-model/): shared evidence and reliance credentials are equal routes, and the kind of commitment is stated.

**Changes in v0.12:** §9: every source is authorised by instrument, and the route by path is withdrawn ([04 §6.6](/specs/04-openid-federation/)).

**Changes in v0.11:** §6.3 notes the further condition on a representative's access ([11 §4.3](/specs/11-api-design/)). §8.2 derives `requesterRole` from credentials presented or held. §8.5 gains the order and deposit flows of sub-spec 11.

**Changes in v0.10:** §9 lists the issuer rule for the PersonCredential.

**Changes in v0.9:** The model is now written out: §3 and §11 describe the artefacts in review. §9 states authority by instrument, following [04 §6](/specs/04-openid-federation/). §7 gains C17 and C18, §6 names the terms, §5.2 calls the second kind Participant, and §5.3 and Q3 record both candidate anchors for the sale. Writing the rules as shapes changed three of them: C7, C9 and C15. Joint buyers share one Offer, and each signs for it (§5.4). The Transaction records registration, so a fulfilled sale can be told from one awaiting it (§5.3). F1 to F3 are done and Q4 is answered.

**Changes in v0.8:** §9 names the orchestrator as a kind of issuer, and the §8.5 flows name the repository as the system that holds, serves and answers discovery ([00 §6.6](/specs/00-architecture-overview/)).

**Changes in v0.7:** New §8.5 (proposed) lists each flow of personal data, with its parties and a place to state its controller and lawful basis, which it leaves to be stated.

**Changes in v0.6:** §8.4 and §12 Q8: refresh has a proposed mechanism in 14 §16, with acceptance windows expressed in this profile.

**Changes in v0.5:** Consultation questions are cited by identifier (for example Q-CREDENTIAL-FORMAT) rather than by number.

**Changes in v0.4:** §2 defers the jurisdiction to 00 §1.1, which now states it once for the specification (F6).

**Changes in v0.3:** §8 expresses `recipients` as a constraint on `requesterDid`. §8.4 and §12 Q8 record that reliance now has a proposed mechanism (02 §7.8).

**Changes in v0.2:** §9 states that a person's own statements are authorised by their relationship credential (04 §6.5).

---

## 1. Purpose

PDTF grounds the meaning of each **fact** it carries, field by field, in shared ontologies ([02 §10](/specs/02-vc-data-model/)). It does not yet do the same for **itself**. What a transaction is, what an offer is, which party holds which role, who may read a credential and who may issue one are stated in prose across several sub-specs and in the shape of the JSON Schemas. A reader, human or machine, has to assemble the model from those, and two careful readers can assemble different ones.

This sub-spec proposes that the framework's own model be stated as an ontology: a set of defined terms, the relations between them, the rules that constrain them, and the policies that govern access and issuance, each published in a standard machine-readable form. The aims are:

- **No ambiguity about the terms.** "Transaction", "Offer", "Seller" and the rest each have one definition, with a stated test for when two of them are the same one and for when one begins and ends.
- **Rules that can be checked.** A rule such as "role lives only on the relationship credential" (D32) is published as a constraint a program can run, not only as a paragraph.
- **Simpler implementations.** An implementer, or a software agent acting for one, can load the model, the constraints and the policies and derive behaviour from them, instead of re-deriving it from prose.

It specifies:

- how a framework term is defined (§4);
- the entities, and proposed definitions of the two that carry the most weight, Transaction and Offer (§5);
- the relations between entities and the role vocabulary (§6);
- the constraints, as a numbered list with their source (§7);
- a formal expression of the access policy as an ODRL profile (§8);
- how issuing authority is expressed (§9);
- the competency questions the ontology is tested against (§10);
- the artefacts to be published (§11);
- the changes it calls for in the schemas and the other sub-specs (§13).

## 2. Scope and Status

:::caution[Proposal: nothing here is settled]
This is a first draft, written to be argued with. Every definition, identity rule and candidate term in it is provisional. It enters the coalition's governance process as evidence, on the same footing as the rest of this specification, and nothing in it has been adopted by anyone.
:::

**It formalises; it does not decide.** Each rule this document expresses is owned by the sub-spec that states it: the entity graph by [01](/specs/01-entity-graph/), the access policy vocabulary and role identifiers by [02 §7](/specs/02-vc-data-model/), the grounding method and term lifecycle by [02 §10](/specs/02-vc-data-model/), and issuer authorisation by [04](/specs/04-openid-federation/). Where this document and an owning sub-spec disagree, the owning sub-spec is right and this document has a defect. Working assumptions on consultation questions are referenced here, never restated as settled.

**Where it adds something new, it says so.** Writing the model down formally exposes questions the prose leaves open: when a transaction ends, whether an offer is one thing or one per buyer, what a "Note of Interest" entitles its maker to read. Those are marked **Proposed** where this document suggests an answer and collected in §12.

**It does not change the wire format.** Credentials, schemas and the `termsOfUse` object are as the other sub-specs define them. A verifier is still not required to run a JSON-LD, RDF, SHACL or ODRL processor ([02 §10.1](/specs/02-vc-data-model/)). The artefacts in §11 are a precise statement of what a conformant implementation does, in whatever language it does it.

**It covers England and Wales,** the jurisdiction stated once for the whole specification in [00 §1.1](/specs/00-architecture-overview/).

**It is not the fact vocabulary.** Terms for facts about a property or a title (built form, tenure, flood history) are grounded under [02 §10](/specs/02-vc-data-model/). This document covers the terms the framework is built from.

## 3. Layers

The framework's meaning is stated in five layers. All five have a first version, in review with the schemas. None is published.

| Layer | States | Form | Owner of the rules | Status |
|---|---|---|---|---|
| Fact vocabulary | What each field of an entity means | SKOS/OWL terms, JSON-LD context, SSSOM mapping set, `x-semantic` annotations | [02 §10](/specs/02-vc-data-model/) | Pilot release ([02 §10.6](/specs/02-vc-data-model/)) |
| Core model | What each entity, relationship and role is | SKOS/OWL terms, in the same release and namespace | [01](/specs/01-entity-graph/); definitions proposed in §5 and §6 | In review |
| Constraints | What must hold of a valid entity graph | [SHACL](https://www.w3.org/TR/shacl/) shapes | [01](/specs/01-entity-graph/), [02](/specs/02-vc-data-model/); indexed in §7 | In review |
| Access policy | Who may read a credential | An [ODRL](https://www.w3.org/TR/odrl-model/) profile | [02 §7](/specs/02-vc-data-model/); formalised in §8 | In review |
| Issuing authority | Who may issue what | Trust Mark `pdtf_authority` claims naming instruments, each instrument's issuance profile, and issuer rules per credential type | [04 §6](/specs/04-openid-federation/), [02 §3](/specs/02-vc-data-model/); indexed in §9 | In review, except the issuer rules per credential type |

Each form is a W3C Recommendation already on the list of standards the grounding draws on ([02 §10.3](/specs/02-vc-data-model/)). The framework reuses their patterns as well as their terms: PROV-O for agents and acting on behalf of another, SKOS for the role and confidentiality vocabularies, SHACL for cardinality and consistency, ODRL for permissions.

## 4. How a Framework Term Is Defined

A label and a nearest-match anchor are not a definition. A framework term carries the same record as a fact term ([02 §10.4, §10.5](/specs/02-vc-data-model/)): label, definition, anchors and mappings, authority level and status. A term for an **entity** carries four things more.

| Part | Question it answers | Example (Property) |
|---|---|---|
| Identity | When are two of these the same one? | Same UPRN |
| Lifecycle | What brings one into being, and what ends it? | Begins when the UPRN is allocated; outlives every sale |
| Dependence | What else must exist for this to exist? | None |
| Distinctness | What must it not be confused with? | The Title (the legal estate), the Building (which may contain many properties) |

Every framework term is a **candidate at organisation level** ([02 §10.5](/specs/02-vc-data-model/)) until it has been through review, and is never presented as more.

Framework terms are published with the fact terms, under `https://trust.propdata.org.uk/ns/terms/`. The terms release already defines `Property`, `Title`, `Transaction`, `Offer` and `SellerCapacity` there as subject classes, and the framework's model extends those and does not define them again. The context continues to map every key to a `pdtf:` identifier until a term's release is published ([02 §10.6](/specs/02-vc-data-model/)). In this document `pdtf-t:` abbreviates the terms namespace, and any term IRI shown is illustrative.

## 5. Entities

### 5.1 Three Levels

Three things share each entity's name, and the ontology keeps them apart.

1. **The thing.** A sale, a person, a registered title, a retainer between a seller and a conveyancer. It exists whether or not anyone has issued a credential about it.
2. **The entity record.** The assembled state about that thing, shaped by an entity schema and identified by the thing's identifier ([01 §3.1](/specs/01-entity-graph/), [07](/specs/07-state-assembly/)).
3. **The credentials.** Signed claims by an issuer about the thing. `OfferCredential` is a class of credential; `Offer` is the class of thing its `credentialSubject` describes.

The definitions in this section are of the thing. For a relationship credential the thing is the relationship, and the credential is the framework's only evidence of it: revoking the credential is how the framework records that the relationship has ended ([14](/specs/14-credential-revocation/)).

### 5.2 Kinds of Entity

| Kind | Entities | What makes it this kind |
|---|---|---|
| Asset | Property, Title | Exists outside any sale. Identified by a public register's identifier |
| Participant | Person, Organisation | Can hold a role. Identified by a DID that is stable across sales |
| Intent | Transaction, Offer, Letting | A party's commitment to a course of action, with a beginning and an end. Exists only within a sale or letting |
| Relationship | SellerCapacity, Gift, Representation, TransactionRole | Links a party to a Transaction, and to another party where it has one. Embodies a role (D32) |
| Standing link | PropertyTitleLink | Links two assets. True outside any sale, and embodies no role (D34) |

Two entities sit in two kinds. `SellerCapacity` is the relationship that embodies the seller's intent, and `Offer` is both the buyer's intent and the relationship that embodies the buyer's role ([01 §3.2](/specs/01-entity-graph/)).

"Participant" is the published name of this kind, because the fact vocabulary uses `Party` for someone as a fact names them, such as a proprietor on a register, who may have no DID and hold no role. In prose here, "party" means a participant.

The kinds are disjoint except as just stated: an asset is never a participant, and a Person is never an Organisation.

### 5.3 Transaction

[00 §3.1](/specs/00-architecture-overview/) and [01 §3.2](/specs/01-entity-graph/) define the Transaction as the seller's intent to sell. The rest of this section is **proposed**: it draws out what that definition commits to.

> **Transaction.** One sale of one property, as proposed and pursued by its seller or sellers: the standing intent to transfer the titles named in it, from the moment a seller first asserts a capacity to sell until the buyer is registered as proprietor or the intent is given up.

"Intent" fixes the Transaction's **identity**, not its content. A Transaction is not only a state of mind: it accumulates offers, enquiries, contracts and milestones, and if it succeeds it ends with the transfer registered. What makes it *this* Transaction throughout is whose intent it is and what they intend to sell. No buyer is part of its identity.

| Part | Proposed rule | Follows from |
|---|---|---|
| Identity | One Transaction per continuous intent of the same seller side to sell the same Property. Its identifier is its `did:web` DID | [01 §3.1](/specs/01-entity-graph/); one Property per Transaction is itself provisional ([01 §9.1 Q2](/specs/01-entity-graph/), consultation [Q-MULTI-TITLE](/consultation/#q-multi-title)) |
| Begins | When a party asserts a `SellerCapacity` in respect of it | "This is what puts a title for sale" ([00 §3.7](/specs/00-architecture-overview/)) |
| Survives | A buyer withdrawing, an offer being rejected, a conveyancer or agent being replaced. Each ends a relationship, and the intent to sell stands | A Transaction carries several Offers ([01 §3.2](/specs/01-entity-graph/)); role-ended revocation ([14](/specs/14-credential-revocation/)) |
| Ends | When the transfer of every title sold has been registered at HM Land Registry (the intent is fulfilled), or when the seller side gives it up before completion (abandoned). Completion does not end it. An ended Transaction is never reopened, and a later sale of the same Property is a new Transaction | Legal title to registered land passes on registration, not on completion (Land Registration Act 2002, s.27). The rest is proposed here; see §12 Q1 |
| Depends on | One Property, and at least one party asserting a `SellerCapacity` | [01 §3.2](/specs/01-entity-graph/) |
| Not to be confused with | An Offer (the buyer's intent). A contract for sale (a document a Transaction may come to hold). The completion (one day in its life, not its end). The transfer (the event that fulfils it). A listing (an advertisement of it) | |

A Transaction has two phases, and ends in one of two ways:

| Phase | `status` values | Meaning |
|---|---|---|
| Pre-completion | `active`, `For sale`, `Under offer`, `Sold subject to contract`, `Contracts exchanged` | The intent stands and the sale is being agreed and prepared |
| Post-completion | `Completed` | Money and possession have passed and the transfer is executed. The Transaction is still in being: the tax return, the discharge of the seller's charges and the application to register are part of it |
| Ended: fulfilled | `Registered` | The transfer is registered and the buyer is the registered proprietor |
| Ended: abandoned | `Cancelled` | Given up without a transfer |

**How the end is recorded.** The Transaction's `status` ends at `Registered`, after `Completed`, and its `milestones` include `registration` ([01 §4.3](/specs/01-entity-graph/)). `started` is the date of the application, and `completed` the date HM Land Registry completed it. Both are kept because a completed registration has effect from the time of the application (Land Registration Act 2002, s.74), so the buyer became proprietor on the first date and it was known on the second. These record what the Transaction's orchestrator says. **The evidence** is HM Land Registry's Title credential for each title sold, naming the buyer as proprietor, and for unregistered land the first-registration Title that supersedes the unregistered identifier ([01 §4.2.2](/specs/01-entity-graph/)). A consumer that needs to rely on the registration reads that credential and not the status alone.

Relationships last as long as the Transaction does. A buyer's conveyancer still acts, and still needs to read, between completion and registration, so a `Representation` is not ended by completion.

**Sale and letting.** A letting is not a sale, but an application that handles sales will want to handle lettings with the same machinery, and the schema already carries the `status` values `To let` and `Let agreed`. **Proposed:** the ontology has a general class, `PropertyTransaction`, and two disjoint kinds of it.

| Class | Definition | Specified |
|---|---|---|
| PropertyTransaction (general) | A party's standing intent to dispose of an interest in one property | Only as the parent of the two below |
| Sale | The intent to transfer title | In full. Everything in this section, and every use of "Transaction" without qualification in this document and the other sub-specs, means a sale |
| Letting | The intent to grant a tenancy of the property | By name only |

Letting is subordinate and is expected to stay so. The framework names it, places the two lettings `status` values under it, and says nothing more: no roles, constraints, lifecycle or credentials are defined for a letting. The `Landlord` and `Tenant` roles of [02 §7.4](/specs/02-vc-data-model/) are roles in a sale (the landlord of a leasehold title, a tenant in occupation), not the parties to a Letting.

**Anchoring.** The candidate anchors for each entity are recorded once, in [01 §3.1.1](/specs/01-entity-graph/). The reasoning for the Transaction's is given here because it bears on the next section. The nearest published term to a seller's standing offer of something for sale is `schema:Offer`: "an offer to transfer some rights to an item". That is the Transaction, not the PDTF Offer, and it is the anchor [02 §10.3](/specs/02-vc-data-model/) already uses for "the sale". It is a close match, not an exact one, because a Transaction goes on to hold the progress of the sale as well as the offering.

The terms release in review anchors the sale at `schema:SellAction` instead, because the definition above runs to the registered transfer and an action has a beginning, an end and a status, where an offer does not. Neither is exact: a `SellAction` describes the sale from the point of view of its being made, and a Transaction can be abandoned without one. Which should be the anchor is open (§12 Q3).

### 5.4 Offer

> **Offer.** A buyer's intent to buy the property of one Transaction, on stated terms: an amount, conditions, and what is included and excluded.

| Part | Rule | Source |
|---|---|---|
| Identity | See below | |
| Begins | When the buyer makes it | D29 ([01 §3.3](/specs/01-entity-graph/)) |
| Ends | When it is withdrawn or rejected, or when the Transaction ends. The credential is then revoked | [14](/specs/14-credential-revocation/) |
| Depends on | Exactly one Transaction and at least one buyer. An Offer cannot exist without the Transaction it is made on | D32 |
| Not to be confused with | `schema:Offer` and the ODRL policy type `Offer`, both of which are the offering side. A mortgage offer (a lender's offer to a buyer). A contract | |

**The name collides with the standards.** In schema.org, and in commerce vocabularies generally, an *offer* is made by the party with something to sell. A PDTF Offer runs the other way: it is a bid. This document does not propose renaming it, because "offer" is the word the property industry uses. It does propose that the term's definition says so in its first sentence, that its record lists `schema:Offer` as a term it must not be mistaken for, and that it is not anchored there (§12 Q3).

**One offer, shared by joint buyers.** An offer is identified by its Transaction and `offerId`, and its terms are held once, in `Transaction.offers[offerId]`. The Offer entity is that offer. Joint buyers share one Offer entity, which names each of them.

It follows that:

- the Offer's `buyers` is a list of one or more ([01 §4.7](/specs/01-entity-graph/));
- a change in who the buyers are is a new offer. An offer by two people is not the same offer when one of them leaves it: the funding, and usually the lender's position, change. The old Offer is withdrawn and a new one made.

**One offer, a signature from each buyer.** The Offer is one entity, but each buyer it names issues their own `OfferCredential` about it, with the same content, and has the Buyer role only once they have ([02 §3.7a](/specs/02-vc-data-model/)). The entity says what the offer is; the credentials say who has committed to it. A single credential naming two buyers would let one of them speak for the other, and would raise the question of whose wallet holds it. This way each credential is bound to one person.

**Why an Offer is shared and a Representation is not.** A conveyancer acting for two sellers holds two Representations, one per client, even when the sellers instruct jointly (D33, §12 Q6). The difference is in what can end separately. A retainer is with each client, and one client can end theirs, on a separation for example, while the other's continues. An offer has no such parts: it stands or falls as a whole.

### 5.5 The Other Entities

Proposed definitions, to be read with the entity descriptions in [01 §3.1](/specs/01-entity-graph/), which they must not contradict.

| Entity | Definition | Identity | Ends when |
|---|---|---|---|
| Property | A unit of land and buildings identified by a UPRN | Same UPRN | The UPRN is retired |
| Title | A registered or unregistered title to an estate in land | Same title number, or same unregistered-title identifier (minting is open: [01 §9.1 Q7](/specs/01-entity-graph/)) | The title is closed or merged |
| Person | A natural person | Same DID. One person should have one DID across sales ([01 §4.4](/specs/01-entity-graph/)); the framework cannot detect one person holding two | Never, for the framework's purposes |
| Organisation | A legal entity other than a natural person | Same DID | The entity is dissolved |
| SellerCapacity | A party's claim to sell, in a stated capacity, in one Transaction | Same seller, Transaction and, where given, Title | The capacity is withdrawn or disproved, or the Transaction ends |
| Gift | A party's contribution of funds towards one Offer | Same donor, Transaction and `offerId` | The gift is cancelled, or the offer ends |
| Representation | One party's instruction of another to act for it in one Transaction, in a stated role | Same representative, represented party, role and Transaction (D33) | The instruction ends, or the Transaction ends |
| TransactionRole | A party's holding of a role in one Transaction where no more specific relationship applies | Same participant, role and Transaction | The role ends, or the Transaction ends |
| PropertyTitleLink | The fact that a Property is related to a Title, as at a date, on a stated basis | Same Property, Title and basis | Superseded or withdrawn by its issuer |

The definitions of Property and Title follow the pilot terms release.

## 6. Relations and Roles

### 6.1 Relations

The core model has few relations. Each is a reference field in an entity schema, and each is a property term with a domain and a range. Terms are named for the entity and the field: `transactionProperty`, `offerBuyer`, `representationRepresentedParty`. The five that say who holds a relationship are kinds of one general relation, `roleHolder`, so that a program can ask who holds a role without listing them, and "is within" is one term, `withinTransaction`, on all of them.

| Relation | From | To | Field | Cardinality |
|---|---|---|---|---|
| is a sale of | Transaction | Property | `property` | Exactly one (provisional, consultation Q-MULTI-TITLE) |
| conveys | Transaction | Title | `titlesToBeSold[]` | Ordered; the titles being sold |
| lists | Transaction | Person or Organisation | `participants[].participant` | Ordered roster; carries no role |
| is within | every role-bearing relationship | Transaction | `transaction` | Exactly one |
| sells | SellerCapacity | Person or Organisation | `seller` | Exactly one |
| is limited to | SellerCapacity | Title | `title` | At most one |
| is made by | Offer | Person or Organisation | `buyers[]` | One or more (§5.4) |
| is given by | Gift | Person or Organisation | `donor` | Exactly one |
| contributes to | Gift | Offer | `offerId` | At most one |
| is acted for by | Representation | Person or Organisation | `representative` | Exactly one |
| acts for | Representation | Person or Organisation | `representedParty` | Exactly one |
| is held by | TransactionRole | Person or Organisation | `participant` | Exactly one |
| relates | PropertyTitleLink | Property, Title | `property`, `title` | Exactly one of each |

Representation follows the PROV-O delegation pattern: the representative `prov:actedOnBehalfOf` the represented party, within the Transaction.

### 6.2 Roles

The role identifiers are stated once, in [02 §7.4](/specs/02-vc-data-model/), and are today strings such as `"Seller's Conveyancer"`. **Proposed:** each becomes a concept in a published SKOS scheme, with a stable IRI ending in the code below, and the string becomes that concept's label and its value mapping in the schemas. Nothing on the wire changes.

Most role identifiers pack two facts into one string: what the party does, and for whom. The scheme records them separately, so that a program can ask "who acts for the buyer?" without a list of strings.

| Role ([02 §7.4](/specs/02-vc-data-model/)) | Proposed code | Function | Acts for | Embodied by |
|---|---|---|---|---|
| Seller | `seller` | Principal | — | SellerCapacity |
| Buyer | `buyer` | Principal | — | Offer (accepted) |
| Prospective Buyer | `prospectiveBuyer` | Principal | — | Offer (not yet accepted) |
| Giftor | `giftor` | Funder | — | Gift |
| Seller's Conveyancer | `sellersConveyancer` | Conveyancer | Seller | Representation |
| Buyer's Conveyancer | `buyersConveyancer` | Conveyancer | Buyer | Representation |
| Estate Agent | `estateAgent` | Agent | Seller | Representation |
| Buyer's Agent | `buyersAgent` | Agent | Buyer | Representation |
| Mortgage Broker | `mortgageBroker` | Broker | Buyer | Representation |
| Surveyor | `surveyor` | Surveyor | Whoever instructs, if anyone | Representation or TransactionRole |
| Lender | `lender` | Funder | — | TransactionRole |
| Landlord | `landlord` | Interested party | — | TransactionRole |
| Tenant | `tenant` | Interested party | — | TransactionRole |
| Platform Support | `platformSupport` | Operator | — | TransactionRole |

Seller, Buyer and Lender each have a related term in the Financial Industry Business Ontology, recorded as related and not the same: that vocabulary defines them for products and debts in general.

"Buyer" in the *Acts for* column covers a Prospective Buyer, since a prospective buyer can be represented before making an offer (D29).

### 6.3 Derivation Rules

A role is never stored; it is derived from a credential that is valid, unrevoked and within the Transaction in question. The rules below formalise step 1 of [02 §7.5](/specs/02-vc-data-model/) and Appendix A of [01](/specs/01-entity-graph/).

| # | If a party holds | Then it has the role | Source |
|---|---|---|---|
| R1 | a `SellerCapacity` as `seller` | Seller | [01 §3.2](/specs/01-entity-graph/) |
| R2 | a place as a buyer on an Offer whose `status` is `Accepted`, and has issued an `OfferCredential` for it (§5.4) | Buyer | [02 §7.4](/specs/02-vc-data-model/) |
| R3 | a place as a buyer on an Offer whose `status` is `Pending`, and has issued an `OfferCredential` for it (§5.4) | Prospective Buyer | [01 Appendix A](/specs/01-entity-graph/) |
| R4 | a `Gift` as `donor` | Giftor | [01 §3.2](/specs/01-entity-graph/) |
| R5 | a `Representation` as `representative` | the `role` it names | [01 §3.2](/specs/01-entity-graph/) |
| R6 | a `TransactionRole` as `participant` | the `role` it names | [01 §3.2](/specs/01-entity-graph/) |
| R7 | a role derived by R5 | the same **side** as the party it acts for | Proposed |

These rules say what role a party holds. For access there is one further condition: a role held under R5 counts only while the represented party holds a role too ([11 §4.3](/specs/11-api-design/)).

An Offer whose status is `Withdrawn` or `Rejected` gives no role, and its credential is revoked ([14](/specs/14-credential-revocation/)). Every Offer has a status (C16). The schema's fifth value, `Note of Interest`, belongs to Scottish practice and is outside this model (§2): no rule gives it a role.

## 7. Constraints

The rules below are what must hold of a valid entity graph. Each is stated in the sub-spec named, which remains its owner; this list gives each a stable identifier and a severity so that it can be published as a SHACL shape and cited by a conformance test ([15](/specs/15-conformance-testing/)). A constraint resting on a working assumption is marked provisional and changes when its owner does.

| # | Constraint | Severity | Source |
|---|---|---|---|
| C1 | A Transaction is a sale of exactly one Property | Violation (provisional) | [01 §9.1 Q2](/specs/01-entity-graph/), consultation Q-MULTI-TITLE |
| C2 | Every role-bearing relationship (SellerCapacity, Offer, Gift, Representation, TransactionRole) references exactly one Transaction | Violation | D32 |
| C3 | A PropertyTitleLink references no Transaction | Violation | D34 |
| C4 | A roster entry carries no role | Violation | D32 |
| C5 | A party appears at most once in a Transaction's roster | Violation | [01 §4.4](/specs/01-entity-graph/) |
| C6 | No party is both Seller and Buyer of the same Transaction | Violation | [01 §4.4](/specs/01-entity-graph/) |
| C7 | A party's role is embodied by a specific relationship where one exists and by a TransactionRole only otherwise, never both for the same role. A representative holds one Representation per party represented | Violation where both exist. Warning where only a TransactionRole does: state converted from the earlier schema has this, because that schema does not say who instructed whom | [01 §3.2](/specs/01-entity-graph/), D33 |
| C8 | An Offer names at least one buyer | Violation | [01 §4.7](/specs/01-entity-graph/), §5.4 |
| C9 | At most one Offer exists for a given Transaction and `offerId` | Violation | §5.4 |
| C10 | A Gift's `offerId` is that of an offer in the same Transaction | Violation | [01 §4.8](/specs/01-entity-graph/) |
| C11 | A Representation's represented party is a Person or an Organisation, never an Offer | Violation | D33 |
| C12 | At most one Representation exists for a given representative, represented party, role and Transaction. Sellers or buyers who instruct the same representative jointly are still represented by one Representation each | Violation | D33 |
| C13 | A PropertyTitleLink's `basis.type` matches its title's identifier scheme: register data for a registered title, the epitome of title for unregistered land | Violation | [01 §3.2](/specs/01-entity-graph/) |
| C14 | Each title in `titlesToBeSold` has a PropertyTitleLink to the Transaction's Property | Warning | D34: a missing link is reported to the registry, not a defect in the Transaction |
| C15 | An access policy with `confidentiality` `roleRestricted` lists at least one role; with `public`, `pii` is false and no `recipients` are named; with `partyOnly`, lists no roles, and names `recipients` unless the subject is a person or organisation | Violation | [02 §7.3, §7.7](/specs/02-vc-data-model/) |
| C16 | An Offer has a `status` | Violation (proposed) | §6.3. Optional in the schema today |
| C17 | An authorisation to issue names one issuer, one instrument and one trust level, and names a source exactly when the level is `trusted_proxy` | Violation (provisional) | [04 §6.1](/specs/04-openid-federation/), consultation Q-TRUST-MARKS |
| C18 | A credential that answers an instrument is issued by an issuer authorised for that instrument, or, where its issuance profile names a relationship, by the holder of one | Violation (provisional) | [04 §6.1, §6.5](/specs/04-openid-federation/), consultation Q-TRUST-MARKS |

Severity matters. C14 is a warning because the entity graph expects it to fail sometimes, and says what to do when it does.

A shape is a direct transcription of its row. C1, for example:

```turtle
pdtf-s:TransactionShape a sh:NodeShape ;
  sh:targetClass pdtf-t:Transaction ;
  sh:property [
    sh:path pdtf-t:transactionProperty ;
    sh:class pdtf-t:Property ;
    sh:minCount 1 ;
    sh:maxCount 1 ;
    sh:severity sh:Violation ;
    sh:message "C1: a Transaction is a sale of exactly one Property (provisional, consultation Q-MULTI-TITLE)." ;
  ] .
```

The JSON Schemas continue to validate the shape of a single entity document. The shapes add what a JSON Schema cannot reach: rules that span two or more entities.

## 8. Access Policy as an ODRL Profile

:::caution[Follows 02 §7: provisional, consultation Q-ACCESS-CONTROL and Q-FILE-ACCESS]
The classification vocabulary, the role identifiers and the filtering algorithm are stated once, in [02 §7](/specs/02-vc-data-model/). This section gives them a formal expression and adds no rule. How access is enforced is open: consultation [Q-ACCESS-CONTROL](/consultation/#q-access-control) and [Q-FILE-ACCESS](/consultation/#q-file-access).
:::

### 8.1 Approach

A credential carries its access policy as a compact `PdtfAccessPolicy` object: a confidentiality level, a PII flag and, for one level, a list of roles ([02 §7.1](/specs/02-vc-data-model/)). That stays as it is. **Proposed:** the framework publishes an ODRL profile under which every `PdtfAccessPolicy` has exactly one expansion into an ODRL policy. The compact form is what is signed and exchanged. The expansion is its meaning.

This gives three things the compact form lacks: a definition of each confidentiality level that does not depend on a paragraph of prose; a single evaluation rule; and a path to richer policies (§8.4) that does not require a new mechanism.

### 8.2 The Profile

The profile defines one action and two left operands, and is closed: a request that no permission grants is refused, as in step 2 of [02 §7.5](/specs/02-vc-data-model/).

| Profile term | Kind | Meaning |
|---|---|---|
| `odrl:read` | Action (from the ODRL vocabulary) | Receive the credential, or state assembled from it |
| `requesterRole` | Left operand | The set of roles the requester holds on the Transaction the target belongs to, derived by §6.3 from the credentials the requester presents or the system holds, and counted only where [11 §4.3](/specs/11-api-design/) allows |
| `requesterIsSubjectParty` | Left operand | Whether the requester is the person or organisation the target concerns |
| `requesterDid` | Left operand | The DID the requester has proved control of ([02 §7.7](/specs/02-vc-data-model/)) |

Each confidentiality level expands as follows, where *T* is the credential carrying the policy.

| `confidentiality` | Expansion |
|---|---|
| `public` | A permission to read *T*, with no constraint |
| `transactionParticipants` | A permission to read *T*, constrained to requesters whose `requesterRole` is not empty |
| `roleRestricted` | A permission to read *T*, constrained to requesters whose `requesterRole` includes any of `roleRestrictions` |
| `partyOnly` | A permission to read *T*, constrained to requesters whose `requesterDid` `isAnyOf` the policy's `recipients`, or, where it lists none, for whom `requesterIsSubjectParty` is true |

Where a `transactionParticipants` or `roleRestricted` policy lists `recipients`, the permission carries one further constraint: `requesterDid` `isAnyOf` the listed DIDs. Constraints on one permission all apply, so there `recipients` narrows the level. A person's choice to let a representative read what is addressed to them (02 §7.7, D48), and a release (02 §7.10, D49), have no expansion yet.

For example, the policy in [02 §7.1](/specs/02-vc-data-model/), restricted to the two conveyancers, expands to:

```json
{
  "@context": [
    "http://www.w3.org/ns/odrl.jsonld",
    { "pdtf-p": "https://trust.propdata.org.uk/ns/policy/" }
  ],
  "@type": "Set",
  "uid": "urn:pdtf:vc:3f0c…#policy",
  "profile": "https://trust.propdata.org.uk/ns/policy/",
  "permission": [{
    "target": "urn:pdtf:vc:3f0c…",
    "action": "read",
    "constraint": [{
      "leftOperand": "pdtf-p:requesterRole",
      "operator": "isAnyOf",
      "rightOperand": [
        "https://trust.propdata.org.uk/ns/terms/role/sellersConveyancer",
        "https://trust.propdata.org.uk/ns/terms/role/buyersConveyancer"
      ]
    }]
  }]
}
```

The namespace and IRIs are illustrative.

### 8.3 What the Profile Does Not Do

- **It does not enforce anything.** ODRL states what is permitted. Something still has to check a request against it, and which party does that, at which point, is consultation Q-ACCESS-CONTROL.
- **It does not cover source documents.** Access to the evidence behind a credential is consultation Q-FILE-ACCESS.
- **It does not yet cover what happens after access** (§8.4).

### 8.4 Terms Beyond Access

`PdtfAccessPolicy` answers one question: who may read this. A recipient who is permitted to read a credential is told nothing else about what they may do with it. The framework intends to say more. Six dimensions are in scope, and none has a vocabulary yet.

| Dimension | Question it answers | State today | ODRL form |
|---|---|---|---|
| PII handling | How must personal data be handled once received? | A flag, and four rules in prose ([02 §7.6](/specs/02-vc-data-model/)) | Duties on the permission |
| Purpose | What may the data be used for? | Not stated | Constraint on purpose |
| Onward sharing | May the recipient pass it on, and to whom? | Not stated | A permission or prohibition to distribute |
| Retention | How long may it be kept? | Not stated | Duty to delete, with a time constraint |
| Refresh | How current must it be to be used, and when must it be fetched or issued again? | **Proposed** in [14 §16](/specs/14-credential-revocation/): every credential has a capture date, each schema path a currency class, and a relying party publishes how old is too old as an acceptance policy. Refresh is by re-issue with `replaces` | A permission to `use` *T*, constrained by `captureAge` and `milestone` (14 §16.4). The two left operands extend the profile of §8.2 |
| Reliance | Who may rely on it, for what, and with what recourse against the issuer? | **Who** is now stated ([02 §7.8](/specs/02-vc-data-model/), proposed): a credential without `relyingParty` is shared evidence, for each party's own due diligence; reliance is offered by issuing a credential to a named relying party. **For what** is stated where it is limited to one sale (`relianceFor`), and the kind of commitment in `relianceBasis`. **Recourse** is left to the terms at `relianceTerms`. The trust level of the issuer ([04 §8](/specs/04-openid-federation/)) says how much weight a claim carries, not who may rely on it | A permission to `use` *T* for reliance, assigned to `relyingParty`, with the terms as an ODRL policy reference. To be confirmed |

The first four fit ODRL without a new mechanism. Refresh and reliance are less settled: they are as much about the issuer's commitment as the recipient's permission (§12 Q7, Q8). Reliance now has a mechanism in 02 §7.8, which answers who may rely; the content of the issuer's commitment stays in the terms it publishes. Refresh has a proposed mechanism in 14 §16: the relying party's side is an acceptance policy in this profile, and the issuer's side is re-issue and, where offered, notification. Two further matters sit beside these: a permission that lapses, which is the open question of scoped, time-limited consent ([01 §9.2](/specs/01-entity-graph/)), and the licence terms on which register and address data are supplied by the bodies that hold them.

### 8.5 Parties and Flows

:::note[Proposed: a model in which controllership can be stated]
This section gives each flow of data in the framework a place where its controller and lawful basis can be stated. It states neither. Who is controller for a flow is a legal determination, and the framework's model of it is a decision for the framework's governance. Until that is taken, every row below reads "to be stated".
:::

A data subject can only exercise rights against a controller they can identify. That is possible from the framework's own model only if the model names, for each flow of personal data, the parties to it and which of them decides its purpose and means. These are the flows the specification defines.

| Flow | From → to | Personal data typically present | Defined in | Controller | Lawful basis |
|---|---|---|---|---|---|
| Capture | Source → issuer | Owners' and occupiers' names in registers; identity check results | [02 §6](/specs/02-vc-data-model/) | To be stated | To be stated |
| Issue | Issuer → holder or repository | As captured, now signed | [02 §3](/specs/02-vc-data-model/) | To be stated | To be stated |
| Assertion | Person → their account provider, which holds the key | The person's own statements | [02 §3.2.1](/specs/02-vc-data-model/) | To be stated | To be stated |
| Identity binding | Account provider → parties to the Transaction | The fact and method of an identity check | [02 §3.9](/specs/02-vc-data-model/) | To be stated | To be stated |
| Hold | Repository, on behalf of the parties | Every credential it holds | [00 §5](/specs/00-architecture-overview/) | To be stated | To be stated |
| Serve | Repository → relying party, under `termsOfUse` | Whatever the requester may read | [02 §7.5](/specs/02-vc-data-model/) | To be stated | To be stated |
| Compose | Composer, for one requester | As served | [07 §4.5](/specs/07-state-assembly/) | To be stated | To be stated |
| Pass on | Relying party → another party | As served, under each path's policy | [07 §4.5](/specs/07-state-assembly/) | To be stated | To be stated |
| Reliance | Provider of a check → relying party | The check's subject and result, or the provider's conclusion in a report | [02 §7.8](/specs/02-vc-data-model/) | To be stated | To be stated |
| Order | Client → data provider | The property or title, and that it is in a sale where the order names one; the details of a person to be checked | [11 §5](/specs/11-api-design/) | To be stated | To be stated |
| Deposit | Issuer or party → orchestrator or repository | Whatever the credential carries | [11 §6](/specs/11-api-design/) | To be stated | To be stated |
| Notification | Issuer, orchestrator or repository → subscribers | Credential identifiers only; no claims | [14 §16.6](/specs/14-credential-revocation/) | To be stated | To be stated |
| Discovery | Repository → querier | That a holding exists, and `public` credentials | [03 §6.5](/specs/03-did-methods/) | To be stated | To be stated |

When the model is decided, each row names its controller, or its joint controllers, and its lawful basis, and the decision is recorded against the row. A flow the specification adds later gets a row before it is used. Three mechanisms already help a data subject see where their data has gone: `recipients` names who a credential is for ([02 §7.7](/specs/02-vc-data-model/)), a repository records subject queries ([03 §6.5](/specs/03-did-methods/)), and an issuer knows its subscribers ([14 §16.6](/specs/14-credential-revocation/)). None of them is a record of disclosures, which remains open.

## 9. Issuing Authority

Who may assert what is stated in two places today, in two forms.

**Data about assets** is authorised by Trust Mark. A `pdtf-verified-issuer` mark names the instruments its holder may issue, each with a trust level and, for a proxy, the source it stands in for ([04 §6.1, §8](/specs/04-openid-federation/)). This is already machine-readable and signed. The ontology gives its parts names: an `IssuingAuthorisation` relates one issuer, one instrument, one trust level and at most one source (C17).

**Each instrument** says how it is issued: by the source, a professional, a party to the sale, or as a compilation ([19 §5](/specs/19-instruments/)). The ontology publishes that with the instrument, so "who can issue this?" and "what may this issuer issue?" are answered from the same graph.

**A person's own statements** (the `assertion` level) are authorised by that person's relationship to the subject, as [04 §6.5](/specs/04-openid-federation/) states: a seller's SellerCapacity entitles statements about the property and titles being sold.

**Relationships** are authorised by rule, in prose. Each credential type's section states who issues it.

| Credential | Issuer rule is stated in |
|---|---|
| SellerCapacity | [02 §3.4](/specs/02-vc-data-model/) |
| Representation | [02 §3.5](/specs/02-vc-data-model/), [01 §4.9](/specs/01-entity-graph/) |
| Gift | [02 §3.6](/specs/02-vc-data-model/) |
| TransactionRole | [02 §3.7](/specs/02-vc-data-model/) |
| Offer | [02 §3.7a](/specs/02-vc-data-model/) |
| Transaction | [02 §3.8](/specs/02-vc-data-model/) |
| IdentityBinding | [02 §3.9](/specs/02-vc-data-model/) |
| Person | [02 §3.10](/specs/02-vc-data-model/) (proposed): the person for their own details, otherwise the provider of the check |
| PropertyTitleLink | [01 §3.2](/specs/01-entity-graph/): one issuer per fact, decided by registration status |

**Proposed:** each of these rules is published as a statement of the same form as a Trust Mark authorisation, so that a verifier answers "may this issuer assert this?" in one way for every credential type. A rule has four parts: the credential type; the kind of issuer (an account provider, the Transaction's orchestrator, the registry, the party itself; [00 §6.6](/specs/00-architecture-overview/)); on whose behalf it issues, if not its own; and the condition, such as a title's registration status.

Another organisation's schema is authorised in the same way, as an instrument its owner publishes ([19 §7](/specs/19-instruments/)).

## 10. Competency Questions

An ontology is tested by the questions it can answer. The ontology, the constraints and the policies, applied to an entity graph, must answer each question below without recourse to prose. The worked example in [01 §3.2](/specs/01-entity-graph/) (Figure 2) is the first test graph.

| # | Question |
|---|---|
| CQ1 | Is this Transaction before completion, after completion and awaiting registration, fulfilled or abandoned? |
| CQ2 | Who are the sellers of this Transaction, and in what capacity does each sell? |
| CQ3 | Which titles are being sold, and which are related to the property but not sold? |
| CQ4 | Which offers are live on this Transaction, and who are the buyers on each? |
| CQ5 | What roles does this party hold on this Transaction, and which credential embodies each? |
| CQ6 | Who acts for this party, and in what function? |
| CQ7 | Which side of the sale is this party on? |
| CQ8 | May this party read this credential, and by virtue of which credential of their own? |
| CQ9 | If this credential is revoked, which roles end and which permissions are lost? |
| CQ10 | Which instruments may this issuer issue, at what trust level and on whose behalf? |
| CQ11 | Is this party the same party as one in another Transaction? |
| CQ12 | Is this entity graph valid, and if not, which constraints fail and how severely? |
| CQ13 | What does this term mean, at what authority level, and is its definition settled? |
| CQ14 | Does this rule rest on a working assumption, and which consultation question holds it open? |

CQ13 and CQ14 are about the framework, not about a sale. They matter most to a software agent, which will otherwise read a provisional statement as a settled one. Every term carries its status and authority level ([02 §10.5](/specs/02-vc-data-model/)), and every provisional constraint names its question (§7).

## 11. Artefacts and Publication

**In review.** A first version of each exists beside the grounding in the schemas repository. None is published, and every term in them is a candidate.

| Artefact | Format | Contents |
|---|---|---|
| Core terms | SKOS / OWL, in the terms release ([02 §10.4](/specs/02-vc-data-model/)) | A class per entity and kind, with definition, identity, lifecycle and dependence; a property per relation; the role scheme; the confidentiality levels; the trust levels; the routes by which instruments are issued |
| Shapes | SHACL | A shape or shapes for each constraint in §7, carrying its identifier, severity and source. A second file states what each fact's value may be |
| Role rule | SPARQL | §6.3 as one query, which gives each participant their roles and the relationship behind each |
| Annotations | RDFS | The properties that record identity, lifecycle, status, authority level and the consultation question a statement rests on |
| Policy profile | ODRL profile, JSON-LD | The action, the left operands and the expansion of each confidentiality level |
| Test graphs | JSON-LD entity graphs with expected answers | The worked example, and one failing graph per constraint, each tied to the competency questions it exercises |

They follow the rules that already govern the grounding artefacts ([02 §10.4, §10.7](/specs/02-vc-data-model/)): versioned releases at stable, resolvable identifiers, immutable once published, and generated from the same source as the entity schemas so that the model and the schemas cannot drift ([01 §2.3](/specs/01-entity-graph/)). Every identifier a reader meets in the specification — a term, a role, a constraint, a credential type — should resolve to its definition, in a form a person can read and a form a program can.

**What the tests show.** The worked example keeps every rule. Each broken graph breaks the rule it was written for, under two independent SHACL processors. Every question in §10 is answered by a query. An OWL reasoner finds no contradiction. One thing follows from running them that the prose did not say: a sale converted from the earlier schema raises two warnings, for a role with no instruction behind it (C7) and for the missing link between property and title (C14). The worked example has joint buyers and keeps C9. The role rule reads the entity graph, which does not say who has signed, so the signature condition in R2 and R3 is checked on the credentials before the graph is built.

## 12. Open Questions

Each is raised by writing the model down. None is settled, and none yet has a consultation question of its own.

| # | Question | Proposed here |
|---|---|---|
| Q1 | When does a Transaction end, and can it resume? The schema records nothing after completion. A seller takes a property off the market and relists it. The registry rejects or cancels the application | It ends when the transfer of every title sold is registered, evidenced by HM Land Registry's Title credential, or when it is abandoned before completion. The schema now has a registration milestone and status. A relisting is a new Transaction. No proposal for a failed application (§5.3) |
| Q2 | Is a letting a Transaction? | It is a Letting: a second, subordinate kind of the general Transaction class, named and not otherwise specified (§5.3). The author's direction |
| Q3 | Should the PDTF Offer keep `schema:Offer` as a candidate anchor? | No, and the release in review does not. The Offer has a term of its own, which says it must not be mistaken for `schema:Offer` (§5.4). Open: whether the sale is anchored there or at `schema:SellAction` (§5.3) |
| Q4 | Is an Offer one thing per `offerId`, or one per buyer? | One per `offerId`, shared by joint buyers (§5.4). Each buyer issues and holds their own credential about the shared offer, so none is bound to two people ([02 §3.7a](/specs/02-vc-data-model/)). The author's direction, now in the schema and the owning sub-specs |
| Q5 | What does a `Note of Interest`, or an Offer with no `status`, confer? | Nothing. An Offer must have a status (C16), and `Note of Interest` is Scottish practice, outside this model (§6.3). The author's direction |
| Q6 | Does a conveyancer acting for two sellers hold one Representation or two? | Two, one per client, whether the sellers instruct separately or jointly (D33): either may be revoked on its own, for example if joint sellers separate and one instructs someone else. [01 §3.2](/specs/01-entity-graph/) is reworded to match. No longer open |
| Q7 | What vocabulary states PII handling, purpose, onward sharing and retention on a credential, and who decides it? | In scope; the vocabulary is to be decided (§8.4) |
| Q8 | What are refresh and reliance, precisely, and are they terms on the credential, commitments by the issuer, or both? | Reliance: proposed as both, in [02 §7.8](/specs/02-vc-data-model/). The credential names who may rely; the issuer's published terms state the commitment. Refresh: proposed as both, in [14 §16](/specs/14-credential-revocation/). The relying party's acceptance policy says how old is too old; the issuer re-issues, and may offer notification, under its own terms |
| Q9 | The sellers change because one dies, or one is added. A Transaction can only be said to be "of the same seller side" if seller identity is stable. What is the identity of a seller side when sellers are added or removed? | Open |
| Q10 | Who governs the framework's own terms? Fact terms have a harmonisation route under discussion ([02 §10.5](/specs/02-vc-data-model/)); the core model is the framework's own and has no outside body to go to | Open |

## 13. Follow-up Work

Changes this draft calls for elsewhere. F1 to F3 are made in the schemas change in review. The rest are not, and until each is, the owning sub-spec and the generated schema describe what is implemented.

| # | Change | Where | Depends on |
|---|---|---|---|
| F1 | **Done.** The Offer schema's `buyer` becomes `buyers`, a list of one or more, with one Offer entity per `offerId` (§5.4). This breaks a v4 Offer written before it | Schemas repository: the v4 generator, `decompose` and `recompose`. The v3 schema needs no change | — |
| F2 | **Done.** The "exactly one buyer" statements change to match F1 | [00 §3.6](/specs/00-architecture-overview/), [01 §4.7 and Appendix A](/specs/01-entity-graph/), [02 §3.7a](/specs/02-vc-data-model/) | F1 |
| F3 | **Done.** The Transaction gains a milestone and a status for registration of the transfer (§5.3) | Schemas repository; then [01 §4.3](/specs/01-entity-graph/) | §12 Q1 |
| F4 | The lettings values of the Transaction `status` stay, and are documented as belonging to a Letting (§5.3) | Schemas repository; [01 §4.3](/specs/01-entity-graph/) | — |
| F5 | The Offer's `status` becomes required. `Note of Interest` is marked as outside the model, or removed (§6.3) | Schemas repository; [01 §4.7 and Appendix A](/specs/01-entity-graph/), [02 §3.7a](/specs/02-vc-data-model/) | — |
| F6 | The jurisdiction, England and Wales, is stated once for the whole framework | [00](/specs/00-architecture-overview/) | — |
