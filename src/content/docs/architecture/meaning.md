---
title: Meaning and the Knowledge Graph
description: How PDTF2 publishes what each answer means, so that software can use facts from forms and sources it has never seen.
---

A signature shows who said something, and that nobody has altered it. It does not show what they meant. PDTF2 treats meaning as part of the infrastructure, beside signatures and trust. The full account is in [sub-spec 20](/specs/20-meaning/).

## The problem

Two forms ask about flooding. One asks whether the property has **ever** flooded. The other asks whether it has flooded in the **last five years**. Both take a Yes or a No.

Put both answers in one field and a No to the second becomes a No to the first. A house that flooded eight years ago is now recorded as never having flooded. Both answers were honest, both signatures are valid, and the record is wrong.

People avoid this by reading the document. Software cannot, and it does not report that it has failed.

## From an answer to a graph

1. **The instrument records what was asked.** The seller answers No to "Are you aware of the property or any part of it ever being flooded?"
2. **The grounding says what the answer states.** For that question, No means the published term `propertyHasFlooded` is false for this property. The term has its own definition, and is built from parts defined elsewhere, such as a flood in the European INSPIRE standard for environmental data.
3. **An entailment says what follows.** If a property has never flooded, it has not flooded in the last five years. That rule is published once and runs one way only, so a No about five years never becomes a No about ever.
4. **The facts join a graph.** Facts from every source gather on the property, title, person or sale they describe, each keeping the signed credential it came from. This is the **knowledge graph** of a sale. Nobody holds it centrally: each party builds its own from the credentials it may read.
5. **The graph answers new questions.** An agent's material information asks about the last five years. The seller's first answer already settles it, with the signature behind it.

## Is this one ontology in place of one schema?

Partly, today. Most of the 898 terms in the draft are PDTF's own, and a search of published standards found no exact equivalent for any of them.

Their parts are another matter. Of the 2,794 parts those terms are made of, 1,914 (68%) are anchored in something published elsewhere, most often UK legislation, schema.org or a W3C standard. The combinations are new, and the materials are shared.

That is also what lets others extend it. A provider with something new to say publishes a term under its own domain, made from parts others recognise. A reader that has never met that provider can still see what the fact is about, what kind of value it is and in what unit. Nobody's permission is needed.

What everyone has to share is small: the entities and their identifiers, the relationship credentials, and the way a term is described. The vocabulary is open.

## What a reader may do with an unfamiliar term

| The reader finds | It may |
|---|---|
| A term it has accepted | Use it, compare it and automate on it |
| An unfamiliar term that its publisher says leads to an accepted one | Use the accepted fact, if it accepts that publisher's rules, and keep the original beside it |
| An unfamiliar term with recognisable parts | Store it, show it, search it, and put it in front of a person |
| A name with no published meaning | Ignore it, or reject the credential. It never guesses |

Understanding a statement does not make it true. Whether the issuer was entitled to make it is a [separate check](/architecture/trust/).

## Why it matters for AI

A language model can read a form, and its reading is a guess that may differ from one run to the next. Published meaning gives it something to check the guess against. From one credential, an agent can find what was asked, what the answer means, what follows from it, who was entitled to say it, and how settled each definition is.

It can also tell "no" from "not known" and from "nobody asked", because each instrument publishes what its silences mean.

## The framework describes itself the same way

What a sale is, which relationship makes someone a seller, who may read a credential and who may issue one are also published as definitions and rules in W3C standards. Software can check a graph against them, and can see which rules are settled and which are still open. See [sub-spec 16](/specs/16-framework-ontology/).

## What exists, and what does not

The figures on this page are for the draft of 2 January 2027.

- **Drafted:** 19 instruments with 2,165 questions. 1,702 of them state at least one term, and the other 463 publish the reason they do not.
- **Not reviewed:** every term is one organisation's candidate. Nobody outside the project has checked the definitions or the mappings.
- **Not published:** no term, instrument or context can be fetched from its address yet.
- **Not shown:** no other organisation has yet published an instrument or a term this way, so the claim that a stranger can understand a new one is a design, and has not been demonstrated.

It is also a great deal of work, and a wrong mapping is worse than none, because it turns an honest answer into a false fact. [Sub-spec 20 §8](/specs/20-meaning/#8-the-case-against) sets out the case against. How meanings should be agreed, and who should publish them, is [open for consultation](/consultation/#q-grounding).
