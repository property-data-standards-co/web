---
title: "19 Instruments"
description: "PDTF 2.0 specification document."
---


**Version:** 0.2 (Draft)
**Date:** 2 January 2027
**Author:** Ed Molyneux
**Status:** Draft for review
**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

**Changes in v0.2:** §2.2 lists the Release credential ([02 §7.10](/specs/02-vc-data-model/)).

---

## Table of Contents

1. [Purpose](#1-purpose)
2. [The Envelope and What Is Inside It](#2-the-envelope-and-what-is-inside-it)
3. [What an Instrument Publishes](#3-what-an-instrument-publishes)
4. [When Something Is an Instrument](#4-when-something-is-an-instrument)
5. [The Issuance Profile](#5-the-issuance-profile)
6. [The Meaning of an Answer](#6-the-meaning-of-an-answer)
7. [Publishing an Instrument](#7-publishing-an-instrument)
8. [Versioning](#8-versioning)
9. [Reading an Instrument for the First Time](#9-reading-an-instrument-for-the-first-time)
10. [Decisions](#10-decisions)
11. [Open Questions](#11-open-questions)
- [Appendix A: Who Issues What](#appendix-a-who-issues-what)

---

## 1. Purpose

Property data arrives in documents that already exist: a title register, an energy performance certificate, a local search, an answered form. Each was designed by someone, asks a known set of questions and has an edition. This sub-spec calls each of them an **instrument** and makes it the unit in which data is described, issued, trusted and versioned.

It states what an instrument is, what its publisher has to publish, who can publish one, and what happens when one changes. Three things are stated elsewhere and not repeated: how a credential carries the answers ([02 §4.4](/specs/02-vc-data-model/)), how an issuer is authorised ([04 §6](/specs/04-openid-federation/)), and how the answers become facts in a transaction ([07 §3.5, §3.6](/specs/07-state-assembly/)). Why meaning is handled this way is explained in [20](/specs/20-meaning/).

---

## 2. The Envelope and What Is Inside It

:::caution[Working assumption: provisional, consultation Q-GROUNDING]
This is the single statement of what a data credential carries.
:::

A credential is the signed envelope. An instrument defines what is inside it.

| Layer | Says | Changes when |
|---|---|---|
| **Credential** ([02](/specs/02-vc-data-model/)) | Who signed it, when, about which entity, on what evidence, who may see it, and whether it still stands | The W3C data model or its PDTF profile changes |
| **Instrument** (this sub-spec) | What was asked, in the words used, and which answers are possible | The form or source behind it changes |
| **Terms** ([02 §10](/specs/02-vc-data-model/)) | What an answer means as a fact | The shared understanding of a concept changes |
| **Entity** ([01](/specs/01-entity-graph/)) | What the fact is about: a property, a title, a person, a sale | Almost never |

The layers are separate so that each can change without the others. A new edition of a form needs no change to the credential format, and a better definition of a term needs no credential to be issued again.

### 2.1 The Rule

> **Decision D39:** Every credential that carries data about a property, a title or a person answers an instrument.

1. A `PropertyCredential`, `TitleCredential` or `PersonCredential` MUST be a response to an instrument ([02 §4.4](/specs/02-vc-data-model/)), and its `credentialSchema` MUST name a response format of that instrument (§8.2).
2. A source that no published instrument describes publishes one of its own, or whoever issues on its behalf does (§7). There is no other way to issue its data.
3. The credential type follows the entity, and never the instrument ([02 §3.2](/specs/02-vc-data-model/), D4).

### 2.2 What the Rule Does Not Cover

Some credentials do not report what a source or a person said in answer to questions. They create or record something within the sale, and answer no instrument:

| Credential | Why it answers no instrument |
|---|---|
| SellerCapacity, Offer, Gift, Representation, TransactionRole | Each **is** the relationship, and gives a role. Its fields are fixed by the framework, because access depends on them |
| PropertyTitleLink | It is the standing link between a property and a title |
| Transaction | It is the orchestrator's own record of the sale it hosts |
| IdentityBinding | It ties a person's DID to an identity credential in another format |
| Release | It says who else may read one other credential, and carries none of its data ([02 §7.10](/specs/02-vc-data-model/)) |

These take the shape of their entity schema in [01](/specs/01-entity-graph/), except a Release, which is not an entity.

### 2.3 What the Entity Schemas Are For

The v4 schemas for Property, Title and Person describe the **assembled view**: everything known about one entity, drawn from every response about it. No issuer signs that view. A relying party composes it from the facts ([07](/specs/07-state-assembly/)), and it gives applications one predictable place to look.

An earlier design let an issuer sign part of an entity schema directly. It asked each source to restate its data in a shared shape, lost the question that had been asked, and gave accreditation nothing firmer to name than a path in a schema.

---

## 3. What an Instrument Publishes

An instrument is published as a set of files. Each has a stable address, and a reader who holds only a credential can reach all of them from it.

| Part | What it holds | May it change? |
|---|---|---|
| **Definition** | The instrument's identifier, title, publisher and edition; its questions, answer options and which answers open which questions; links to every part below | The questions, options and routing never change. The links do |
| **Response format** | A JSON Schema for `credentialSubject`, with each question's wording as its title | Never. A new one is published beside it (§8.2) |
| **Context** | A JSON-LD context mapping each answer name to its identifier | Never. Numbered with the response format |
| **Answer names** | For each name: an identifier, a label, a plain-English definition, and what each answer states | By numbered release (§8.3) |
| **Grounding** | The term each answer states, with its value and the entity it is about, or the reason it states none (§6) | By numbered release (§8.3) |
| **Issuance profile** | Who can issue it, by which route, on what evidence, and the terms of use it suggests (§5) | By numbered release, from a stated date |

For an instrument in the PDTF library the addresses are:

| Part | Address |
|---|---|
| Identifier and definition | `https://trust.propdata.org.uk/schemas/instruments/{instrument}.json` |
| Response format | `https://trust.propdata.org.uk/schemas/instruments/{instrument}/response/{n}.json` |
| Context | `https://trust.propdata.org.uk/ns/instruments/{instrument}/v{n}` |
| Answer name | `https://trust.propdata.org.uk/ns/instruments/{instrument}/{section}/{name}` |

Another publisher's instrument has the same parts at addresses of its own (§7). The definition at the instrument's identifier MUST link to every other part, so that a reader never has to construct an address.

:::note[Status]
None of these addresses resolves yet. The instruments of Appendix A exist as drafts in the schemas package ([02 §10.6](/specs/02-vc-data-model/)).
:::

---

## 4. When Something Is an Instrument

The library grows with the kinds of issuer it has to serve. Four tests decide whether something is one instrument:

1. **One kind of issuer can answer all of it.** Where a form mixes the seller's knowledge with a landlord's records, it is two instruments, or it is compiled (§5). Where a form is made for one kind of issuer and one firm lacks authority for part of it, as with a leasehold pack shared between a landlord and a managing agent, it stays one instrument and each issues the sections it can answer ([02 §4.4](/specs/02-vc-data-model/)). This is the test that matters most: an instrument that fails it cannot be the unit of trust, because nobody can be accredited for the whole.
2. **It is already produced, or asked for, as one thing.** A certificate, a register extract, a search result or a form has an edition, an owner and a date. Those give the instrument its identifier and its capture date.
3. **Someone relies on it as a whole.** What is relied on is that these questions were asked, of this source, on this date, including those answered "nothing found". A bare fact holds the finding and loses the question.
4. **Its content does not depend on who delivers it.** Two proxies for one register issue the same instrument. A provider's own report is its own instrument, unless providers have agreed a common one.

Splitting a source's data into several instruments, or joining two sources' data in one, changes who can be accredited for what. It is a question about authority first and about schema design second.

---

## 5. The Issuance Profile

An instrument says how it is issued as well as what it asks, so that an accreditor knows what to test, a verifier what to expect, and an implementer what to build:

| Part | States |
|---|---|
| Route | Which kind of issuer answers it (below) |
| Source | Whose record or knowledge the answers are |
| Relationship | For the party and compiled routes, which relationship credential entitles someone to issue it |
| Evidence | Which kinds of evidence ([02 §6](/specs/02-vc-data-model/)) a response must carry |
| Suggested terms of use | The confidentiality an issuer would normally state, whether the answers hold personal data, and why ([02 §7](/specs/02-vc-data-model/)) |

**An instrument does not decide who may read a response.** The terms of use on each credential do, and nothing else does: no instrument, subject or kind of data has access rules of its own. An issuer starts from the suggestion. It may always state tighter terms, and SHOULD state looser ones only after checking that the reason given does not apply to that response, and recording why. The suggestion is there so that an issuer does not publish by accident something its source's licence, or the personal data in it, does not allow. The issuer MUST state the terms on every credential and is responsible for them, and a system enforcing access MUST read them from the credential and never from the instrument.

| Route | Who issues | Authority | Examples |
|---|---|---|---|
| Source | The body that keeps the record, or a proxy that fetches it | Trust Mark ([04 §6.1](/specs/04-openid-federation/)) | Title register, energy performance certificate |
| Professional | Whoever did the work or keeps the account, about that work or account | Trust Mark ([04 §6.1](/specs/04-openid-federation/)), at `root_issuer` for what is their own, or a proxy for them | A survey, a commissioned report, a managing agent's leasehold pack |
| Party | A person in the sale, from their own knowledge | Their relationship ([04 §6.5](/specs/04-openid-federation/)) | The property information forms |
| Compiled | Someone with a duty to gather answers that several sources hold | The relationship they hold | A material information summary |

What each route means for authority is stated in [04 §6.2](/specs/04-openid-federation/).

---

## 6. The Meaning of an Answer

Every answer name in an instrument MUST have both of these before the instrument is used in a credential:

1. **A mapping, which is the definitive meaning.** The grounding ([02 §10.3](/specs/02-vc-data-model/)), which says which terms the answer states as facts, with what value and about which entity. Two answers mean the same where they state the same term, and differ where they do not, whatever their questions say.
2. **A definition of the question, for people.** An entry with the name's own identifier, a short label, and a definition in plain English: what was asked, what each answer option means where that is not obvious, and what the answer does not say. It gives the instrument and the form's reference for the question. It MAY quote the form's own wording, and it explains the answer rather than only repeating the question.

The two do different jobs. The question and its definition record what was asked, which matters as evidence of what the person was shown, and the question never changes for a given instrument. The term says what the answer asserts, and only the term is used to compare answers, compose state or apply a rule. Where a mapping is found to say more or less than the question asked, the mapping is corrected and the answer stands (§8.3).

**No silent gaps.** Every question in an instrument MUST either state at least one term or publish the reason it states none, which is one of:

| Reason | Meaning |
|---|---|
| Explains | It gives the detail of another answer, which the entry names |
| Source text | It is the source's own wording, carried whole beside the structured data |
| About the record | It describes the form or record, not the property, title, person or sale |
| Open | It invites anything the person wishes to add |

The same holds for each answer option. An option that asserts nothing, such as "Not known", MUST be published as asserting nothing, so that a reader can tell a deliberate silence from an omission. An instrument with an unexplained gap MUST NOT be published.

**Each name belongs to its instrument.** Two forms can use one name for different questions, so an answer name's identifier includes its instrument and section. Where two instruments ask the same thing, their names are linked by grounding to the same term, not by sharing an identifier. An answer name identifies a question, not a fact, so it is never used as a term ([02 §10.3](/specs/02-vc-data-model/) rule 2).

---

## 7. Publishing an Instrument

:::caution[Proposed]
This section is a proposal in this draft. It restates the schema neutrality of [01 §2.4](/specs/01-entity-graph/) in terms of instruments, and adds how a publisher brings meanings that no shared vocabulary holds.
:::

### 7.1 Anyone Can Publish One

A credential names its instrument, and the instrument explains itself. Nothing in that needs a central schema to know the instrument in advance, so there is no approved list of publishers. A register, a professional body, a data provider, a software supplier or another sector's scheme can publish an instrument under its own domain. An existing data schema becomes an instrument when its owner publishes the parts in §3 for it.

An instrument published outside the PDTF library is valid in a credential when:

1. **It is about a PDTF entity.** Its main entity is a Property, a Title or a Person, named by a PDTF identifier ([01 §5](/specs/01-entity-graph/)). Relationships are asserted only by the relationship credentials (§2.2).
2. **Its parts are published** as §3 requires, under a domain the publisher controls, at addresses that meet [02 §10.7](/specs/02-vc-data-model/).
3. **Every answer is grounded** or says why it is not (§6).
4. **Every term it uses is published**, in a shared vocabulary or in the publisher's own (§7.2).

The requirement is that a party seeing the instrument for the first time can find out what it means. It is not that the party already agrees.

### 7.2 Meanings No Vocabulary Holds Yet

A provider with a novel use case will need terms that exist nowhere. It MUST NOT stretch an existing term to fit, and it need not wait for one to be agreed. It publishes its own, in a namespace under its own domain.

This works because a new term is rarely made of new parts. A term is a small structure: what it is about, the thing or event, the kind, the relation, the place, the time, the quantity and its unit ([02 §10.3](/specs/02-vc-data-model/)). The combination is what is new. Each part can usually be anchored in a vocabulary the reader already has, even where the whole cannot.

Every term a publisher mints MUST state:

| Statement | Purpose |
|---|---|
| A permanent identifier under the publisher's domain, a label and a plain-English definition | So that it can be cited, and read by a person |
| The entity it is about: one of the PDTF entities, or an identified part of one | So that the fact can be placed in the graph |
| The kind of value: a datatype or a code list, and a unit where it is a quantity | So that the value can be stored, shown and checked |
| Its decomposition, with each part anchored where an anchor exists | So that it can be found and partly understood |
| Its nearest shared term, as broader, narrower or related, or a statement that none was found and where the publisher looked | So that the gap is visible |
| Its world assumption, and its authority level, which starts at **organisation** ([02 §10.5](/specs/02-vc-data-model/)) | So that no one mistakes it for settled |

The first three are the minimum for a fact to be placed at all. The fourth and fifth are what make it more than a labelled value.

**A mapping is a claim, and a false one does harm.** Mapping a term to a broader one says only that they are related, and never lets a reader write the value under the broader term. A publisher that wants a reader to conclude a shared fact from its own term MUST say so as a separate one-way statement, an **entailment**: where my term has this value, that shared term has that value. "No near match" is an acceptable answer. A mapping that overstates the match is not.

**Example.** A provider forecasts how often a home will overheat. No shared term says this.

```turtle
<https://data.example.com/terms/predictedOverheatingDays>
  a owl:DatatypeProperty, skos:Concept ;
  skos:prefLabel "predicted overheating days"@en ;
  skos:definition "The number of days a year on which the main living room is predicted to exceed 28 °C, averaged over 2031 to 2050."@en ;
  rdfs:domain <https://trust.propdata.org.uk/ns/terms/Property> ;
  rdfs:range xsd:decimal ;
  pdtf-m:unit <http://qudt.org/vocab/unit/DAY> ;
  pdtf-m:authorityLevel "organisation" ;
  pdtf-m:worldAssumption "open" ;
  pdtf-m:decomposition
    [ pdtf-m:part "subject" ; rdfs:label "the property"@en ;
      pdtf-m:anchor <https://schema.org/Accommodation> ] ,
    [ pdtf-m:part "thing" ; rdfs:label "a day above a stated indoor temperature"@en ] ,
    [ pdtf-m:part "part" ; rdfs:label "the main living room"@en ;
      pdtf-m:anchor <https://w3id.org/bot#Space> ] ,
    [ pdtf-m:part "time" ; rdfs:label "2031 to 2050"@en ;
      pdtf-m:anchor <http://www.w3.org/2006/time#Interval> ] .
```

The second part has no anchor and says so by carrying none. A reader who has never met this provider still learns that the value is a number of days, about this property, for a room, over a period in the future, and can read exactly what was forecast.

### 7.3 What a Reader Can Do with an Unfamiliar Term

Understanding comes in degrees, and the reader's licence to act follows the degree.

| The reader finds | It knows | It may |
|---|---|---|
| A term it has accepted | The fact | Compose it, compare it and automate on it |
| An unfamiliar term with an entailment to one it has accepted, from a publisher whose entailments it accepts | The accepted fact, without the detail | Use the accepted fact, and keep the original beside it |
| An unfamiliar term with anchored parts | What it is about, its kind, its unit and its period | Store, show, search and file it, and put it in front of a person |
| An unfamiliar term with no anchored part beyond its entity | That something is said about this entity, and the words of the definition | Store it and show it with its definition |
| A name with no published grounding | Nothing | Ignore it, or reject the credential. It MUST NOT infer a meaning |

1. A reader MUST NOT make an automated decision on a term it has not accepted. Accepting a term is the reader's own act, and it SHOULD record which terms it has accepted and at which release.
2. A reader MUST keep an unfamiliar fact with its term, and MUST NOT write it to a shared term or an entity path on its own judgement ([07 §3.5](/specs/07-state-assembly/)).
3. Software that reads a definition and suggests what it matches, a language model included, produces a **suggestion**. It is recorded as one, attributed to whatever made it, until someone accepts it.

### 7.4 Meaning Is Not Trust

Grounding lets a stranger understand a statement. It does not show that the statement is true, or that its author had any business making it. An instrument being published authorises nobody to issue it.

- For the source and professional routes, a Trust Mark names the instrument ([04 §6.1](/specs/04-openid-federation/)). Accreditation covers the instrument's grounding as well as its issuer: a mapping that overstates its match would turn honest answers into false facts.
- For the party and compiled routes, the issuer's relationship is the authority ([04 §6.5](/specs/04-openid-federation/)), and no accreditation stands behind the instrument. A reader therefore SHOULD accept a publisher's own terms and entailments one publisher at a time.

### 7.5 From One Publisher's Term to a Shared One

Publishers' terms are where a shared vocabulary comes from. When several publishers need the same meaning, it goes through the lifecycle of [02 §10.5](/specs/02-vc-data-model/): proposed, compared with what others use, and then adopted, replaced by an existing term, or kept with a stated scope. The original identifier keeps resolving and says what succeeded it. No credential is issued again.

What the framework fixes is therefore small: the entities and their identifiers, the relationship credentials, the parts of a term, and what a publisher has to state. The vocabulary is open, and the PDTF terms are the first publisher's contribution to it rather than its boundary.

**Costs, stated first.** Two providers can mint rival terms for one meaning, and someone has to notice and map them. A publisher that lets its domain lapse takes its definitions with it, unless copies are kept (§11 Q3). And a reader receives facts it can show but not use until a person has looked at the term.

---

## 8. Versioning

:::caution[Proposed]
This section is a proposal in this draft. It answers how instruments, their formats and their meanings change, and what each change does to credentials already issued.
:::

> **Decision D40:** An instrument identifier names one edition. Response formats are numbered within it and never change once published. Meanings are corrected by release, and whoever relies on a fact records the release used.

| What changed | What is published | Trust Marks | Credentials already issued |
|---|---|---|---|
| A question, its wording, its options or its routing | A new instrument (§8.1) | Need an entry for it | Stand, as answers to the old one |
| How the same answers are written down | A new response format (§8.2) | No change | Stand |
| What an answer is understood to mean | A new grounding release (§8.3) | No change | Stand. The facts are derived again |
| Who can issue it, or on what evidence | A new issuance profile, from a stated date | Assessed against it from that date ([04 §10.5](/specs/04-openid-federation/)) | Judged by the profile in force when issued |
| A definition is made clearer, with no change of meaning | A new release of the answer names | No change | Stand |

### 8.1 A New Edition Is a New Instrument

What was asked is evidence, so it never changes under an identifier. Any change to a question, its options or its routing, including an added or removed question and a corrected word, MUST be published as a new instrument with a new identifier.

1. An identifier is opaque. A reader MUST NOT work out an edition, or which of two is later, from its text. The definition states the `edition` and the date it was published.
2. This holds for sources as it does for forms. Where a register or an API adds a field that the instrument does not carry, the instrument is still correct and the new field is not issued until a new edition carries it.
3. A new edition states what it replaces (`replaces`), and the definition of the old one is updated to name its successor (`replacedBy`), the date it may first be used, and the date after which the old one MUST NOT be used for new responses.
4. Between those dates both are accepted, and an issuer's Trust Mark carries an entry for each ([04 §6.1](/specs/04-openid-federation/)). The overlap SHOULD be long enough for issuers to be accredited for the new edition and for sales in progress to finish on the old one.
5. After it, a response to the old edition is accepted if its `validFrom` is before the closing date. Retiring an edition never withdraws a credential.
6. Answers to two editions are compared through the terms they state, never by matching names. Where an edition changes what a question means, its answer states a different term, and the difference shows.

### 8.2 Response Formats

A response format says how answers are written: the names, the nesting, the datatypes. A change there that leaves every question and option as it was is a new number under the same instrument.

1. A published response format MUST NOT change. Credentials name it, and pin it by digest ([02 §2.2](/specs/02-vc-data-model/)).
2. Every published number stays available for as long as a credential that names it may be relied on.
3. An issuer SHOULD use the latest. A verifier MUST accept any number the definition lists, because the instrument it is authorised for is the same.
4. Each number has its own context, with the same number.

### 8.3 Meanings Are Corrected, Not Rewritten

A grounding can be wrong: it may say more than the question asked, or miss something the answer does say. Correcting it changes what readers conclude and not what anyone signed.

1. Grounding and terms are published in numbered, immutable releases. A release that changes a mapping MUST list each change, with the old meaning, the new one and the reason.
2. A composer records the release it used for each derived fact ([07 §3.6](/specs/07-state-assembly/) rule 7), and derives the facts again when it moves to a new one.
3. Whoever makes a decision on a derived fact SHOULD keep the release with the decision. The decision can then be explained as it was made, and the decisions a correction affects can be found.
4. A term's own meaning never changes. A different meaning is a different term, and the old one says what replaced it ([02 §10.5](/specs/02-vc-data-model/)).

### 8.4 Drafts

An instrument is a draft until its publisher fixes it, and its definition says which. A draft can change without notice, so it MUST NOT be used in a credential that anyone outside a test may rely on. A publisher SHOULD fix an instrument only after real answers have been put through it: completed forms, or output from the source itself. An edition that turns out to be wrong in its first week is still an edition for as long as its credentials last.

### 8.5 Entity Schemas

The relationship credentials and the Transaction credential name an entity schema (§2.2), so the same rule applies to those schemas: each needs a numbered address whose content never changes. The addresses used in the examples of this specification carry only the major version, and are to be replaced when the schemas are published (§11 Q4). The schemas for Property, Title and Person are named by no credential, so they can grow with the package that carries them.

---

## 9. Reading an Instrument for the First Time

A person's software, or an agent acting for them, that meets a credential it has never seen can proceed as follows, with nothing agreed beforehand.

1. **Verify the envelope.** Check the signature, the issuer, the status and the access policy ([02 §9.3](/specs/02-vc-data-model/), [14 §9](/specs/14-credential-revocation/)).
2. **Find the instrument.** Fetch the schema that `credentialSchema` names, check its digest, and follow its link to the instrument's definition.
3. **Check the authority.** Find the instrument in the issuer's Trust Mark, or the relationship that entitles a person to answer it ([04 §6](/specs/04-openid-federation/)).
4. **Read what was asked.** The response format gives each answer its question. The answer names give each a definition.
5. **Derive the facts.** Apply the grounding to get, for each answer, a term, a value and an entity, or the published reason there is none.
6. **Place them.** Compose the facts whose terms it accepts. Keep the others with their definitions, and act on them only as §7.3 allows.

The same steps serve an instrument from the PDTF library and one published yesterday by a provider nobody has heard of. The difference appears at steps 3 and 6, where it should.

---

## 10. Decisions

| Decision | Summary | Status |
|----------|---------|--------|
| **D39** | Every credential that carries data about a property, a title or a person answers an instrument. The entity schemas describe the assembled view (§2) | Working assumption (consultation Q-GROUNDING) |
| **D40** | An instrument identifier names one edition; response formats are numbered and immutable; meanings are corrected by release (§8) | Proposed |

**Costs of D39, stated first.** Every source needs an instrument before its data can be issued at all, with a definition and a mapping for each answer. A reader needs the instrument as well as the credential, where a credential in a shared shape could be read directly. A new edition needs every issuer's Trust Mark renewed. Against that, each source is described once in its own words, the question asked survives, and accreditation names something the issuer recognises.

**What would change it.** If sources cannot be brought to publish instruments, or nobody can be found to publish them on their behalf, at the rate the sector needs, a shared shape that issuers fill in directly would serve the first increment better.

---

## 11. Open Questions

| # | Question | Status |
|---|----------|--------|
| Q1 | Who decides that something is an instrument (§4), and who publishes its next edition when its owner takes no part? | Open: a question for governance |
| Q2 | How long is the overlap between editions (§8.1), and who sets it: the publisher, or the body that accredits issuers for it? | Open: a question for governance |
| Q3 | What keeps an instrument and its terms readable if the publisher's domain lapses? A library that keeps copies of every published release is one answer | Open |
| Q4 | What is the numbered address of each entity schema (§8.5)? | Open: to be settled before the schemas are published |
| Q5 | Should a Trust Mark be able to name sections of an instrument, for a report whose sections come from different sources? | Open |
| Q6 | What is the least a small provider has to publish? §3 asks for six parts, and tooling could generate most of them from one file | Open: the PDTF library is generated this way, and nothing yet helps an outside publisher do the same |

---

## Appendix A: Who Issues What

Illustrative. Instruments marked † exist as drafts in the schemas package; none has been published at its address.

| Issued | Instrument | Route | Typical issuer | Authority |
|---|---|---|---|---|
| Title register | † | Source | HMLR, or a proxy for it | Trust Mark |
| Energy performance certificate | † | Source | The EPC register, or a proxy for it | Trust Mark |
| Local land charges, local authority search | † | Source | The registry or the authority, or a search provider for them | Trust Mark |
| Drainage and water search | † | Source | The water company, or a search provider for it | Trust Mark |
| Council tax band, broadband and mobile coverage | † | Source | The body that keeps the list or the data, or a proxy for it | Trust Mark |
| Environmental report | † | Source | The report's provider, or a proxy that reads a completed report | Trust Mark |
| Building safety register entry | To be written | Source | The regulator, or a proxy for it | Trust Mark |
| Identity check, source of funds check | † | Source | The provider of the check | Trust Mark |
| Leasehold pack, freehold management enquiries | † | Professional | The landlord, management company or managing agent, each for the sections it can answer, or a proxy that reads a completed pack ([04 §13 Q8](/specs/04-openid-federation/)) | Trust Mark |
| Property information, leasehold information, fittings and contents forms | † | Party | The seller | SellerCapacity |
| Personal details | † | Party | The person, about themselves | The person is the subject, and holds a SellerCapacity, Offer or Gift in the sale ([02 §3.10](/specs/02-vc-data-model/)) |
| Material information | † | Compiled | Whoever markets the property | SellerCapacity or Representation |
| SellerCapacity, Representation and the other relationships | None (§2.2) | — | As [16 §9](/specs/16-framework-ontology/) | The rule for each type |
