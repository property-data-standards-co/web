---
title: "Credential Types"
description: "Complete list of PDTF credential types and their subjects"
---

## Overview

PDTF2 uses the W3C Verifiable Credentials v2.0 data model. Every credential MUST include:

- `@context` (the W3C VCDM 2.0 context, then the PDTF context, then the instrument's where the credential answers one)
- `id` (`urn:pdtf:vc:{uuid}`; it may not be omitted)
- `type`
- `issuer`
- `validFrom`
- `credentialSubject`
- `credentialSchema` (the JSON Schema the subject conforms to; for Property, Title and Person credentials, an [instrument's](/architecture/instruments/) response format)
- `credentialStatus` (a Bitstring Status List entry)

`@context` is required because it leads from each answer to its published meaning ([02 §10](/specs/02-vc-data-model/#10-json-ld-context--semantic-grounding)). `proof` appears only when the optional Data Integrity addition is used.

:::note[Provisional]
The spec's provisional securing mechanism is `vc+jwt`; Data Integrity (`DataIntegrityProof`, `eddsa-jcs-2022`) is an optional addition alongside it, and it is what the current libraries implement. See [02 §2.4](/specs/02-vc-data-model/#24-credential-format--securing-mechanism) (consultation [Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format)).
:::

PDTF credentials use a single `credentialSubject`, never an array.

## Credential type matrix

| Credential type | Subject entity | `credentialSubject.id` format | Typical issuer | Purpose |
|---|---|---|---|---|
| `PropertyCredential` | Property | `urn:pdtf:uprn:{uprn}` | the source, a proxy for it, a professional, or the seller | The answers to one instrument about a property |
| `TitleCredential` | Title | `urn:pdtf:titleNumber:{n}` or `urn:pdtf:unregisteredTitle:{uuid}` | HMLR, a proxy for it, a managing agent, or the seller | The answers to one instrument about a title |
| `SellerCapacityCredential` | SellerCapacity | `urn:pdtf:capacity:{uuid}` | account provider / platform | The capacity in which a party sells; implies Seller |
| `OfferCredential` | Offer | `urn:pdtf:offer:{uuid}` | each buyer, under their own DID | The buyer or joint buyers, amount, conditions, status; implies Buyer for each buyer who has issued it |
| `GiftCredential` | Gift | `urn:pdtf:gift:{uuid}` | platform on behalf of giftor | Gift of funds towards an offer; implies Giftor |
| `RepresentationCredential` | Representation | `urn:pdtf:representation:{uuid}` | platform on behalf of instructing party | One party instructed by another, with the kind of representation |
| `TransactionRoleCredential` | TransactionRole | `urn:pdtf:role:{uuid}` | platform | A role with no more specific relationship (lender, landlord, tenant, surveyor) |
| `TransactionCredential` | Transaction | `did:web:{host}:transactions:{id}` | platform | Transaction lifecycle and sale context |
| `ReleaseCredential` | The credential released | `urn:pdtf:vc:{uuid}` | the party its terms allow to release it, such as the seller's conveyancer | Opens one existing credential to more readers ([02 §7.10](/specs/02-vc-data-model/#710-sharing-more-widely-later)) |
| `PersonCredential` (proposed) | Person | the person's DID | the person, for their own details; the provider, for a check | A person's own details, unproven, or the results of a check of them |

:::note[Provisional]
When a person asserts something through a platform (a BASPI answer, an offer, an instruction to a conveyancer), the credential is issued under the person's own DID, by default a `did:web` their account provider hosts, and the provider signs with the key it holds for them. The same key is the `cnf` key where the credential is holder-bound, and signs presentations. SellerCapacity is the exception: the provider issues it under its own DID, because it records the provider's check against the register. See [02 §3.2.1](/specs/02-vc-data-model/#321-issuer-of-a-persons-assertion) (consultation [Q-CONSUMER-WALLET](/consultation/#q-consumer-wallet)).
:::

## Common envelope

The envelope below carries an embedded Data Integrity `proof`, the optional addition that the current libraries implement. Under `vc+jwt`, the provisional securing mechanism, the same document without `proof` is the payload of a JWS ([02 §9](/specs/02-vc-data-model/#9-securing-mechanism)).

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2",
    "https://trust.propdata.org.uk/ns/instruments/energyPerformanceCertificate/v1"
  ],
  "id": "urn:pdtf:vc:7f3a2b1c-9d4e-4f6a-8b7c-0d1e2f3a4b5c",
  "type": ["VerifiableCredential", "PropertyCredential"],
  "issuer": "did:web:adapters.propdata.org.uk:epc",
  "validFrom": "2026-03-24T10:00:00Z",
  "credentialSubject": {
    "id": "urn:pdtf:uprn:100023456789",
    "ratings": { "currentEnergyRating": "C", "currentEnergyEfficiency": 72 }
  },
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/instruments/energyPerformanceCertificate/response/1.json",
    "type": "JsonSchema"
  },
  "credentialStatus": {
    "id": "https://adapters.propdata.org.uk/status/epc/list-042#18293",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "18293",
    "statusListCredential": "https://adapters.propdata.org.uk/status/epc/list-042"
  },
  "proof": {
    "type": "DataIntegrityProof",
    "cryptosuite": "eddsa-jcs-2022",
    "verificationMethod": "did:web:adapters.propdata.org.uk:epc#key-1",
    "proofPurpose": "assertionMethod",
    "created": "2026-03-24T10:00:00Z",
    "proofValue": "z..."
  }
}
```

## PropertyCredential

**Subject:** `urn:pdtf:uprn:{uprn}`

**Use:** the answers to one [instrument](/architecture/instruments/) about a property, such as an energy performance certificate, a local search or a property information form. `credentialSchema` names it.

**Important constraint:** an EPC is not a separate credential type. It is a `PropertyCredential` whose instrument is the energy performance certificate.

**Example:**

```json
{
  "type": ["VerifiableCredential", "PropertyCredential"],
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/instruments/energyPerformanceCertificate/response/1.json",
    "type": "JsonSchema"
  },
  "credentialSubject": {
    "id": "urn:pdtf:uprn:100023456789",
    "ratings": {
      "currentEnergyRating": "C",
      "currentEnergyEfficiency": 72,
      "potentialEnergyRating": "B",
      "potentialEnergyEfficiency": 85
    }
  }
}
```

## TitleCredential

**Subject:**
- `urn:pdtf:titleNumber:{number}`
- `urn:pdtf:unregisteredTitle:{uuid}`

**Use:** the answers to one [instrument](/architecture/instruments/) about a title, such as a title register, a leasehold information form or a managing agent's pack.

**Example:**

```json
{
  "type": ["VerifiableCredential", "TitleCredential"],
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/instruments/titleRegister/response/1.json",
    "type": "JsonSchema"
  },
  "credentialSubject": {
    "id": "urn:pdtf:titleNumber:AB12345",
    "title": { "classOfTitle": "Absolute Freehold" }
  }
}
```

## SellerCapacityCredential

**Subject:** `urn:pdtf:capacity:{uuid}`

**Design rule:** thin claim only. It records the capacity in which a party sells; it does not duplicate title register content. Issued for every seller, whether or not a capacity has been declared yet, so the credential embodying the Seller role is never missing.

**Fields:**

| Field | Required | Notes |
|---|---|---|
| `seller` | yes | DID of the Person or Organisation selling |
| `transaction` | yes | transaction DID |
| `title` | no | Title URN, where a capacity is specific to one of several titles |
| `sellersCapacity.capacity` | no | `Legal Owner`, `Personal Representative for a Deceased Owner`, `Under Power of Attorney`, `Mortgagee in Possession`, `Company Director`, `Company Secretary`, `Trustee`, `Assistant`, `Other` |
| `dateBecameOwnerOrAuthority` | no | date the seller acquired the title or the authority to sell it |

**Example:**

```json
{
  "type": ["VerifiableCredential", "SellerCapacityCredential"],
  "credentialSubject": {
    "id": "urn:pdtf:capacity:7c9e6679-7425-40de-944b-e07fc1f90ae7",
    "seller": "did:web:platform.example.com:people:4f7a2c91",
    "transaction": "did:web:platform.example.com:transactions:tx-789",
    "sellersCapacity": { "capacity": "Legal Owner" },
    "dateBecameOwnerOrAuthority": "2014-06-01"
  }
}
```

## OfferCredential

**Subject:** `urn:pdtf:offer:{uuid}`

**Rule:** everyone an Offer names is a buyer. A giftor contributing towards an offer is linked to it through `GiftCredential`, not here.

**Joint buyers** share one offer, which names all of them in `buyers`. Each buyer issues their own `OfferCredential` about it, with the same `credentialSubject`:

- a buyer named in `buyers` does not hold the Buyer role until they have issued one themselves
- until every buyer named has issued one, the offer is incomplete
- when any buyer withdraws, the offer ends for all of them, and those who still want to buy make a new offer

The full rules are in [02 §3.7a](/specs/02-vc-data-model/#37a-offercredential).

**Fields:**

| Field | Required | Notes |
|---|---|---|
| `buyers` | yes | list of DIDs, one for each Person or Organisation making the offer; at least one, no repeats |
| `transaction` | yes | transaction DID |
| `offerId` | no | the key of this offer in `Transaction.offers` |
| `amount` | no | numeric offer amount |
| `currency` | no | ISO 4217 currency code |
| `status` | no | `Pending`, `Accepted`, `Withdrawn`, `Rejected`, `Note of Interest` |
| `conditions`, `inclusions`, `exclusions` | no | free text lists |
| `buyerCircumstances` | no | first-time buyer, chain, mortgage, etc. |

**Example:**

```json
{
  "type": ["VerifiableCredential", "OfferCredential"],
  "credentialSubject": {
    "id": "urn:pdtf:offer:c3d4e5f6-a7b8-4c9d-8e1f-2a3b4c5d6e7f",
    "buyers": [
      "did:web:platform.example.com:people:9b3e6d20",
      "did:web:platform.example.com:people:5d18c7f4"
    ],
    "transaction": "did:web:platform.example.com:transactions:tx-789",
    "offerId": "o1",
    "amount": 450000,
    "currency": "GBP",
    "status": "Accepted",
    "conditions": ["Subject to survey"],
    "buyerCircumstances": {
      "firstTimeBuyer": true,
      "requiresMortgage": "Yes"
    }
  }
}
```

## GiftCredential

**Subject:** `urn:pdtf:gift:{uuid}`

**Purpose:** records that a party is gifting funds towards a purchase, and the terms a conveyancer must resolve before reporting to a lender.

**Fields:**

| Field | Required | Notes |
|---|---|---|
| `donor` | yes | DID of the Person or Organisation making the gift |
| `transaction` | yes | transaction DID |
| `offerId` | no | the offer this gift contributes towards |
| `giftDetails` | no | `amount`, `currency`, `relationshipToBuyer`, `fundsTransferred` (`None`, `Part`, `All`), `repayable`, `confersBeneficialInterest`, `willOccupyProperty` |

**Example:**

```json
{
  "type": ["VerifiableCredential", "GiftCredential"],
  "credentialSubject": {
    "id": "urn:pdtf:gift:b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
    "donor": "did:web:platform.example.com:people:c25d8e14",
    "transaction": "did:web:platform.example.com:transactions:tx-789",
    "offerId": "o1",
    "giftDetails": {
      "amount": 50000,
      "currency": "GBP",
      "relationshipToBuyer": "Parent",
      "repayable": false,
      "confersBeneficialInterest": false,
      "willOccupyProperty": false
    }
  }
}
```

## RepresentationCredential

**Subject:** `urn:pdtf:representation:{uuid}`

**Rule:** one credential per (representative, represented party) pair. A conveyancer instructed jointly by two sellers holds two; a couple instructing separate conveyancers yields one each. The retainer is with the client, so the represented party is a person or organisation, never an offer. The representative's firm is recorded on the Transaction roster, not here.

**Fields:**

| Field | Required | Notes |
|---|---|---|
| `representative` | yes | DID of the Person or Organisation who is instructed |
| `representedParty` | yes | DID of the Person or Organisation who instructed them |
| `role` | yes | the kind of representation: `Seller's Conveyancer`, `Buyer's Conveyancer`, `Estate Agent`, `Buyer's Agent`, `Mortgage Broker`, `Surveyor`, … |
| `transaction` | yes | transaction DID |
| `mayReadPartyOnly` | no | `true` if the represented party lets this representative read `partyOnly` credentials that are open to the represented party. Absent means they can't ([02 §7.7](/specs/02-vc-data-model/#77-named-recipients)) |

**Example:**

```json
{
  "type": ["VerifiableCredential", "RepresentationCredential"],
  "credentialSubject": {
    "id": "urn:pdtf:representation:a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    "representative": "did:web:platform.example.com:people:e18a5b37",
    "representedParty": "did:web:platform.example.com:people:4f7a2c91",
    "role": "Seller's Conveyancer",
    "transaction": "did:web:platform.example.com:transactions:tx-789"
  }
}
```

## TransactionRoleCredential

**Subject:** `urn:pdtf:role:{uuid}`

**Purpose:** asserts a party's role where no more specific relationship credential applies — lender, landlord, tenant, surveyor, platform support — or where the specific relationship is not yet established. Every party carrying a role holds exactly one role-bearing credential.

**Fields:**

| Field | Required | Notes |
|---|---|---|
| `participant` | yes | DID of the Person or Organisation holding the role |
| `role` | yes | one of the transaction roles, e.g. `Lender`, `Landlord`, `Tenant`, `Surveyor`, `Platform Support` |
| `transaction` | yes | transaction DID |

**Example:**

```json
{
  "type": ["VerifiableCredential", "TransactionRoleCredential"],
  "credentialSubject": {
    "id": "urn:pdtf:role:d4e5f6a7-b8c9-4d0e-9f2a-3b4c5d6e7f8a",
    "participant": "did:web:bigbank.co.uk",
    "role": "Lender",
    "transaction": "did:web:platform.example.com:transactions:tx-789"
  }
}
```

## TransactionCredential

**Subject:** `did:web:{host}:transactions:{id}`

**Fields:**
- `status`
- `milestones`
- `saleContext`
- `property`
- `titlesToBeSold`
- `participants` (roster)
- transaction metadata relevant to graph composition

**Example:**

```json
{
  "type": ["VerifiableCredential", "TransactionCredential"],
  "credentialSubject": {
    "id": "did:web:platform.example.com:transactions:tx-789",
    "status": "Active",
    "milestones": {
      "listed": "2026-03-01T00:00:00Z",
      "saleAgreed": "2026-03-20T00:00:00Z"
    },
    "saleContext": {
      "numberOfSellers": 1,
      "outstandingMortgage": "Yes",
      "existingLender": "Nationwide"
    },
    "property": "urn:pdtf:uprn:100023456789",
    "titlesToBeSold": ["urn:pdtf:titleNumber:AB12345"],
    "participants": [
      { "participant": "did:web:platform.example.com:people:4f7a2c91", "participantId": "s1" },
      { "participant": "did:web:platform.example.com:people:e18a5b37", "participantId": "c1", "organisation": "Smith & Co Law", "organisationReference": "SC/2026/118" }
    ]
  }
}
```

## PersonCredential

:::note[Proposed]
See [02 §3.10](/specs/02-vc-data-model/#310-personcredential).
:::

**Subject:** the person's DID

It comes in two kinds, told apart by who issues it:

- **The person's own details**, such as name, date of birth and contact details. The person issues it under their own DID, and the details are unproven until a check confirms them.
- **A check**, such as an identity check or a source-of-funds check. The provider of the check issues it. It says which details it confirmed, by kind, and does not repeat them. Screening against sanctions and similar lists is a credential of its own, apart from the identity check, with a short life.

It names no transaction. The person joins a sale through a relationship credential, such as `SellerCapacityCredential` or `OfferCredential`. A relying party follows the relationships it may read, and reaching a person does not open the credentials about them.

**Example: a person's own details**

```json
{
  "type": ["VerifiableCredential", "PersonCredential"],
  "issuer": "did:web:platform.example.com:people:4f7a2c91",
  "credentialSubject": {
    "id": "did:web:platform.example.com:people:4f7a2c91",
    "name": { "firstName": "Jane", "lastName": "Smith" }
  }
}
```

## Evidence types used by PDTF credentials

| Evidence type | Meaning |
|---|---|
| `ElectronicRecord` | data fetched from authoritative API or electronic source |
| `DocumentExtraction` | data extracted from source document |
| `UserAttestation` | data declared by a person; `source` is their DID. Optional on a credential the person issues themselves; used when a provider issues under its own DID on the strength of what the person told it, as on SellerCapacity |
| `ProfessionalVerification` | data verified by professional |
| `CredentialReference` | another PDTF credential that this one rests on |

## Terms of use

PDTF uses `PdtfAccessPolicy` in `termsOfUse`.

| Field | Meaning |
|---|---|
| `confidentiality` | `public`, `transactionParticipants`, `roleRestricted`, `partyOnly` |
| `pii` | whether credential contains personal data |
| `roleRestrictions` | allowed requester roles, required when `confidentiality` is `roleRestricted`; v3 role strings such as `Seller's Conveyancer`, `Buyer's Conveyancer`, `Lender` |
| `recipients` | DIDs of particular readers. With `partyOnly`, the complete list of who may read, required unless the data concerns a person or organisation. With `transactionParticipants` or `roleRestricted`, narrows the group. Not allowed with `public` |
| `mayBeReleased` | optional; who may release the credential to more readers later, and how far. Without it, nobody may |
| `relyingParty` | optional; the one party this credential was issued for, to rely on. Without it, the credential is shared evidence |
| `relianceTerms`, `relianceBasis` | required with `relyingParty`: where the terms are, and the kind of commitment (`contract` or `regulation39`) |
| `relianceFor` | optional, with `relyingParty`: the one transaction the commitment covers |

:::note[Provisional]
The classification vocabulary and role identifiers are stated in [02 §7.2–7.4](/specs/02-vc-data-model/#73-confidentiality-levels) (consultation [Q-ACCESS-CONTROL](/consultation/#q-access-control) and [Q-FILE-ACCESS](/consultation/#q-file-access)). The reliance fields are stated in [02 §7.8](/specs/02-vc-data-model/#78-reliance) (consultation [Q-RELIANCE](/consultation/#q-reliance)).
:::

## Revocation

Every credential MUST carry a revocation reference: a `credentialStatus` Bitstring Status List entry.

| Field | Meaning |
|---|---|
| `type` | `BitstringStatusListEntry` |
| `statusPurpose` | `revocation`, plus a second `suspension` entry where supported |
| `statusListIndex` | bit position in status list |
| `statusListCredential` | URL of the signed status list credential |

Every credential carries a revocation entry. Relationship credentials (SellerCapacity, Offer, Gift, Representation, TransactionRole) SHOULD also support suspension, and property data credentials MAY.

:::note[Provisional]
The status mechanism is stated in [14 §1–2](/specs/14-credential-revocation/#2-w3c-bitstring-status-list) (consultation [Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format)); the suspension position is in [14 §8](/specs/14-credential-revocation/#8-suspension-vs-revocation).
:::

## Proof format

Under `vc+jwt`, the provisional securing mechanism, the credential is the payload of a JWS (`typ: vc+jwt`, `alg` `EdDSA` or `ES256`, `kid` a DID URL under the issuer's `assertionMethod`) and has no embedded `proof`. The optional Data Integrity addition, which the current libraries implement, uses:

- `type`: `DataIntegrityProof`
- `cryptosuite`: `eddsa-jcs-2022`
- `proofPurpose`: `assertionMethod`

See [02 §2.4](/specs/02-vc-data-model/#24-credential-format--securing-mechanism) (provisional, consultation [Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format)).

## Mapping from credential type to entity graph

| Credential type | Graph role |
|---|---|
| `PropertyCredential` | contributes facts about the property, from one instrument |
| `TitleCredential` | contributes facts about the title, from one instrument |
| `SellerCapacityCredential` | links a seller to the transaction; embodies the Seller role |
| `OfferCredential` | links a buyer or joint buyers to the transaction; embodies the Buyer role |
| `GiftCredential` | links a giftor to an offer; embodies the Giftor role |
| `RepresentationCredential` | links a representative to the party who instructed them |
| `TransactionRoleCredential` | links a party to the transaction in a named role |
| `TransactionCredential` | root state and graph context |

## Validation constraints

A validator should check:

1. `type` includes `VerifiableCredential` and exactly one PDTF credential type, and `id` is a `urn:pdtf:vc:{uuid}`.
2. `credentialSubject.id` format matches the declared credential type.
3. Signature (JWS or Data Integrity proof) verifies against the issuer's DID document.
4. Credential is not revoked or suspended.
5. Issuer is authorised through OpenID Federation: its Trust Mark names the instrument the credential responds to (`pdtf_authority.authorised_instruments`). If trust resolution fails, the credential is excluded. A credential recording a person's own statement, issued under the person's DID, is the exception: it is authorised by the person's relationship credential on the transaction, not by the trust mark ([04 §6.5](/specs/04-openid-federation/#65-authorisation-of-an-assertion)).
6. `credentialSubject` is valid against the schema `credentialSchema` names. A Property, Title or Person credential whose schema is not an instrument's is rejected ([19 §2.1](/specs/19-instruments/#21-the-rule)).
