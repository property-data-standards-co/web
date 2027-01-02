---
title: "20 Meaning and the Knowledge Graph"
description: "PDTF 2.0 specification document."
---


**Version:** 0.1 (Draft)
**Date:** 2 January 2027
**Author:** Ed Molyneux
**Status:** Draft for review. Explanatory: it sets no requirements of its own
**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

---

## Table of Contents

1. [Purpose](#1-purpose)
2. [The Problem](#2-the-problem)
3. [Three Kinds of Agreement](#3-three-kinds-of-agreement)
4. [From an Answer to a Graph](#4-from-an-answer-to-a-graph)
5. [One Ontology Instead of One Schema?](#5-one-ontology-instead-of-one-schema)
6. [What It Makes Possible](#6-what-it-makes-possible)
7. [What Exists and What Does Not](#7-what-exists-and-what-does-not)
8. [The Case Against](#8-the-case-against)

---

## 1. Purpose

A signature shows who said something and that it has not been altered. It does not show what was meant. This specification treats meaning as part of the infrastructure, beside signatures and trust, and its parts are stated in four places: the method for grounding a field ([02 §10](/specs/02-vc-data-model/)), the instruments whose answers are grounded ([19](/specs/19-instruments/)), the framework's own model ([16](/specs/16-framework-ontology/)) and the composition of facts ([07](/specs/07-state-assembly/)). This sub-spec explains how they fit together and why they are there. Where it summarises one of them, that one governs.

---

## 2. The Problem

Two forms ask about flooding. One asks whether the property has ever been flooded. The other asks whether it has been flooded in the last five years. Both take a Yes or a No.

Put both answers in one field called `hasBeenFlooded` and a No to the second becomes a No to the first. A house that flooded eight years ago is now recorded as never having flooded, by software that did nothing wrong, over two honest answers and two valid signatures.

Every sale is full of this. "Freehold", "extended", "parking", "service charge" and "date" each carry a slightly different sense in a form, a register, a portal feed and a lender's system. People resolve the difference by reading the document. Software cannot, and it does not report that it has failed.

---

## 3. Three Kinds of Agreement

A sector can share data at three depths. Each needs the one before it.

| Agreement on | Gives | Leaves open |
|---|---|---|
| **Format**: the same file types and signatures | Every party can open and verify the data | What the fields are |
| **Structure**: the same field names and shapes | Every party can find a value | Whether two parties mean the same by it |
| **Meaning**: the same definitions, or published ways between different ones | Every party can use a value it did not ask for | Whether it is true, which is a matter of trust |

Most data standards stop at the second, and keep the third in a PDF that people read and software does not. Research commissioned by the UK government on data standards for smart data lists a data ontology among the essential elements of a data standard, beside the dictionary and the taxonomy ([The PSC for the Department for Business and Trade, November 2025](https://www.gov.uk/government/publications/research-into-data-standards-for-smart-data), design principle 7). The government's [Smart Data Strategy](https://www.gov.uk/government/publications/smart-data-strategy) (March 2026) asks for schemes to create "AI-ready" data and for interoperability across sectors, naming property among the first three. Neither endorses this specification or describes the method used here.

---

## 4. From an Answer to a Graph

The steps below follow one answer. The terms and the entailment are those of the draft grounding release, and the query has been run over its output.

**1. An instrument records what was asked.** The 6th edition of a property information form asks: "Are you aware of the property or any part of it ever being flooded?" The seller answers No. The signed credential holds `"hasBeenFlooded": "No"`, in that form's environmental section, about one UPRN.

**2. The grounding says what the answer states.** For that question, in that instrument, No states that a term is false:

```json
{
  "subject": "urn:pdtf:uprn:100023456789",
  "term": "https://trust.propdata.org.uk/ns/terms/propertyHasFlooded",
  "value": false
}
```

The term has a definition of its own: the property, or some part of it including its garden or land, has been flooded at some time. Its parts are anchored where a reader may already know them: the property in schema.org, the flood event in INSPIRE's list of natural hazards, the time in W3C OWL-Time.

**3. An entailment says what follows.** If a property has never flooded, it has not flooded in the last five years. That is published once, as a one-way rule, and gives a second fact:

```json
{
  "subject": "urn:pdtf:uprn:100023456789",
  "term": "https://trust.propdata.org.uk/ns/terms/propertyFloodedInLastFiveYears",
  "value": false
}
```

The rule does not run backwards. A No about the last five years leaves the longer question open, and the error in §2 cannot happen.

**4. The facts join a graph.** Each fact is a statement with a subject, a term and a value. The subjects are the entities of [01](/specs/01-entity-graph/), and the relationship credentials connect them: this property to this title, this title to this sale, this sale to this seller, this seller to their conveyancer. Facts from every source gather on the same nodes, each keeping the credential it came from. That is the **knowledge graph** of a sale. No one holds it centrally. Each party builds its own from the credentials it may read.

**5. The graph answers questions nobody designed for.** An estate agent's material information asks about the last five years. The question is already answered, with the seller's signed statement behind it:

```sparql
PREFIX pdtf-t: <https://trust.propdata.org.uk/ns/terms/>
SELECT ?property WHERE { ?property pdtf-t:propertyFloodedInLastFiveYears false }
```

**The framework describes itself the same way.** What a sale is, which relationship makes someone a seller, what must be true of a valid graph, who may read a credential and who may issue one are stated as definitions, constraints and policies in W3C standards ([16](/specs/16-framework-ontology/)). A program can check a graph against the rules, and can ask of any rule whether it is settled.

---

## 5. One Ontology Instead of One Schema?

A fair challenge: most of the terms are PDTF's own, so has one schema for everyone been replaced by one ontology for everyone?

Partly, today. The answer lies in which part has to be shared.

**The whole terms are mostly new. Their parts mostly are not.** The draft release has 898 terms, and a search of published standards found no exact equivalent for any of them: 219 have a broader, close or related match, and the rest have none. That is less surprising than it sounds, because "an unexpired glazing guarantee is held for this property" is not something a general vocabulary has a word for. But each term is made of stated parts, and of the 2,794 parts in the release, 1,914 (68%) are anchored in something published elsewhere: most often in UK legislation, schema.org or a W3C vocabulary. The combinations are new, and the materials are shared.

**A schema is closed, and the vocabulary is open.** In a shared schema, a field that is not there cannot be sent, and adding it needs everyone's agreement. Here, a provider with something new to say publishes its own term, under its own domain, built from parts others recognise ([19 §7.2](/specs/19-instruments/)). Nobody's permission is needed, and a stranger still learns what the fact is about, its kind and its unit. What a reader may do with a term it has not accepted is limited ([19 §7.3](/specs/19-instruments/)).

**What is fixed is small.** Everyone has to share the entities and their identifiers, the relationship credentials, and the way a term is described. Nobody has to share the terms. Those converge by use: when several publishers need one meaning, it is proposed, compared and adopted, and the originals point to it ([02 §10.5](/specs/02-vc-data-model/)).

**What remains true of the challenge.** Whoever publishes the first large vocabulary has an advantage, because others will find it easier to reuse than to replace. Two safeguards are built in: every PDTF term is marked as one organisation's candidate until others have reviewed it, and adopting a better term changes a mapping and no credential. Neither is a substitute for other publishers, and none has yet tried.

---

## 6. What It Makes Possible

| For | It means |
|---|---|
| A seller | A question answered once need not be asked again in other words, where the first answer settles it |
| A conveyancer | Two sources that conflict are shown as conflicting, and two that only look as if they conflict are not |
| A data provider | Its own data, described in its own words, can be used by parties it has never met |
| A lender | A rule can be written against a defined meaning, and applied whichever form or search supplied the fact |
| Another sector | Shared anchors, such as the UPRN, energy units or an organisation's identity, join property data to its own |

**For software agents.** A language model can read a form, and its reading is a guess that changes from one run to the next. Here it has something to check the guess against. From a credential it can fetch what was asked, what the answer means, what follows from it, who was entitled to say it, and how settled each definition is, in formats made for machines ([19 §9](/specs/19-instruments/)). It can answer with a fact and the signed source behind it. And it can tell the difference between "no", "not known" and "nobody asked", because the grounding publishes its silences.

---

## 7. What Exists and What Does Not

The figures are for the draft release in version `3.6.0-dev.67` of the schemas package, on 2 January 2027. The current state of the work is kept in [02 §10.6](/specs/02-vc-data-model/).

| Part | State |
|---|---|
| Instruments | 19 drafts, holding 2,165 questions. 1,702 state at least one term, and the other 463 publish the reason they do not |
| Terms | 898, all candidates at organisation level. No mapping or anchor has had outside review |
| Framework model | A draft ontology, constraints and access policy, checked against a worked sale ([16 §11](/specs/16-framework-ontology/)) |
| Publication | None. No term, instrument or context resolves at its address yet |
| Other publishers | None. No other organisation has published an instrument or a term under the rules of [19 §7](/specs/19-instruments/) |

The claim that a stranger can understand a novel instrument is therefore a design with tests behind its parts. It has not been shown between independent parties. The test that would show it is simple to state: a provider publishes an instrument with terms of its own, and a second organisation's software, given only the credential, places the facts correctly and declines to automate the ones it has not accepted.

---

## 8. The Case Against

**It is a great deal of work.** Every question needs a definition, a mapping and a check, for every edition. The cost falls on publishers, and the benefit on readers. Tooling lowers it, and does not remove it.

**Ontologies have been promised before.** Many were built and few used, often because they aimed to describe everything before anyone needed it. The safeguard here is that no term exists without a question on a real form, or a field in a real source, that states it.

**Software agents may make it unnecessary.** Models already read forms well. But a model's reading carries no signature, is not the same twice, and cannot be checked by the party bearing the loss. Published meaning gives the reading something to be measured against.

**A wrong mapping is worse than none.** It turns an honest answer into a false fact, at scale and quietly. That is why mappings are published, dated and corrected by release ([19 §8.3](/specs/19-instruments/)), why facts record the release they came from, and why outside review matters more than the number of terms.

**What would show it is not worth it.** If a second organisation, working from the published definitions, grounds the same form and reaches different facts for a material share of its questions, then the method does not fix meaning well enough to rely on.
