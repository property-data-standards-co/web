---
title: Instruments
description: What is inside a property data credential, who decides, and how it is versioned.
---

Property data already arrives in documents people recognise: a title register, an energy performance certificate, a local search, an answered property information form. Each asks a known set of questions, comes from a known kind of source and has an edition.

PDTF2 calls each of these an **instrument**, and it is the unit in which data is described, issued, trusted and versioned. The full statement is in [sub-spec 19](/specs/19-instruments/).

## The credential is the envelope

| Layer | What it tells you | What changes it |
|---|---|---|
| **Credential** | Who signed it, when, about what, who may see it, and whether it still stands | A change to the credential standard |
| **Instrument** | What was asked, in the words used, and which answers are possible | A new edition of the form or source |
| **Terms** | What each answer means as a fact | A change in the shared understanding of a concept |
| **Entity** | What the fact is about: a property, a title, a person or a sale | Almost nothing |

Every credential about a property, a title or a person holds the answers to one instrument. Its `credentialSchema` names that instrument, so a reader always knows which questions were put:

```json
{
  "type": ["VerifiableCredential", "PropertyCredential"],
  "issuer": "did:web:adapters.propdata.org.uk:epc",
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/instruments/energyPerformanceCertificate/response/1.json",
    "type": "JsonSchema"
  },
  "credentialSubject": {
    "id": "urn:pdtf:uprn:100023456789",
    "ratings": {
      "currentEnergyRating": "C",
      "currentEnergyEfficiency": 72
    }
  }
}
```

Credentials that create a relationship are different. A seller's capacity, an offer, a gift or an instruction to a conveyancer **is** the relationship, and answers no questions, so it has a fixed shape of its own. So do the sale's own record, the link between a property and its title, and a [release](/docs/guides/terms-of-use/#share-it-more-widely-later), which opens an existing credential to more readers.

The envelope also carries the terms of use, which say who may read the credential. An instrument can suggest terms, but it doesn't set them. The issuer states them on each credential, and no kind of data has access rules of its own. See [Choose Terms of Use](/docs/guides/terms-of-use/).

## Why not one schema for everything?

Asking every source to restate its data in one shared shape has three costs. The source has to translate its own record before it can sign it. The question that was asked is lost, and with it the evidence of what the person was shown. And there is nothing firm to accredit, because nobody is responsible for a path in a schema.

With instruments, each source is described once, in its own words. A search provider is accredited for a search. The PDTF entity schemas still have a job: they describe the **assembled view** of a property, title or person, which your software builds from all the answers it holds.

## The draft library

These exist as drafts. None has been published at its address, and none should be used in a live credential yet.

| Instrument | Questions | Who answers |
|---|---:|---|
| Title register | 116 | The register, or a proxy for it |
| Energy performance certificate | 63 | The register, or a proxy for it |
| Local land charges search | 43 | The registry, the local authority, or a proxy |
| Enquiries of local authorities (CON29R) | 299 | The local authority, or a search provider |
| Drainage and water enquiry (CON29DW) | 63 | The water company, or a search provider |
| Regulated drainage and water report | 39 | The provider of the report |
| Environmental report | 298 | The provider of the report |
| Flood risk assessment (an illustration) | 4 | The provider of the assessment |
| Council tax band | 8 | The list, or a proxy for it |
| Broadband and mobile coverage | 15 | The regulator's data, or a proxy for it |
| Property information form (TA6, 6th edition) | 239 | The seller |
| Leasehold information form (TA7, 5th edition) | 83 | The seller |
| Fittings and contents form (TA10, 3rd edition) | 321 | The seller |
| Leasehold property enquiries (LPE1, 4th edition) | 183 | The landlord, management company or managing agent |
| Freehold management enquiries (FME1, 2nd edition) | 149 | The management company or managing agent |
| Material information | 204 | Whoever markets the property |
| Identity check | 17 | The provider of the check |
| Source of funds check | 11 | The provider of the check |
| Personal details | 10 | The person, about themselves |

Some of these forms belong to other organisations. Their inclusion describes them, and implies no endorsement of PDTF2 by their owners.

## Anyone can publish one

There is no approved list of publishers. A professional body, a data provider, a software supplier or a scheme in another sector can publish an instrument under its own web domain. It has to be about a property, a title or a person, and every answer has to state what it means or say why it states nothing.

Where no existing term fits, the publisher defines its own and says what it is made of. [Meaning and the knowledge graph](/architecture/meaning/) explains how a reader that has never met the publisher can still understand it. The rules are a proposal, in [19 §7](/specs/19-instruments/#7-publishing-an-instrument).

Being published does not make an instrument trusted. Who may **issue** it is a separate question, answered by a [Trust Mark](/trust-marks/) that names the instrument or, for a person's own statement, by their part in the sale.

## Versioning

:::note[Proposed]
Stated in [19 §8](/specs/19-instruments/#8-versioning).
:::

| What changed | What is published | Credentials already issued |
|---|---|---|
| A question, its wording or its options | A new instrument, which says what it replaces | Stand, as answers to the old one |
| How the same answers are written down | A new numbered response format | Stand |
| What an answer is understood to mean | A new release of the meanings | Stand, and the facts are worked out again |

What was asked never changes under an identifier, because it is evidence. Both editions are accepted during a stated overlap, and retiring an edition never withdraws a credential.
