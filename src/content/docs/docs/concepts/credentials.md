---
title: "Credentials"
description: "W3C Verifiable Credentials in the PDTF context"
---

PDTF2 uses the **W3C Verifiable Credentials v2** data model for property data. Instead of trusting whichever platform happens to be serving the data, consumers verify a signed credential issued by a recognised source or trusted adapter.

## What a credential does

A credential packages together:

- the **issuer** (a `did:web`, or a `did:key` for a person holding their own key)
- the **subject** of the claim (`urn:pdtf:uprn:*`, `urn:pdtf:titleNumber:*`, or a PDTF DID)
- the **data being asserted**
- **evidence** showing where the data came from
- **terms of use** controlling who may access it
- **status** information for revocation
- a cryptographic **signature** from the issuer

This makes every claim independently portable and verifiable.

## Credential types in PDTF2

PDTF keeps the set of credential types small and aligned to the entity graph:

- `PropertyCredential`
- `TitleCredential`
- `SellerCapacityCredential`
- `RepresentationCredential`
- `OfferCredential`
- `GiftCredential`
- `TransactionRoleCredential`
- `TransactionCredential`
- `ReleaseCredential`
- `PersonCredential` (proposed)

A key design choice is that domain-specific datasets like EPCs or flood data are not separate credential types. They are `PropertyCredential`s, and the [instrument](/architecture/instruments/) each one names says whether it is a certificate, a search or a form.

## The answers to one instrument

A credential about a property, title or person holds the answers to one instrument: one edition of a form, or one kind of certificate, register entry, search or report. For example:

```json
{
  "id": "urn:pdtf:vc:7f3a2b1c-9d4e-4f6a-8b7c-0d1e2f3a4b5c",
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

The answers stay in the source's own words. Each one leads to a [published meaning](/architecture/meaning/), and state assembly uses it to turn the answers into facts about the property. Facts from every credential are then merged, and details that a later answer makes irrelevant are removed.

The relationship credentials, the transaction's own record and a release answer no instrument. Each has a fixed shape.

## Evidence and access control

Each credential carries an `evidence` array describing where the claim came from. PDTF uses a simplified evidence model with four common types:

- `ElectronicRecord`
- `DocumentExtraction`
- `UserAttestation`
- `ProfessionalVerification`

Access is controlled only by `termsOfUse`. Every credential must carry one `PdtfAccessPolicy`, which the issuer signs and which records:

- confidentiality level (`public`, `transactionParticipants`, `roleRestricted` or `partyOnly`)
- whether the data contains PII
- role restrictions (`roleRestrictions`, using role names such as `Seller's Conveyancer`)
- named readers (`recipients`, listed by DID)
- who may release it to more readers later (`mayBeReleased`)

That means the same transaction can yield different views depending on whether the requester is a seller, buyer, conveyancer, or unauthenticated user. The vocabulary is provisional and stated in [02 §7.2–7.4](/specs/02-vc-data-model/#73-confidentiality-levels). If you issue credentials, [Choose Terms of Use](/docs/guides/terms-of-use/) explains how to set it.

When a person asserts something through a platform, such as a property information form answer or an offer, the credential is issued under the person's own DID. By default that is a `did:web` their account provider hosts, and the provider signs with the key it holds for them; its DID document names the provider as `controller`, so the custody is visible. A person holding their own key may use a `did:key` instead (provisional; see [02 §3.2.1](/specs/02-vc-data-model/#321-issuer-of-a-persons-assertion)).

## Status and proof

Every PDTF credential carries:

- a revocation reference: a Bitstring Status List `credentialStatus` entry
- the issuer's signature: under `vc+jwt`, a JWS whose payload is the credential document

:::note[Provisional]
The spec's provisional securing mechanism is `vc+jwt`, stated in [02 §2.4](/specs/02-vc-data-model/#24-credential-format--securing-mechanism) (consultation [Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format)). The current libraries implement the optional Data Integrity addition: an embedded `proof` with `eddsa-jcs-2022`.
:::

That gives two essential checks:

1. **Was it really signed by the issuer?**
2. **Is it still current and not revoked?**

## Credential exchange protocols

The credential data model (W3C VC) defines what a credential contains. But how do credentials actually move between systems?

Under the spec's working assumption ([sub-spec 11](/specs/11-api-design/), consultation [Q-EXCHANGE](/consultation/#q-exchange)):

- **Between systems**, one small property API. A conveyancer's software orders a search from a provider, the provider deposits the signed result with the transaction, and the other parties read it.
- **With a person's wallet**, the OpenID protocols: **OpenID4VCI** to issue a credential into it, and **OpenID4VP** to receive one from it.

Every authorised call is secured with **FAPI 2.0**, a hardened OAuth 2.0 profile. The caller signs in with the key in its DID document, and its access token works only with that key.

People who don't have a wallet take part through an account provider, which holds their key and signs when they act.

→ [Read more about credential exchange](/docs/concepts/oid4vc/)

## Why this matters

PDTF2 credentials turn property data into something that can move safely between platforms, APIs, and agents without losing provenance. A verifier no longer needs to trust the platform, a data hub, or any other intermediary just because they served the JSON. It verifies the credential itself, checks the issuer's [federation trust mark](/docs/concepts/openid-federation/), and decides on that basis.

That is the core trust shift in PDTF2: **make trust portable, by verifying the credential itself**.
