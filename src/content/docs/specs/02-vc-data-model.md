---
title: "02 Verifiable Credentials Data Model"
description: "PDTF 2.0 specification document."
---


**Version:** 0.25 (Draft)
**Date:** 2 January 2027
**Author:** Ed Molyneux
**Status:** Draft
**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

**Changes in v0.25:** §7.1 states that the access policy on each credential alone decides who may read it, and never the kind of data (D46), and what a system does with a policy that is missing or unclear. The examples in §6.6, §7.3 and §7.5 are examples of an issuer's choice, not a classification. New §7.9: how an issuer chooses the terms of use. §7.7: `recipients` names who may read a `partyOnly` credential, whatever role they hold, and still narrows the other levels (D47). Before, naming someone could not admit them, so a party who commissioned a report could not read it. §3.5 and §7.7: a person can let a representative read what is addressed to them alone (D48). Source documents can name recipients too (§6.6). New §7.10: a release. An issuer's terms can let a named role or party open a credential to more readers later, without issuing it again (D49).

**Changes in v0.24:** §7.8 is rewritten (provisional, consultation Q-RELIANCE). Shared evidence, which each firm uses in its own due diligence, and reliance credentials made out to one firm are equal routes. A reliance credential may be a report of its own kind as well as the same result reissued. New policy fields `relianceBasis` and `relianceFor`; `relianceTerms` is now required with `relyingParty` (§7.2). New evidence type `CredentialReference` identifies the credential a report rests on (§6.4). §3.10 makes screening a credential of its own, apart from the identity check.

**Changes in v0.23:** §8.3 gives the encoding of a status list exactly as the W3C recommendation does, and §9 says which key signs a presentation.

**Changes in v0.22:** §9.2 and §9.3 state what an `eddsa-jcs-2022` signature is made over. Every credential that carries data about a property, a title or a person is a response to an instrument (D39, [19 §2](/specs/19-instruments/)). The entity-shaped route is withdrawn, §3.2, §3.3, §4.2, §11.1 and §12.5 show instrument responses, and §5 now says that it describes the composition of facts. What an instrument publishes and how its answers are given meaning move from §4.4 to [19 §3 and §6](/specs/19-instruments/). §15.1: another organisation's schema is an instrument that it publishes. §10.6 has the current figures.

**Changes in v0.21:** §7.5: a pending offer gives the Prospective Buyer role and an accepted one the Buyer role, as §7.4 says. §7.5 had given the Buyer role whatever the status. What a bidder can read is unchanged. Roles come from credentials the requester presents or the system already holds ([11 §4](/specs/11-api-design/)).

**Changes in v0.20:** New §3.10 (proposed): a PersonCredential carries a person's own statement of their details, or the results of a check that confirms them. It says how a person joins a sale and how a transaction's credentials are found by following relationships. §13.3 question 12 is answered for people, and §7.8 no longer says that a source-of-funds type is to come.

**Changes in v0.19:** §4.4: where an instrument is published for a source, the source MUST use it, because its Trust Mark names it ([04 §6](/specs/04-openid-federation/)), and each instrument publishes who issues it. §10.6 has the current figures. §3.7a: joint buyers share one offer; each issues a credential about it, and holds the Buyer role only once they have. §6.4.2 (new) proposes how an issuer that reads a completed document keeps words that do not fit an answer.

**Changes in v0.18:** The grounded term is the definitive meaning of an answer, and the question is the record of what was asked and shown (§4.4). Every answer therefore states a term or gives a published reason why it states none. §10.3 rule 1 puts the law of England and Wales first for legal concepts, and says that LADM is used for its structure only. §10.4 adds the new statements to the published answer names. §10.6 gives the state of the grounding work on 30 December 2026.

**Changes in v0.17:** §4.4 covers a repeating part of an instrument, whose rows can each name the entity they are about, and rule 2 allows for it. Its EPC example follows §6.4.1: the certificate's number and date are evidence, not answers. It also has sections. Rule 3 now lets a seller's answer about their capacity be read as an unproven declaration, never as proof. Answer names are now part of the published vocabulary: each has its own identifier and a plain-English definition, and an instrument's context carries the names into JSON-LD (§4.4, §10.1 to §10.4, §10.6, §10.7). §8.5 no longer says that a new EPC credential replaces the old one, following 14 §16.1.

**Changes in v0.16:** §6.4.1 lets `ElectronicRecord` and `DocumentExtraction` say who produced the record or document (`documentIssuer`), under what reference (`documentReference`) and from which releases of which datasets (`datasets`). It also asks for `documentType` as a stable code rather than display text. A credential's `issuer` is whoever signs it, and `source` is where the issuer got the data. Neither one says who wrote a report the issuer read. These fields do, so a response to an instrument (§4.4) no longer needs to repeat a report's identity among its answers. §6.7 maps v1 `document_details` onto them; it previously made the producer's name the `source`. The context excerpt adds the new terms.

**Changes in v0.15:** New §4.4 (provisional, consultation Q-GROUNDING): a credential can carry the response to an instrument, meaning one form edition or one kind of source record, in its own words. The credential type still follows the entity (D4) and `credentialSchema` names the instrument. §2.1, §2.5, §3.2 and §5.2 allow for it. §10.3 rules 2 and 3 now separate a term, which never names a form, from a response, which carries the answers the facts are derived from. `replaces` is withdrawn (§2.2, §10.8, §13.2 Q7), following 14 §16.1. The context excerpt adds `profile`.

**Changes in v0.14:** §3.7 and §3.8 name the issuer of TransactionRole and Transaction credentials as the transaction's orchestrator ([00 §6.6](/specs/00-architecture-overview/)), in place of "the platform". §7.7 names a repository ([00 §6.6](/specs/00-architecture-overview/)) among the systems that MUST NOT serve a credential outside `recipients`.

**Changes in v0.13:** `replaces` (§2.2) and `sourceAsOf` (§6.4) are added and defer to 14 §16; §2.3 points refresh to it; §13.2 Q7 is answered by 14 §16.1. The context excerpt adds both terms.

**Changes in v0.12:** Consultation questions are cited by identifier (for example Q-CREDENTIAL-FORMAT) rather than by number.

**Changes in v0.11:** §7.8 notes that consultation Q-IDENTITY-REUSE asks its question for identity checks, and that 03 §10.5 defers to it.

**Changes in v0.10:** §9.4 states once when an old key may be removed: not on revocation alone, because a revoked credential must stay verifiable. The §4.1 subject table adds the unregistered-title form and PropertyTitleLink.

**Changes in v0.9:** The §10.8 context excerpt adds `recipients`, `relyingParty` and `relianceTerms` (§7.7, §7.8). §7.8 is held open by the new consultation Q-RELIANCE.

**Changes in v0.8:** §3.2.1 revises the working assumption: a person's statement is issued under the person's own DID, by default a `did:web` hosted by their account provider, which holds the key and is named as `controller`; `did:key` remains for self-custody, and SellerCapacity stays provider-issued. The Representation, Gift and Offer examples and the seller-attested PropertyCredential are issued under the person's DID, and the examples use hosted DIDs for people. §6.1 no longer requires `UserAttestation` on a person's statement. §8.3 lets an account provider sign status lists for the DIDs it hosts.

**Changes in v0.7:** Evidence is required whenever the issuer passes on claims it did not originate, and optional for a primary source signing its own records. It describes the whole credential, and source documents are never required (§6.1; resolves §13.1 Q4). `termsOfUse` is required: exactly one `PdtfAccessPolicy`, with no defaults by type (§7.1; resolves §13.1 Q3). New §7.7: `recipients` restricts a credential to named DIDs, narrowing any confidentiality level. New §7.8, proposed: a shared credential is for information only, and reliance is offered by issuing a credential to a named `relyingParty`, with an identity-check example. Examples missing evidence or `termsOfUse` are completed.

**Changes in v0.6:** Issuers MUST issue `vc+jwt`; Data Integrity MAY be added alongside it but never replaces it (§2.4, §9.1, §13.4). The inline examples now show the credential document as the `vc+jwt` payload; §9.2 keeps one Data Integrity example. D5 is decided: MERGE with schema-driven dependency pruning (§5.7). §7.3 states why a register extract is `transactionParticipants` rather than `public`. §6.6.1 makes a document's classification issuer-set and no looser than the credential's. §7.5 corrects the prospective buyer's view. §3.2.1 adds SellerCapacity and the authorisation rule for a person's assertions (04 §6.5).

**Changes in v0.5:** Every whole-credential example now carries the `id` and `credentialSchema` that §2.1 and §2.2 require; the note saying some omitted them is removed. The OfferCredential and TransactionCredential examples (§3.7a, §3.8) are corrected to validate against their v4 schemas: `buyerCircumstances` uses the schema's field names, and the Transaction's `status` and `milestones` use its values and shape. No normative change.

**Changes in v0.4:** Settles how the grounding is published (§10). A grounded field and the context point only at PDTF term IRIs, under the status-free namespace `https://trust.propdata.org.uk/ns/terms/`, never straight at a standard's IRI, so adopting a standard term changes the mapping set alone (§10.4). A term's decomposition moves from the mapping set into the terms release, and the mapping set holds term-to-term mappings only. §10.1 now states what the context cannot carry: values mapped to booleans need the `x-semantic` annotation. §10.3 adds identified sub-records (building, lease, document) as subjects of facts. §10.6 records the first, pilot release.

**Changes in v0.3:** Adds the `IdentityBindingCredential` (§3.9) and the `IdentityCheck` evidence type (§6.4): an account provider's signed assertion that a PDTF Person's DID and an identity credential in another format belong to the same person. It becomes the third binding mechanism in §15.3 (provisional, consultation Q-WALLET-BINDING and Q-OTHER-FORMATS).

**Changes in v0.2:** The working assumption for the credential format moves from SD-JWT VC to the **W3C VC Data Model 2.0 in compacted JSON-LD, secured as a JOSE-signed JWT** (`vc+jwt`), with Data Integrity permitted as an embedded alternative (§2.4, §9; provisional, consultation Q-CREDENTIAL-FORMAT). The reason is semantic grounding: the `@context` now carries each field's meaning, anchored in shared ontologies, rather than being an optional overlay (§10). Revocation follows to the W3C Bitstring Status List (§8, [14 §1](/specs/14-credential-revocation/)). `credentialSchema` is now required. New §15 states that claims built to other grounded schemas are accepted (consultation Q-GROUNDING), and that credentials in other formats, such as an ISO/IEC 18013-5 mobile driving licence or an SD-JWT VC, are first-class in the wider ecosystem and may be held and presented alongside PDTF credentials (consultation Q-OTHER-FORMATS).

---

## 1. Purpose

This sub-spec defines how PDTF property data is represented as Verifiable Credentials. It specifies the credential types, their structure, the claims representation model, evidence, terms of use, revocation, the securing mechanism (provisional; see §2.4), the JSON-LD context and semantic grounding that give every field its meaning, and the treatment of other schemas and other credential formats.

Every piece of property data in PDTF 2.0 — from an EPC rating to an ownership assertion to a conveyancer's mandate — is a signed, independently verifiable credential. This document is the authoritative reference for how those credentials are structured.

**Scope:**
- Credential envelope structure (W3C VC 2.0 conformance)
- PDTF-specific credential types, and how a credential carries the answers to an instrument
- Composing the facts of several credentials: sparse objects with MERGE semantics and dependency pruning
- Evidence model (simplified from OIDC-derived schema)
- Terms of use (access control metadata)
- Credential status (the revocation reference each credential carries; the mechanism is stated in [14 §1](/specs/14-credential-revocation/))
- Securing mechanism (VC-JOSE-COSE `vc+jwt`, required of issuers; Data Integrity MAY be added alongside — provisional)
- JSON-LD context and semantic grounding
- Other organisations' schemas, and credentials in other formats
- Migration path from current OIDC verified claims

**Out of scope:**
- Entity graph structure and field mapping (see [01 — Entity Graph](/specs/01-entity-graph/))
- DID methods and resolution (see 03 — DID Methods)
- OpenID Federation trust architecture and Trust Mark schema (see 04 — OpenID Federation)
- State assembly algorithms (see 07 — State Assembly)
- Status list hosting infrastructure (see 14 — Credential Revocation)

---

## 2. W3C VC 2.0 Conformance

PDTF 2.0 credentials conform to the [W3C Verifiable Credentials Data Model v2.0](https://www.w3.org/TR/vc-data-model-2.0/) (W3C Recommendation, 15 May 2025), in its JSON-LD compacted form (media type `application/vc`). This section specifies which parts of the W3C model we use, which we constrain, and which we omit.

### 2.1 Required Properties

Every PDTF credential MUST include:

| Property | W3C Status | PDTF Requirement | Notes |
|----------|-----------|-------------------|-------|
| `@context` | Required | Required | VC v2 context, then the PDTF context and, for an instrument response, the instrument's own (§10.1). The carrier of each field's meaning |
| `type` | Required | Required | Always includes `VerifiableCredential` + PDTF-specific type |
| `issuer` | Required | Required | DID string (not object form) |
| `validFrom` | Optional in W3C | **Required** in PDTF | ISO 8601 datetime — when data was asserted/retrieved |
| `credentialSubject` | Required | Required | Single subject (not array). `id` is always present. |
| `credentialSchema` | Optional in W3C | **Required** in PDTF | A `JsonSchema` entry naming the instrument's response format (§4.4) or, for the credentials of [19 §2.2](/specs/19-instruments/), the v4 entity schema. Structure comes from the schema; meaning from the context |
| `credentialStatus` | Optional in W3C | **Required** in PDTF | A `BitstringStatusListEntry`. The mechanism is provisional and is stated in [14 §1](/specs/14-credential-revocation/); see §8 |
| Securing | — | **Required** | An enveloping JOSE signature (`vc+jwt`, §9); an embedded Data Integrity `proof` MAY be added alongside it (§9.1) |

### 2.2 Optional Properties (Used)

| Property | PDTF Usage | Notes |
|----------|-----------|-------|
| `id` | Required | Credential identifier URI. REQUIRED for deduplication ([00 §14.1 Q3.3](/specs/00-architecture-overview/)). Format: `urn:pdtf:vc:{uuid}`. |
| `validUntil` | Optional | Expiry datetime. Used for time-limited credentials (e.g. EPC with known expiry). |
| `evidence` | Used | Simplified evidence model — see §6 |
| `termsOfUse` | Used | PdtfAccessPolicy — see §7 |
| `relatedResource` | Recommended | Pins every non-W3C context and the `credentialSchema` with a `digestSRI`, so a changed context cannot change what a signed credential means (§10.7). A verifier MUST reject a credential whose pinned digest does not match |

### 2.3 Optional Properties (Not Used)

| Property | Reason for Omission |
|----------|-------------------|
| `refreshService` | Not needed — credentials are re-issued when data changes, not refreshed in place. Refresh, its triggers and change notification are stated in [14 §16](/specs/14-credential-revocation/) (proposed). |
| `name` / `description` | Human-readable metadata not needed for machine-processed property data. |
| `renderMethod` | Reserved in the data model and experimental until its specification is finished. |

### 2.4 Credential Format & Securing Mechanism

:::caution[Provisional decision — pending consultation Q-CREDENTIAL-FORMAT]
This section documents PDTF's **working** choice of credential format and securing mechanism. It is **provisional** pending industry consultation ([Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format)). Decision record: [§13.4](#134-credential-format--securing-mechanism).
:::

**This section is the single statement of PDTF's credential format and securing mechanism.** Other sub-specs and the documentation site defer to it.

PDTF issues its own credentials in the **W3C VC Data Model 2.0, in compacted JSON-LD**, secured by an **enveloping JOSE signature** as defined by [VC-JOSE-COSE](https://www.w3.org/TR/vc-jose-cose/) (media type `application/vc+jwt`). Issuers MUST issue every PDTF credential as `vc+jwt`. An issuer MAY also make available the same credential document with an embedded **Data Integrity** proof (§9.1), for parties that need integrity over the RDF graph itself, but never instead of the `vc+jwt` form. Verifiers MUST support `vc+jwt` and MAY support Data Integrity. One mandatory form means a verifier needs one signature path to verify any PDTF credential. Credentials in other formats are verified in their own format (§15.2).

**Why the JSON-LD data model.** The decisive reason is semantic grounding (§10). PDTF's interoperability rests on every field being anchored in shared ontologies, so that a verifier can interpret a claim built to a schema it has never seen, and so that many property-data schemes can interoperate without a mapping from each to every other (§15.1). In the W3C data model the `@context` carries that meaning inside the signed credential. IETF SD-JWT VC, the previous working assumption, has no `@context`: its type metadata (`vct`) describes display and schema, not meaning, and the W3C's VCDM 2.1 drafts state that the two data models are not compatible.

**Why an enveloping JOSE signature.**
1. **No canonicalisation on the verification path.** The signature is over the JSON bytes, so a verifier needs no JSON-LD processor and no RDF canonicalisation, and avoids their denial-of-service surface.
2. **One JOSE stack.** Wallets and verifiers already run JOSE for SD-JWT VC, OpenID Federation and OpenID4VP. The same libraries and keys serve here.
3. **Keys.** `EdDSA` (Ed25519, D16) and `ES256` (P-256) are both permitted. P-256 is FIPS 186-5 and available in every HSM and cloud KMS.
4. **Precedent.** The same combination (VCDM 2.0, enveloping JOSE proof, Bitstring Status List, per-type versioned contexts and a complete JSON Schema per type) is used by other cross-organisation credential ecosystems, and a government wallet already issues a VCDM 2.0 credential alongside its mdoc credentials.

**What the choice costs, stated first.**
- **A JOSE signature protects bytes, not RDF meaning.** The meaning of a signed credential is only as fixed as its contexts. Contexts are therefore immutable, versioned and pinned (`relatedResource` digests, locally held copies; §10.7). Context governance becomes a security control.
- **Selective disclosure is not native.** PDTF meets data minimisation by issuing fine-grained credentials, each holding one response, or one section of one, about one entity (§4.4), and by `termsOfUse` filtering (§7), rather than by cryptographic selective disclosure. The JSON-LD selective-disclosure cryptosuites are either linkable (`ecdsa-sd-2023`) or not yet final (`bbs-2023`). Selective disclosure matters most for person-centric credentials, which wallets hold as mdoc or SD-JWT VC and which §15.2 accepts in those formats. Whether PDTF should also define an SD-JWT VC form of its own person-centric credentials is consultation Q-CREDENTIAL-FORMAT.
- **Wallet reach.** The OpenID4VC High Assurance Interoperability Profile requires SD-JWT VC or mdoc, and the EU wallet's qualified tier is limited to those two. A W3C-format credential is held only by wallets that choose to support it. The EU framework permits W3C VCDM 2.0 for non-qualified attestations.
- **Protocol profiles lag.** OpenID4VCI 1.0 offers `jwt_vc_json-ld`, but OpenID4VP 1.0 defines only `jwt_vc_json` (described as not using JSON-LD) and `ldp_vc`, and both cite VCDM 1.1. Presenting a JSON-LD VCDM 2.0 credential secured as `vc+jwt` needs a profile note (§9, §13.4).
- **Moving targets.** VCDM 2.1 is in progress, and VC JSON Schema is a Candidate Recommendation.

**Superseded working assumption.** The previous draft made **SD-JWT VC** primary, for its alignment with the EU wallet and HAIP, native selective disclosure and holder key binding. That reasoning still holds for identity credentials, and is why §15.2 accepts SD-JWT VC and mdoc as first-class. It does not hold for property credentials, whose interoperability depends on shared meaning, whose subject is usually a property rather than a person, and which go chiefly to regulated professionals with a legal basis to see them. Earlier drafts before that used Data Integrity (`eddsa-jcs-2022`) as primary, which the current reference libraries implement and which remains permitted alongside `vc+jwt` (§9.1).

:::note[Reading the examples in this spec]
The examples in §3, §8 and §11 show the **credential document**: the JSON-LD that is the payload of a `vc+jwt`. The JWS encloses it (§9), so it carries no `proof` member. §9.2 shows the same kind of document with the optional Data Integrity proof added.
:::

### 2.5 Credential Subject Constraints

PDTF credentials use a **single** `credentialSubject` (not an array). The `credentialSubject.id` is always present and MUST be a valid DID or URN from the PDTF identifier scheme (see [01 — Entity Graph §5](/specs/01-entity-graph/)).

```json
{
  "credentialSubject": {
    "id": "urn:pdtf:uprn:100023456789",
    "ratings": { ... }
  }
}
```

Not:
```json
{
  "credentialSubject": [
    { "id": "urn:pdtf:uprn:100023456789", ... },
    { "id": "urn:pdtf:uprn:200034567890", ... }
  ]
}
```

Where two entities each have a response of their own, such as two titles, each is its own credential. This keeps the trust chain clean: one issuer, one subject, one response, one proof.

An instrument response (§4.4) has one subject, but its answers can also state facts about other entities in the transaction, such as the sale. A form is answered and signed as one document, and splitting it by entity would lose what was signed.

---

## 3. PDTF Credential Types

Each credential type names the entity a credential is about (see [01 — Entity Graph](/specs/01-entity-graph/)) and so fixes the valid form of `credentialSubject.id`. What fixes the rest of `credentialSubject` depends on the kind of credential:

- A `PropertyCredential`, `TitleCredential` or `PersonCredential` carries data, and is always a response to an **instrument**: the form, certificate, register entry, search or report it came from (§4.4, [19 §2](/specs/19-instruments/)). The instrument fixes the shape.
- Every other type records a relationship, the sale itself or an identity binding, and takes the shape stated in its own section below.

### 3.1 Type Summary

| Credential Type | Entity | Subject ID Format | Issuer | Description |
|----------------|--------|-------------------|--------|-------------|
| `PropertyCredential` | Property | `urn:pdtf:uprn:{uprn}` | The source, a proxy for it, a professional or the seller | The answers to one instrument about a property: an EPC, a search, a property information form |
| `TitleCredential` | Title | `urn:pdtf:titleNumber:{n}` or `urn:pdtf:unregisteredTitle:{id}` | The source, a proxy for it, a professional or the seller | The answers to one instrument about a title: a title register, a leasehold pack, a leasehold information form |
| `SellerCapacityCredential` | SellerCapacity | `urn:pdtf:capacity:{id}` | Account provider | The capacity in which a party sells. Implies Seller. |
| `OfferCredential` | Offer | `urn:pdtf:offer:{id}` | Platform, for the buyer (§3.2) | Buyer DIDs, amount, status, conditions. Implies Buyer, for each buyer who has issued it. |
| `GiftCredential` | Gift | `urn:pdtf:gift:{id}` | Platform, for the giftor (§3.2) | Donor DID, offer, gift terms. Implies Giftor. |
| `RepresentationCredential` | Representation | `urn:pdtf:representation:{id}` | Platform, for the instructing party (§3.2) | Representative DID, represented party DID, kind of representation |
| `TransactionRoleCredential` | TransactionRole | `urn:pdtf:role:{id}` | Platform | Participant DID, role, where no more specific relationship applies |
| `PropertyTitleLinkCredential` | PropertyTitleLink | `urn:pdtf:propertyTitleLink:{id}` | HMLR (registered title) / seller's conveyancer (unregistered land) | Standing UPRN↔title link with its basis (register dataset and as-of date, or epitome of title). References no Transaction; implies no role (01 D34, §4.2.1) |
| `TransactionCredential` | Transaction | `did:web:...` | Platform | Transaction metadata, status, milestones, financial context |
| `IdentityBindingCredential` | Person | The Person's DID (§3.2.1) | Account provider | Binds the Person's DID to an identity credential in another format, by reference, on the basis of an identity check the issuer procured (§3.9, §15.3) |
| `PersonCredential` | Person | The Person's DID (§3.2.1) | The person, for their own details / the provider of a check | A person's own details, unproven, or the results of a check of them (§3.10, proposed) |

### 3.2 PropertyCredential

**Purpose:** Carries what one source or person said about the physical property, in answer to one instrument. Most of it travels with the property across transactions (the logbook — see [01 §2.1](/specs/01-entity-graph/)).

**Subject ID:** `urn:pdtf:uprn:{uprn}` — the property's Unique Property Reference Number.

**Credential subject shape:** The response format of the instrument it answers (§4.4).

**Key design decision (D4):** The type follows the entity and not the document. An EPC is a `PropertyCredential`, not an "EPCCredential", and so is a flood search or an answered property information form. The instrument, named by `credentialSchema`, says which. The set of types stays small however many sources there are, and a primary source that begins to issue its own data uses the same instrument as the proxy it replaces ([04 §11.2](/specs/04-openid-federation/)).

Typical instruments and their issuers are listed in [19 Appendix A](/specs/19-instruments/).

**Example: an energy performance certificate** — the credential document, which is the payload of the `vc+jwt` (§9). This is a public credential issued by a proxy, so it is not holder-bound:

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2",
    "https://trust.propdata.org.uk/ns/instruments/energyPerformanceCertificate/v1"
  ],
  "id": "urn:pdtf:vc:9b2e4f71-3c5a-4d8e-a1f6-2b7c9d0e3f45",
  "type": ["VerifiableCredential", "PropertyCredential"],
  "issuer": "did:web:adapters.propdata.org.uk:epc",
  "validFrom": "2026-03-24T10:00:00Z",
  "validUntil": "2034-01-15T00:00:00Z",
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
  "credentialSubject": {
    "id": "urn:pdtf:uprn:100023456789",
    "assessment": {
      "assessmentType": "RdSAP",
      "inspectionDate": "2024-01-12"
    },
    "ratings": {
      "currentEnergyRating": "C",
      "currentEnergyEfficiency": 72,
      "potentialEnergyRating": "B",
      "potentialEnergyEfficiency": 85
    }
  },
  "evidence": [{
    "type": "ElectronicRecord",
    "source": "get-energy-performance-data.communities.gov.uk",
    "retrievedAt": "2026-03-24T09:58:00Z",
    "method": "API",
    "documentType": "energyPerformanceCertificate",
    "documentIssuer": { "name": "Energy Performance of Buildings Register" },
    "documentReference": "1234-5678-9012-3456-7890",
    "sourceAsOf": "2024-01-15T00:00:00Z"
  }],
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "public",
    "pii": false
  }],
  "relatedResource": [{
    "id": "https://trust.propdata.org.uk/ns/pdtf/v2",
    "digestSRI": "sha384-…"
  }, {
    "id": "https://trust.propdata.org.uk/ns/instruments/energyPerformanceCertificate/v1",
    "digestSRI": "sha384-…"
  }, {
    "id": "https://trust.propdata.org.uk/schemas/instruments/energyPerformanceCertificate/response/1.json",
    "digestSRI": "sha384-…"
  }]
}
```

The JWS protected header carries `"typ": "vc+jwt"`, `"cty": "vc"`, the `alg` and a `kid` naming the issuer's key in its DID document (§9).

**Example: a seller's answers to a property information form.** Two sections are shown. The seller issues it under the DID their account provider hosts, and the provider signs with the key it holds for the seller (§3.2.1). The optional `UserAttestation` records the form completed. It is not holder-bound:

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2",
    "https://trust.propdata.org.uk/ns/instruments/ta6ed6/v1"
  ],
  "id": "urn:pdtf:vc:3f9c2a71-5d4e-4b8a-9c1f-7e6d5a4b3c2d",
  "type": ["VerifiableCredential", "PropertyCredential"],
  "issuer": "did:web:platform.example.com:people:4f7a2c91",
  "validFrom": "2026-03-20T14:30:00Z",
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/instruments/ta6ed6/response/1.json",
    "type": "JsonSchema"
  },
  "credentialStatus": {
    "id": "https://api.platform.example.com/status/property/list-007#4521",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "4521",
    "statusListCredential": "https://api.platform.example.com/status/property/list-007"
  },
  "credentialSubject": {
    "id": "urn:pdtf:uprn:100023456789",
    "services": {
      "heating": {
        "heatingTypes": ["Mains gas"],
        "isInWorkingOrder": "Yes",
        "lastServicedYear": "2025"
      }
    },
    "environmentalMatters": {
      "flooding": {
        "hasBeenFlooded": "No"
      }
    }
  },
  "evidence": [{
    "type": "UserAttestation",
    "source": "did:web:platform.example.com:people:4f7a2c91",
    "attestedAt": "2026-03-20T14:30:00Z",
    "method": "Form completed online"
  }],
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "transactionParticipants",
    "pii": false
  }]
}
```

#### 3.2.1 Issuer of a person's assertion

:::caution[Working assumption: provisional, consultation Q-CONSUMER-WALLET and §13.3 Q10]
This is the single statement of who issues a credential that records a person's assertion, and of the DID a person or firm holds. Other sub-specs (00 §5.1 and §7.5, 03 §4, 04 §6.5, 06 §3.2, 07 §4.2) and the documentation defer to it. It is held open by consultation [Q-CONSUMER-WALLET](/consultation/#q-consumer-wallet) and by §13.3 Q10.
:::

When a person asserts something through a platform, **the person is the issuer**, under a DID their account provider hosts for them, and **the account provider holds the key and signs on the person's behalf**. Examples are a seller completing BASPI, a seller instructing a conveyancer, and a buyer making an offer. This covers the seller's PropertyCredential above, and the Offer, Gift and Representation credentials (§3.5–3.7a). The SellerCapacity credential (§3.4) is not a person's assertion: the account provider issues it under its own DID, because it records the provider's check of the person against the register.

**The person's DID.** By default it is a `did:web` under the account provider's domain, such as `did:web:platform.example.com:people:4f7a2c91`, resolving to `https://platform.example.com/people/4f7a2c91/did.json` ([03 §4.1](/specs/03-did-methods/)). Its DID document:

- names the account provider's own DID as `controller`, so that custody is visible to any verifier rather than hidden behind the signature;
- lists the key the provider holds for the person, in its key management system ([06 §10](/specs/06-key-management/)), as both `assertionMethod` and `authentication`;
- carries no personal data. The final path segment MUST be an opaque identifier, never a name, email address or other attribute of the person. Whether a verifier can learn who the DID belongs to is then a matter of access policy (§7) and of the IdentityBindingCredential (§3.9), not of the identifier.

A firm onboarded by an account provider is handled the same way, under a path such as `did:web:platform.example.com:orgs:a81f03b7` ([03 §4.2.1](/specs/03-did-methods/)). A firm that runs its own infrastructure uses a `did:web` at its own domain instead ([03 §4.2.2](/specs/03-did-methods/)).

A person who holds their own key, in a wallet they control, MAY use a `did:key` and issue directly. Nothing in this section depends on custody: the rules below apply to any DID that a person controls.

**Consequences for issuance and verification:**

- The `issuer` is the person's DID, and the credential is signed with the key in that DID's document. The issuer is the source of the claims, so `UserAttestation` evidence is optional (§6.1). An issuer MAY still include it to record the method, such as the form completed, with the issuer's own DID as `source`.
- Where the relationship needs it, the person's DID is also a subject claim, such as `seller` or `representedParty`. Where a credential is holder-bound, the person's key is the `cnf` key, and the same key signs the presentation (§9).
- Verifiers treat the credential at the `assertion` trust level ([04 §8.4](/specs/04-openid-federation/)). A person's statement is not independent confirmation, whoever holds the key.
- Verifiers authorise it by the person's relationship to the subject, such as the seller's SellerCapacity, not by the account provider's Trust Mark ([04 §6.5](/specs/04-openid-federation/)). They establish that the DID is hosted by a trust-marked account provider from the DID's prefix and its document's `controller` ([04 §5.4](/specs/04-openid-federation/)).
- The account provider issues status lists for the credentials its hosted DIDs issue (§8.3), so that a person does not run one of their own.

**Why:**
- The signature identifies the person who made the statement, and the DID document states who holds the key. Both facts are on the record, which addresses the concern in §13.3 Q10 without a counter-signature.
- A `did:web` under the provider's domain resolves through infrastructure the provider already runs, and links the person to a provider that carries an `account-provider` Trust Mark ([04 §5.2](/specs/04-openid-federation/)). A custodial `did:key` gives a verifier no route to who holds it.
- The same model serves a wallet later: when a person holds their own key, they issue under it, and verifiers apply the same rules.

**Costs, stated first.** The key that signs is the provider's to use, so a compromised or dishonest provider can sign as any person it hosts. The `controller` entry makes that dependence visible; it does not remove it. A hosted DID is also tied to the provider's domain: if a person moves provider, their earlier credentials still name the old DID, which must keep resolving for as long as those credentials are relied on.

**Moving provider.** People rarely change account provider during a transaction, and this specification does not define a migration protocol. Where it happens, the new DID document lists the old DID in `alsoKnownAs`, and the old provider MAY issue a `DidSuccession` credential linking the two ([03 §8](/specs/03-did-methods/)). Portability by method, such as a DID that survives a change of host, is left open with consultation Q-CONSUMER-WALLET.

### 3.3 TitleCredential

**Purpose:** Carries what one source or person said about a legal title, in answer to one instrument: the register, a leasehold pack, a leasehold information form.

**Subject ID:** `urn:pdtf:titleNumber:{number}` for registered titles, `urn:pdtf:unregisteredTitle:{id}` for unregistered titles.

**Credential subject shape:** The response format of the instrument it answers (§4.4).

**Typical issuer:** For the title register, a proxy for HM Land Registry, or the registry itself as root issuer (future).

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2",
    "https://trust.propdata.org.uk/ns/instruments/titleRegister/v1"
  ],
  "type": ["VerifiableCredential", "TitleCredential"],
  "id": "urn:pdtf:vc:b0eabbd8-6281-5731-8005-8af230025448",
  "issuer": "did:web:adapters.propdata.org.uk:hmlr",
  "validFrom": "2026-03-24T08:15:00Z",
  "credentialSubject": {
    "id": "urn:pdtf:titleNumber:AB12345",
    "title": {
      "classOfTitle": "Absolute Freehold",
      "editionDate": "2018-06-15"
    },
    "proprietorship": {
      "currentProprietorshipDate": "2018-06-15",
      "pricePaid": {
        "amount": "£350,000"
      },
      "registeredProprietors": [
        {
          "id": "p1",
          "forenames": "John",
          "surname": "Smith",
          "address": "1 Example Street, London, SW1A 1AA"
        }
      ]
    },
    "charges": {
      "entries": [
        {
          "id": "c1",
          "kind": "Charge",
          "chargeDate": "2018-06-15"
        }
      ],
      "proprietors": [
        {
          "id": "cp1",
          "chargeEntry": "c1",
          "organisationName": "Example Building Society"
        }
      ]
    }
  },
  "evidence": [{
    "type": "ElectronicRecord",
    "source": "landregistry.data.gov.uk",
    "retrievedAt": "2026-03-24T08:14:00Z",
    "method": "API",
    "documentType": "titleRegister",
    "documentIssuer": { "name": "HM Land Registry" }
  }],
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "transactionParticipants",
    "pii": true
  }],
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/instruments/titleRegister/response/1.json",
    "type": "JsonSchema"
  },
  "credentialStatus": {
    "id": "https://adapters.propdata.org.uk/status/hmlr/list-015#7742",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "7742",
    "statusListCredential": "https://adapters.propdata.org.uk/status/hmlr/list-015"
  }
}
```

A leasehold title has the same two things said about it by different issuers: its register, and a leasehold pack answered by its landlord or managing agent. Each is a `TitleCredential` about the same title, answering a different instrument. Facts such as the ground rent come from the second, and the composed view of the title holds both ([07 §3.6](/specs/07-state-assembly/)).

---

### 3.4 SellerCapacityCredential

**Purpose:** A thin signed assertion of the capacity in which a Person or Organisation sells — legal owner, personal representative for a deceased owner, attorney under a power of attorney, mortgagee in possession, company director, trustee. It **embodies the Seller role**: the Transaction roster carries no role, so a party is a seller because this credential says so (01 §3.2, D32).

**Key design decision (D28):** The SellerCapacityCredential does NOT duplicate title register details. Those belong on the TitleCredential. The claim is verified by cross-referencing against `Title.registerExtract.proprietorship` — **claim-vs-evidence separation**. The SellerCapacityCredential says "X sells, as legal owner". The TitleCredential provides the evidence from HMLR that proves it.

**Subject ID:** `urn:pdtf:capacity:{id}` — a generated URN for this assertion.

**Issuer:** The account provider that verified the user's identity and cross-referenced against the title register. Issued for **every** seller, whether or not a capacity has been declared yet, so the credential embodying the Seller role is never missing while a form is still being filled in.

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2"
  ],
  "type": ["VerifiableCredential", "SellerCapacityCredential"],
  "id": "urn:pdtf:vc:b5230643-4020-5694-a390-396f809ebe88",
  "issuer": "did:web:platform.example.com",
  "validFrom": "2026-03-18T09:00:00Z",
  "credentialSubject": {
    "id": "urn:pdtf:capacity:7c9e6679-7425-40de-944b-e07fc1f90ae7",
    "seller": "did:web:platform.example.com:people:4f7a2c91",
    "transaction": "did:web:platform.example.com:transactions:tx-789",
    "sellersCapacity": { "capacity": "Legal Owner" },
    "dateBecameOwnerOrAuthority": "2014-06-01"
  },
  "evidence": [{
    "type": "ElectronicRecord",
    "source": "landregistry.data.gov.uk",
    "retrievedAt": "2026-03-18T08:55:00Z",
    "method": "OC1 proprietorship name match"
  }],
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "roleRestricted",
    "pii": true,
    "roleRestrictions": ["Seller's Conveyancer", "Buyer's Conveyancer", "Estate Agent"]
  }],
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/v4/SellerCapacity.json",
    "type": "JsonSchema"
  },
  "credentialStatus": {
    "id": "https://api.platform.example.com/status/capacity/list-001#892",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "892",
    "statusListCredential": "https://api.platform.example.com/status/capacity/list-001"
  }
}
```

**SellerCapacityCredential fields:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `seller` | DID string | Required | DID of the Person or Organisation selling |
| `transaction` | DID string | Required | `did:web` of the transaction |
| `title` | URN string | Optional | `urn:pdtf:titleNumber:*` or `urn:pdtf:unregisteredTitle:*`, where a capacity is specific to one of several titles |
| `sellersCapacity.capacity` | enum | Optional | `Legal Owner`, `Personal Representative for a Deceased Owner`, `Under Power of Attorney`, `Mortgagee in Possession`, `Company Director`, `Company Secretary`, `Trustee`, `Assistant`, `Other` |
| `dateBecameOwnerOrAuthority` | ISO date | Optional | When the seller acquired the title or the authority to sell it |

**How verified:** the degree of verification is carried in `evidence`, not in the subject: `UserAttestation` (the seller's own declaration), `ElectronicRecord` (OC1 proprietorship cross-reference), `ProfessionalVerification` (conveyancer confirmation). A verifier reads the strongest evidence present.

**Why thin?** A verifier who wants to confirm the right to sell checks:
1. The SellerCapacityCredential links Person DID X to the Transaction with a declared capacity
2. The TitleCredential for each title in `Transaction.titlesToBeSold` has `registerExtract.proprietorship` showing the registered owner
3. The two are consistent — the SellerCapacityCredential's `evidence` points back to the register cross-reference
4. Both credentials are signed and not revoked

This separation means the capacity can be revoked (sale completes, a personal representative is replaced) without affecting the title register data. And title data can be updated (charge removed) without re-issuing the capacity assertion.

### 3.5 RepresentationCredential

**Purpose:** Records that one party has been instructed by another: "I, the seller, instruct Smith & Co Solicitors as my conveyancer." It carries the **kind** of representation as its `role` — a property of the representation, not a duplicated participant attribute. Acting for a seller tells you the side, not whether the party is the conveyancer, the agent or the surveyor.

**Subject ID:** `urn:pdtf:representation:{id}` — a generated URN for this representation.

**Issuer:** The party granting the authority, under their own DID, signed by their account provider with the key it holds for them (working assumption, §3.2.1). The `issuer` is the instructing person's DID, which is also `representedParty`.

**Key design decision (D33):** One credential per **(representative, represented party)** pair. A conveyancer instructed jointly by two sellers holds two, each presentable or revocable on its own. A separated couple instructing their own conveyancers yields one each. The retainer is with the client, so `representedParty` is a person or organisation, never an offer — a prospective buyer with no offer yet can still be represented. The representative's firm is recorded on the Transaction roster, not here, because where someone works does not stop being true when a representation ends; the professional duty, PI insurance and regulatory obligations are resolved through that firm.

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2"
  ],
  "type": ["VerifiableCredential", "RepresentationCredential"],
  "id": "urn:pdtf:vc:80291630-5bfb-5c62-8273-32ea1924dd5c",
  "issuer": "did:web:platform.example.com:people:4f7a2c91",
  "validFrom": "2026-03-15T11:00:00Z",
  "credentialSubject": {
    "id": "urn:pdtf:representation:a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    "representative": "did:web:platform.example.com:people:e18a5b37",
    "representedParty": "did:web:platform.example.com:people:4f7a2c91",
    "role": "Seller's Conveyancer",
    "transaction": "did:web:platform.example.com:transactions:tx-789"
  },
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "roleRestricted",
    "pii": true,
    "roleRestrictions": ["Seller's Conveyancer", "Buyer's Conveyancer"]
  }],
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/v4/Representation.json",
    "type": "JsonSchema"
  },
  "credentialStatus": {
    "id": "https://api.platform.example.com/status/representation/list-001#334",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "334",
    "statusListCredential": "https://api.platform.example.com/status/representation/list-001"
  }
}
```

**RepresentationCredential fields:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `representative` | DID string | Required | DID of the Person or Organisation who is instructed |
| `representedParty` | DID string | Required | DID of the Person or Organisation who instructed them |
| `role` | enum | Required | The kind of representation: `Seller's Conveyancer`, `Buyer's Conveyancer`, `Estate Agent`, `Buyer's Agent`, `Mortgage Broker`, `Surveyor` (the v3 participant role enum) |
| `transaction` | DID string | Required | `did:web` of the transaction this applies to |
| `mayReadPartyOnly` | boolean | Optional | `true` if the represented party lets this representative read `partyOnly` credentials that the represented party may read (§7.7, D48). Absent means `false` |

**Revocation is critical:** When a seller changes conveyancer, the old RepresentationCredential MUST be revoked. Without revocation, a former conveyancer could still present a valid credential. Because role lives only here, revocation also removes the "Seller's Conveyancer" role from the transaction. See §8 for the revocation mechanism.

### 3.6 GiftCredential

**Purpose:** Records that a party is gifting funds towards a purchase, and the terms a conveyancer must resolve before reporting to a lender: whether the gift is repayable, whether the giftor will have a beneficial interest in the property, whether they will occupy it. It **embodies the Giftor role**.

**Subject ID:** `urn:pdtf:gift:{id}` — a generated URN for this gift.

**Issuer:** The giftor, under their own DID (§3.2.1). The `issuer` is also `donor`.

The giftor's link to the offer lives here (`offerId`) rather than on the Offer, so that everyone an OfferCredential names is a buyer.

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2"
  ],
  "type": ["VerifiableCredential", "GiftCredential"],
  "id": "urn:pdtf:vc:0bbdea5e-1ee4-59de-8973-f9171c355cfd",
  "issuer": "did:web:platform.example.com:people:c25d8e14",
  "validFrom": "2026-03-22T16:00:00Z",
  "credentialSubject": {
    "id": "urn:pdtf:gift:b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
    "donor": "did:web:platform.example.com:people:c25d8e14",
    "transaction": "did:web:platform.example.com:transactions:tx-789",
    "offerId": "o1",
    "giftDetails": {
      "amount": 50000,
      "currency": "GBP",
      "relationshipToBuyer": "Parent",
      "fundsTransferred": "None",
      "repayable": false,
      "confersBeneficialInterest": false,
      "willOccupyProperty": false
    }
  },
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "roleRestricted",
    "pii": true,
    "roleRestrictions": ["Buyer's Conveyancer", "Lender"]
  }],
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/v4/Gift.json",
    "type": "JsonSchema"
  },
  "credentialStatus": {
    "id": "https://api.platform.example.com/status/gift/list-001#156",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "156",
    "statusListCredential": "https://api.platform.example.com/status/gift/list-001"
  }
}
```

**GiftCredential fields:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `donor` | DID string | Required | DID of the Person or Organisation making the gift |
| `transaction` | DID string | Required | Transaction scope |
| `offerId` | string | Optional | The offer this gift contributes towards, as keyed in `Transaction.offers` |
| `giftDetails` | object | Optional | `amount`, `currency`, `relationshipToBuyer`, `fundsTransferred` (`None`, `Part`, `All`), `repayable`, `confersBeneficialInterest`, `willOccupyProperty` |

### 3.7 TransactionRoleCredential

**Purpose:** Asserts a party's role where no more specific relationship credential applies — Lender, Landlord, Tenant, Surveyor, Platform Support — or where the specific relationship is not yet established. Every party carrying a role holds exactly one role-bearing credential; this is the one that guarantees it.

**Subject ID:** `urn:pdtf:role:{id}` — a generated URN.

**Issuer:** The transaction's orchestrator ([00 §6.6](/specs/00-architecture-overview/)), on the evidence of the role it publishes.

This is how a lender becomes a party to the transaction (Q4.2 in 00). It asserts participation in a role, not a relationship to another named party. Access is then governed by `termsOfUse.roleRestrictions` on the credentials the lender requests.

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2"
  ],
  "type": ["VerifiableCredential", "TransactionRoleCredential"],
  "id": "urn:pdtf:vc:7d897ba4-c1af-5c40-b396-34e1a1fd05d9",
  "issuer": "did:web:platform.example.com",
  "validFrom": "2026-03-22T16:00:00Z",
  "credentialSubject": {
    "id": "urn:pdtf:role:d4e5f6a7-b8c9-4d0e-9f2a-3b4c5d6e7f8a",
    "participant": "did:web:bigbank.co.uk",
    "role": "Lender",
    "transaction": "did:web:platform.example.com:transactions:tx-789"
  },
  "evidence": [{
    "type": "UserAttestation",
    "source": "did:web:platform.example.com:people:9b3e6d20",
    "attestedAt": "2026-03-22T15:55:00Z",
    "method": "Lender added to the transaction at the buyer's request"
  }],
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "roleRestricted",
    "pii": false,
    "roleRestrictions": ["Buyer's Conveyancer", "Seller's Conveyancer", "Estate Agent"]
  }],
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/v4/TransactionRole.json",
    "type": "JsonSchema"
  },
  "credentialStatus": {
    "id": "https://api.platform.example.com/status/role/list-001#41",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "41",
    "statusListCredential": "https://api.platform.example.com/status/role/list-001"
  }
}
```

**TransactionRoleCredential fields:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `participant` | DID string | Required | DID of the Person or Organisation holding the role |
| `role` | enum | Required | The v3 participant role enum: `Lender`, `Landlord`, `Tenant`, `Surveyor`, `Platform Support`, … |
| `transaction` | DID string | Required | Transaction scope |

### 3.7a OfferCredential

**Purpose:** Records a buyer's offer on a transaction. Buyers exist in the transaction only through Offers — this models reality: a buyer doesn't participate until they make an offer. It **embodies the Buyer role**. Its subject is the offer, which names every buyer who makes it: one, or joint buyers together ([01 §4.7](/specs/01-entity-graph/)).

**Subject ID:** `urn:pdtf:offer:{id}` — a generated URN for this offer.

**Issuer:** The buyer, under their own DID (§3.2.1): hosted by their account provider by default, or a `did:key` in a wallet they hold. The `issuer` MUST be one of `buyers`.

**Joint buyers.** One offer has one subject identifier, and each buyer issues their own OfferCredential about it:

- Each joint buyer's credential MUST have the same `credentialSubject`: the same `id`, the same `buyers` and the same terms.
- A buyer named in `buyers` MUST NOT be given the Buyer or Prospective Buyer role until they have issued an OfferCredential for that offer themselves. Otherwise one person could make another a buyer, with the access that role brings.
- Until every buyer named has issued one, the offer is incomplete, and a consumer MUST show it as such. Where the buyers' credentials state different terms, the consumer MUST surface the difference and MUST NOT choose between them.
- An offer stands or falls as a whole. When any buyer withdraws, that buyer's credential is revoked and the offer has ended for all of them. The others' credentials are then revoked too, and those who still want to buy make a new offer.

The cost is that a change of terms needs every buyer's signature. That is the position in the sale itself, where one joint buyer cannot raise the price for the other. A joint offer needs no binding between the buyers' wallets, because each credential is bound to one buyer.

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2"
  ],
  "type": ["VerifiableCredential", "OfferCredential"],
  "id": "urn:pdtf:vc:96b4604c-26f1-51f6-92e3-2dec2c11bedc",
  "issuer": "did:web:platform.example.com:people:9b3e6d20",
  "validFrom": "2026-03-20T09:30:00Z",
  "credentialSubject": {
    "id": "urn:pdtf:offer:c3d4e5f6-a7b8-4c9d-8e1f-2a3b4c5d6e7f",
    "buyers": ["did:web:platform.example.com:people:9b3e6d20"],
    "transaction": "did:web:platform.example.com:transactions:tx-789",
    "offerId": "o1",
    "amount": 450000,
    "currency": "GBP",
    "status": "Accepted",
    "conditions": [
      "Subject to survey",
      "Subject to mortgage"
    ],
    "buyerCircumstances": {
      "firstTimeBuyer": true,
      "requiresMortgage": "Yes",
      "dependentOnSale": false
    }
  },
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "roleRestricted",
    "pii": true,
    "roleRestrictions": ["Seller's Conveyancer", "Buyer's Conveyancer", "Estate Agent"]
  }],
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/v4/Offer.json",
    "type": "JsonSchema"
  },
  "credentialStatus": {
    "id": "https://api.platform.example.com/status/offers/list-001#2041",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "2041",
    "statusListCredential": "https://api.platform.example.com/status/offers/list-001"
  }
}
```

**OfferCredential fields:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `buyers` | DID string[] | Required | DIDs of the Persons or Organisations making the offer. At least one, no repeats |
| `transaction` | DID string | Required | The transaction this offer is for |
| `offerId` | string | Optional | The key of this offer in `Transaction.offers` |
| `amount` | number | Optional | Offer amount |
| `currency` | string | Optional | ISO 4217 currency code |
| `status` | enum | Optional | `Pending`, `Accepted`, `Withdrawn`, `Rejected`, `Note of Interest` |
| `conditions` | string[] | Optional | Free-text conditions |
| `inclusions` | string[] | Optional | Items included in the offer |
| `exclusions` | string[] | Optional | Items excluded from the offer |
| `buyerCircumstances` | object | Optional | First-time buyer, chain status, mortgage requirement |

### 3.8 TransactionCredential

**Purpose:** Records transaction metadata — status, milestones, financial context, chain information. The Transaction is the root of the entity graph.

**Subject ID:** `did:web:{host}:transactions:{id}` — the transaction's own DID.

**Issuer:** The transaction's orchestrator, which hosts the Transaction DID ([00 §6.6](/specs/00-architecture-overview/)).

*Note: The `saleContext` fields were previously part of the monolithic v1 `ownership` object and have been decomposed per Q7.1.*

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2"
  ],
  "type": ["VerifiableCredential", "TransactionCredential"],
  "id": "urn:pdtf:vc:515011e5-be0d-5161-8b77-875f88416afb",
  "issuer": "did:web:platform.example.com",
  "validFrom": "2026-03-10T12:00:00Z",
  "credentialSubject": {
    "id": "did:web:platform.example.com:transactions:tx-789",
    "status": "For sale",
    "milestones": {
      "listed": { "completed": "2026-03-01T00:00:00Z" }
    },
    "saleContext": {
      "numberOfSellers": 1,
      "numberOfNonUkResidentSellers": 0,
      "outstandingMortgage": "Yes",
      "existingLender": "Nationwide",
      "hasHelpToBuyEquityLoan": "No",
      "isLimitedCompanySale": "No"
    },
    "property": "urn:pdtf:uprn:100023456789",
    "titlesToBeSold": ["urn:pdtf:titleNumber:AB12345"],
    "participants": [
      { "participant": "did:web:platform.example.com:people:4f7a2c91", "participantId": "s1" },
      { "participant": "did:web:platform.example.com:people:9b3e6d20", "participantId": "b1" },
      { "participant": "did:web:platform.example.com:people:e18a5b37", "participantId": "c1", "organisation": "Smith & Co Law", "organisationReference": "SC/2026/118" }
    ]
  },
  "evidence": [{
    "type": "UserAttestation",
    "source": "did:web:platform.example.com:people:4f7a2c91",
    "attestedAt": "2026-03-10T11:58:00Z",
    "method": "Transaction created and sale context completed by the seller"
  }],
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "roleRestricted",
    "pii": false,
    "roleRestrictions": ["Seller's Conveyancer", "Buyer's Conveyancer", "Estate Agent"]
  }],
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/v4/Transaction.json",
    "type": "JsonSchema"
  },
  "credentialStatus": {
    "id": "https://api.platform.example.com/status/transactions/list-001#5567",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "5567",
    "statusListCredential": "https://api.platform.example.com/status/transactions/list-001"
  }
}
```

---

### 3.9 IdentityBindingCredential

:::caution[Working assumption: provisional, consultation Q-WALLET-BINDING and Q-OTHER-FORMATS]
The binding mechanisms are stated in §15.3. This section defines the credential that the third of them uses.
:::

**Purpose:** Records an account provider's assertion that the person it knows by a PDTF DID is the person identified by an identity credential in another format, such as an ISO/IEC 18013-5 mobile driving licence or an identity credential from a certified digital verification service. The issuer makes the assertion because it holds that person's account and procured the identity check for them.

**Subject ID:** The Person's DID, normally the `did:web` the account provider hosts for them (§3.2.1).

**Issuer:** The account provider holding the person's account: the platform that hosts the person's DID, holds its key ([06 §10](/specs/06-key-management/)) and signs the person's assertions under §3.2.1. It holds the `account-provider` Trust Mark, and its `pdtf_authority.identity_verification` states the identity checks it performs ([04 §8.3](/specs/04-openid-federation/)). The credential carries the `account_provider` trust level.

**What it does not carry:** the identity attributes themselves. The credential names the identity credential's type, format and issuer, gives a reference to it, and lists which attributes were matched, by name only. A verifier that needs a name or date of birth requests the identity credential, or relies on the binding and its evidence where its own obligations allow.

**Fields of `credentialSubject.boundIdentity`:**

| Field | Required | Description |
|---|---|---|
| `credentialType` | Required | The identity credential's type: an mdoc doctype (`org.iso.18013.5.1.mDL`), an SD-JWT VC `vct`, or a W3C credential type |
| `format` | Required | `mso_mdoc`, `dc+sd-jwt`, `vc+jwt` or `ldp_vc` |
| `issuer` | Required | The identity credential's issuer, as that format identifies it: the subject of the issuing authority's certificate for an mdoc, or the issuer identifier for SD-JWT VC and W3C credentials |
| `reference` | Required | A digest of the issuer-signed part of the credential as verified (for an mdoc, the Mobile Security Object), as a `sha-256:` value, or the credential's own identifier where it has one. Lets the issuer, and a verifier later shown the same credential instance, confirm the match. It is not computed over document numbers or other low-entropy personal data |
| `basis` | Required | Why the issuer asserts the binding. `procuredCheck`: the issuer initiated the identity check for the account holding this DID and received the verified result in that session. `presentedTogether`: the identity credential and a proof of control of this DID arrived in one presentation (§15.3, mechanism 1) |
| `matchedAttributes` | Optional | Names of the attributes matched against the person's account, such as `family_name`, `given_name` and `birth_date`. Names only, never values |
| `validUntil` | Optional | The identity credential's own expiry, where known. The binding credential's `validUntil` is no later than this |

**Evidence:** at least one `IdentityCheck` item (§6.4) recording who verified the identity credential, under which trust framework and at what assurance level.

**Revocation and validity.** The issuer revokes the credential if the account is compromised, if the person's DID changes (a new DID needs a new binding), if it learns the identity credential has been revoked, or if the person disputes the binding. `validUntil` is set no later than the identity credential's expiry, and may be shorter where a relying framework expects identity checks to be refreshed.

**Costs, stated first.** The binding is an issuer's assertion, not a cryptographic link. It is as strong as the account provider's account security and onboarding procedures, and it concentrates trust in the account provider: a compromised or careless issuer could bind the wrong person. The `account-provider` Trust Mark, the `IdentityCheck` evidence, revocation and the issuer's audit trail are the mitigations. Whether a relying party may rely on an identity check another organisation procured, for its own anti-money-laundering obligations, is a regulatory question this credential does not answer.

**Why it is needed.** The other two mechanisms in §15.3 need the identity credential to be presented again, alongside the PDTF credentials, every time. The binding credential records the result once, so that:

- a combined presentation can come from two wallets, the identity credential from the person's device and the PDTF credentials from a custodial cloud wallet, without the device being present at every later check;
- identity verified at onboarding can be relied on later, asynchronously, by parties who never saw the identity credential;
- identity can be reused across transactions ([03 §10.5](/specs/03-did-methods/)) without re-issuing identity data as a PDTF credential.

**Example** (the credential document; secured as `vc+jwt` per §9):

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2"
  ],
  "id": "urn:pdtf:vc:5b0e7c2a-41d9-4f3e-9a8b-6c1d2e3f4a5b",
  "type": ["VerifiableCredential", "IdentityBindingCredential"],
  "issuer": "did:web:platform.example.com",
  "validFrom": "2026-11-18T09:42:00Z",
  "validUntil": "2027-11-18T09:42:00Z",
  "credentialSubject": {
    "id": "did:web:platform.example.com:people:4f7a2c91",
    "boundIdentity": {
      "credentialType": "org.iso.18013.5.1.mDL",
      "format": "mso_mdoc",
      "issuer": "C=GB, CN=Example Driving Licence IACA",
      "reference": "sha-256:Xq2v9cM1bQ7pY4tL0eR8wZ3kN6hJ5gF2dS1aP9oI7uE",
      "basis": "procuredCheck",
      "matchedAttributes": ["family_name", "given_name", "birth_date"]
    }
  },
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/v4/IdentityBinding.json",
    "type": "JsonSchema"
  },
  "evidence": [{
    "type": "IdentityCheck",
    "source": "did:web:verifier.example.org",
    "verifiedAt": "2026-11-18T09:41:37Z",
    "method": "Mobile driving licence presented to a certified digital verification service",
    "trustFramework": "UK digital identity and attributes trust framework",
    "assuranceLevel": "GPG 45 medium confidence",
    "checkReference": "chk-20261118-77f3"
  }],
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "roleRestricted",
    "pii": true,
    "roleRestrictions": ["Seller's Conveyancer", "Buyer's Conveyancer"]
  }],
  "credentialStatus": {
    "id": "https://api.platform.example.com/status/identity/list-003#882",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "882",
    "statusListCredential": "https://api.platform.example.com/status/identity/list-003"
  }
}
```

In state assembly the credential contributes an entry to the Person's identity bindings. It asserts no other Person facts. The `IdentityBinding` schema named in `credentialSchema` is not yet in the published entity schemas.

### 3.10 PersonCredential

:::caution[Proposed]
This section is a proposal in this draft. It answers §13.3 question 12.
:::

**Purpose:** Carries attributes of a person, or the results of checks made of them. It comes in two kinds, told apart by who issues it:

| Kind | Issuer | What it carries | Standing |
|---|---|---|---|
| **Self-asserted** | The person, under their own DID (§3.2.1) | Their own details: name, date of birth, contact details, home address | Unproven, until a check confirms it |
| **Check** | The provider of the check, or a proxy for it | How each part of the check came out, and which of the person's details it confirmed | As good as the provider, and the standard named in its evidence |

A person's name and address are attributes of the Person entity ([01 §4.4](/specs/01-entity-graph/)), and the person is the first source for them, as a seller is for the answers on a property information form. A check does not replace that statement. It is a second credential about the same subject.

**Credential subject shape:** The response format of the instrument it answers (§4.4): a form of personal details, or a check.

**Subject ID:** The Person's DID, normally the `did:web` the account provider hosts for them (§3.2.1). In a self-asserted credential the issuer and the subject are the same DID, and that is how a verifier recognises one.

**Rules.**

1. A verifier MUST NOT present a self-asserted detail as verified unless a check credential it accepts confirms that detail.
2. A check credential names the details it confirmed by kind, such as name or date of birth, and SHOULD NOT repeat their values. The details are then held once, and shared only with those who need them.
3. A confirmation covers what the person had stated when the check was made. A detail stated later is unproven until it is checked. The check's evidence SHOULD identify the statement it was made against, by the credential's `id`.
4. No personal detail goes in an identifier or a DID document (§3.2.1).

**How a person joins a sale.** A PersonCredential names no Transaction, because a person exists apart from any one sale. The person joins it through a relationship: a SellerCapacityCredential for a seller (§3.4), an OfferCredential for a buyer (§3.7a), a GiftCredential for a donor (§3.6), a RepresentationCredential or TransactionRoleCredential for anyone else. When a relying party asks for a transaction's credentials, the set is found by following those relationships from the Transaction to its people, its property and its titles.

**What the relying party may read bounds what it reaches.** Each credential on the way is subject to its own access policy (§7.5). A relationship the requester may not read is not followed, and reaching a person does not open the credentials about them. The conveyancer for the buyer can follow the seller's capacity to the seller, and still not see the seller's date of birth or their checks.

**Classification.** Both kinds are personal data (`pii: true`) and SHOULD be `roleRestricted`. The results of a check SHOULD go only to the estate agent and to the conveyancer on the person's own side. The result of screening SHOULD NOT be shown to the person without advice, because telling them of a suspicion can be an offence.

**Difference from the IdentityBindingCredential (§3.9).** That credential says that a DID and an identity credential in another format belong to one person, and its issuer is the account provider. A check credential says how a check came out, and its issuer is whoever made the check. One check can give rise to both.

**Screening.** Screening a person against sanctions and similar lists is a different kind of check from identity. An identity check finds facts that stay true. A screening result is true only when it is made. A screening result MUST therefore be its own credential, apart from the identity check, and MUST state when the lists were screened and carry a short `validUntil`. A provider's conclusion on a person's money-laundering status is a report made out to one firm (§7.8.2).

**Source of funds.** A source-of-funds check is a check credential about the person whose funds were checked. It carries what was found and no overall verdict, which belongs to the regulated firm that reads it. A provider that is asked for its own conclusion gives it in a separate source-of-funds report, made out to one firm for one purchase (§7.8.2). What the person says about their own funds is a self-asserted credential, answered to an instrument of its own.

**Not settled.** An amount of money to be shown belongs to one purchase, and a person can be in two sales at once. Following relationships from one sale could reach a source-of-funds check made for another. A source-of-funds report names its purchase in `relianceFor` (§7.8.2), so the question is open only for the shared findings. Until it is settled, a holder SHOULD share such a check only in the sale it was made for.

**Costs, stated first.** Personal details enter the credential set, where earlier drafts kept them out, so they have to be protected at every step. A reader needs two credentials to know that a name is confirmed. A person who changes their details needs a new check.

---

## 4. Credential Subject

### 4.1 Subject Identification

The `credentialSubject.id` field identifies the entity the credential makes assertions about. It MUST be present and MUST use the PDTF identifier scheme:

| Credential Type | Subject ID Format | Example |
|----------------|-------------------|---------|
| PropertyCredential | `urn:pdtf:uprn:{uprn}` | `urn:pdtf:uprn:100023456789` |
| TitleCredential | `urn:pdtf:titleNumber:{n}`, or `urn:pdtf:unregisteredTitle:{id}` for unregistered land | `urn:pdtf:titleNumber:AB12345` |
| SellerCapacityCredential | `urn:pdtf:capacity:{id}` | `urn:pdtf:capacity:7c9e6679-7425-40de-944b-e07fc1f90ae7` |
| OfferCredential | `urn:pdtf:offer:{id}` | `urn:pdtf:offer:c3d4e5f6-a7b8-4c9d-8e1f-2a3b4c5d6e7f` |
| GiftCredential | `urn:pdtf:gift:{id}` | `urn:pdtf:gift:b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e` |
| RepresentationCredential | `urn:pdtf:representation:{id}` | `urn:pdtf:representation:a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d` |
| TransactionRoleCredential | `urn:pdtf:role:{id}` | `urn:pdtf:role:d4e5f6a7-b8c9-4d0e-9f2a-3b4c5d6e7f8a` |
| PropertyTitleLinkCredential | `urn:pdtf:propertyTitleLink:{id}` | `urn:pdtf:propertyTitleLink:e5f6a7b8-c9d0-4e1f-8a2b-3c4d5e6f7a8b` |
| TransactionCredential | `did:web:{host}:transactions:{id}` | `did:web:platform.example.com:transactions:tx-789` |
| IdentityBindingCredential | the Person's DID | `did:web:platform.example.com:people:4f7a2c91` |
| PersonCredential | the Person's DID | `did:web:platform.example.com:people:4f7a2c91` |

### 4.2 One Response, Not the Whole Picture

A credential says what one source or person said, and nothing about the rest. An EPC carries the answers on the certificate. A flood search carries the results of the search. Neither holds a place for the other, and neither issuer needs to know that the other exists.

The full picture of a property is never issued. Whoever needs it composes it, from the facts every response states (§5, [07](/specs/07-state-assembly/)). The v4 entity schemas describe that composed view ([19 §2.3](/specs/19-instruments/)).

### 4.3 Subject and Entity Relationship

The `credentialSubject.id` connects the credential to the entity graph:

```
                   ┌─────────────────────────────┐
                   │ PropertyCredential (EPC)     │
                   │ credentialSubject.id:         │
                   │   urn:pdtf:uprn:10002345...  │──┐
                   └─────────────────────────────┘  │
                                                     │  same entity
                   ┌─────────────────────────────┐  │
                   │ PropertyCredential (flood)   │  │
                   │ credentialSubject.id:         │──┤
                   │   urn:pdtf:uprn:10002345...  │  │
                   └─────────────────────────────┘  │
                                                     │
                   ┌─────────────────────────────┐  │
                   │ Entity Graph                 │  │
                   │  properties:                 │  │
                   │    "urn:pdtf:uprn:10002345": │◄─┘
                   │      { merged state }        │
                   └─────────────────────────────┘
```

Several credentials with the same `credentialSubject.id` are about the same entity. State assembly derives the facts each one states and composes them. How two that state the same fact are compared is in [07 §7](/specs/07-state-assembly/).

### 4.4 Instrument Responses

:::caution[Working assumption: provisional, consultation Q-GROUNDING]
This is the single statement of how a credential carries the answers to a form or the contents of a source record. Other sub-specs ([04 §6.1](/specs/04-openid-federation/), [07 §3.6](/specs/07-state-assembly/)) defer to it. What an instrument is, what its publisher provides and how it changes are in [19](/specs/19-instruments/).
:::

An **instrument** is one edition of a form, or one kind of certificate, register entry, search or report, described in its own words: its questions, its answer options and which answers open which questions. The 6th edition of a property information form is an instrument; so is an energy performance certificate. A **response** is the answers to one instrument about identified entities.

Forms and sources ask different things in similar words. "Has the property ever flooded?" and "has it flooded in the last five years?" are different questions, and a "No" to one is not a "No" to the other. Writing both answers to one path on the Property entity loses that difference. A response keeps the question that was asked, as the record of what the person answering was shown. The published grounding (§10.3) gives the **definitive meaning** of each answer: the PDTF terms it states as facts.

**The credential type does not change (D4).** The type follows the entity, and the instrument is the schema. An EPC is a `PropertyCredential` about a UPRN whose `credentialSchema` is the EPC instrument's. There is no credential type per instrument, and none for instruments in general.

**Shape.** The `credentialSubject` of an instrument response holds:

| Field | Required | Description |
|---|---|---|
| `id` | Required | The main entity the response is about, by its PDTF identifier (§4.1) |
| `profile` | Conditional | The modules selected, where the instrument is a bank of optional modules |
| The instrument's own names | Required, at least one | The answers, as given, under readable names set by the instrument's schema. Where the instrument has sections, each section covered is one object holding its answers. A part answered several times, such as once for each title, is an array of rows (below) |

Nothing else is added. `credentialSchema` names the instrument, so the subject does not repeat it. The sections present are the sections covered: one that is absent is outside the credential, and one that is present but empty was covered and left unanswered.

**Rows.** Each row of a repeating part is an object holding an `id`, unique within that part of the response, and its answers by name. Where each row is about an entity of its own, the row MAY carry `bindings`, giving that entity's identifier: which title an ownership is about is an answer in its own right, and nothing else in the credential holds it.

**Readable names.** A person or an agent can read a response without looking up question numbers: `"hasBeenFlooded": "No"`, not `"8.1": "No"`. The instrument's schema gives each name its question's wording, its answer options and, where the form has one, the form's own reference for the question. What each name means is published as well, in plain English (below).

**Rules.**

1. **One main entity.** Each instrument declares the role of its main entity. The credential's type MUST be the type for that entity, and `credentialSubject.id` MUST identify it. An instrument that is answered once for each title has the title as its main entity, so that each response says which title it is about.
2. **Other entities are not named, except by a row.** A form about the property can also ask about the sale or the seller. The grounding says which entity each answer is about, and whoever composes the response identifies that entity from the transaction it belongs to ([07 §3.6](/specs/07-state-assembly/)). A reader holding only the credential knows the main entity, any entity a row names, and no other.
3. **An answer never proves a relationship.** Roles, offers, gifts, representation and the transaction itself are always asserted by their own credentials (§3.4–§3.8). There is one provisional allowance. Where a seller has no SellerCapacityCredential (§3.4) yet, their answer about the capacity in which they sell MAY be read as a **declared capacity**: what that person said, marked as unproven. It does not stand in for the credential, confers no role or access, and gives way to the credential once one is issued ([07 §3.6](/specs/07-state-assembly/) rule 8). A reader MUST NOT present it as verified.
4. **Answers are as given.** The issuer MUST NOT reword, infer or fill in an answer. A value the issuer worked out from the source is not an answer. An answer the instrument's own routing does not ask MUST NOT be included.
5. **Facts are derived, not issued.** Anyone holding the response and the published grounding derives the same facts about the main entity. An issuer does not issue those facts again as a second credential. An answer that states no term, such as free text explaining another answer, is kept and asserts no fact. The grounding says why (below).
6. **Whole or by section.** An issuer MAY issue a response as one credential or one per section, as [00 §14.1 Q1.2](/specs/00-architecture-overview/) allows for any form. Sections of different confidentiality SHOULD be separate credentials, because `termsOfUse` applies to the whole credential (§7).
7. **Several responses to one instrument.** A transaction can hold many: one for each title, or each certificate. Each is its own credential. They are told apart by their main entity and by their content, never by position.
8. **Each response stands alone.** Its meaning and validity MUST NOT depend on an earlier response. A changed answer is issued as a new response, and which answers are current is worked out when state is composed ([07 §3.6](/specs/07-state-assembly/)). Where an earlier credential should no longer be accepted, its issuer revokes it ([14 §16.1](/specs/14-credential-revocation/)).

**Every data credential is one (D39).** A `PropertyCredential`, `TitleCredential` or `PersonCredential` MUST be an instrument response. A source that no published instrument describes publishes one ([19 §7](/specs/19-instruments/)). The other credential types answer no instrument ([19 §2.2](/specs/19-instruments/)).

**The response names its instrument through its schema.** `credentialSchema` names a numbered, immutable response format of one instrument ([19 §8.2](/specs/19-instruments/)), apart from the grounding, so that a change to the grounding never changes a schema a signed credential has pinned (§10.7).

**The instrument's context carries the names.** An instrument response MUST list its instrument's context after the PDTF context (§10.1). That context maps each section and answer name to its identifier, with each section's names scoped to that section. JSON-LD processing therefore keeps every answer and leads to its definition. A reader using plain JSON needs no context and finds the same names in the instrument's schema.

**What each answer means** is published by the instrument: a mapping to the terms it states, which is the definitive meaning, and a plain-English definition of the question ([19 §6](/specs/19-instruments/)).

**Examples.** §3.2 shows an energy performance certificate and a seller's form, and §3.3 a title register. In the first, the certificate's number and registration date identify the record, so they are in `evidence` (§6.4.1) and not among the answers. The names used are those of the draft instruments ([19 §3](/specs/19-instruments/)).

**Costs, stated first.** An answer about an entity other than the subject can be joined to that entity only by a reader that knows the transaction. The other costs, of writing and keeping up an instrument for every source, are in [19 §10](/specs/19-instruments/).

---

## 5. Claims Representation

This section is about composing facts, not issuing them. An issuer signs a response (§4.4). A composer derives the facts it states and writes each to its path in the entity schema ([07 §3.6](/specs/07-state-assembly/)), which gives a sparse object: the part of the entity that this response speaks to. The objects below are those. The credentials that answer no instrument ([19 §2.2](/specs/19-instruments/)) are issued in the shape of their entity and go through the same steps.

### 5.1 From REPLACE to MERGE + Prune

**Decision D5 — decided December 2026 (§5.7).**

The current PDTF v1 system uses `pathKey:value` pairs with REPLACE semantics:

```json
[
  { "claimPath": "/propertyPack/heating/heatingSystem/heatingType", "claimValue": "Central heating" },
  { "claimPath": "/propertyPack/heating/heatingSystem/centralHeatingDetails/fuelType", "claimValue": "Mains gas" },
  { "claimPath": "/propertyPack/heating/heatingSystem/centralHeatingDetails/boilerType", "claimValue": "Combination boiler" }
]
```

PDTF 2.0 replaces this with **sparse objects** using **MERGE semantics** and **dependency pruning**.

### 5.2 MERGE Semantics

When assembling state from multiple credentials, claims are merged using deep-merge:

```
State = {}
For each credential (ordered by validFrom, ascending):
  State = deepMerge(State, factsOf(credential))
```

Deep merge rules:
- **Object + Object** → recursive merge (keys from both; a conflicting key is resolved as [07 §7](/specs/07-state-assembly/) states)
- **Primitive + Primitive** → later value wins
- **Array + Array** → later array replaces entirely (arrays are not element-merged)
- **Any + undefined** → existing value preserved
- **undefined + Any** → new value applied

This means a newer credential can update some facts without re-stating the entity. The facts of a new energy performance certificate land under `energyEfficiency` and leave the seller's facts about `heating` alone.

Before any of this, the responses one issuer has given to one instrument are combined by section: a later response replaces each section it covers, whole, and the facts are derived from the result ([07 §3.6](/specs/07-state-assembly/)).

### 5.3 Dependency Pruning

MERGE alone isn't sufficient. Consider this scenario:

**Step 1:** The seller answers about the heating system, and the facts give:

```json
{
  "heating": {
    "heatingSystem": {
      "heatingType": "Central heating",
      "centralHeatingDetails": {
        "fuelType": "Mains gas",
        "boilerType": "Combination boiler",
        "boilerAge": "5-10 years"
      }
    }
  }
}
```

**Step 2:** A later answer, from someone else, says the property has no heating:

```json
{
  "heating": {
    "heatingSystem": {
      "heatingType": "None"
    }
  }
}
```

**After MERGE (without pruning):**

```json
{
  "heating": {
    "heatingSystem": {
      "heatingType": "None",
      "centralHeatingDetails": {
        "fuelType": "Mains gas",
        "boilerType": "Combination boiler",
        "boilerAge": "5-10 years"
      }
    }
  }
}
```

**Problem:** `heatingType` is "None" but `centralHeatingDetails` still exists from the earlier credential. The state is internally inconsistent.

**Dependency pruning** resolves this. After MERGE, a pruning pass inspects the schema's discriminator/conditional logic:

1. The schema defines `centralHeatingDetails` as conditional on `heatingType` being `"Central heating"` (via JSON Schema `oneOf` / `if-then-else`).
2. Since `heatingType` is now `"None"`, the pruning pass strips `centralHeatingDetails` from the assembled state.

**After MERGE + Prune:**

```json
{
  "heating": {
    "heatingSystem": {
      "heatingType": "None"
    }
  }
}
```

The state is now consistent.

### 5.4 Pruning Rules

Dependency pruning operates on the entity schema:

1. **oneOf discriminators** — When a discriminator field changes, prune branches that are no longer valid. The `heatingType` → `centralHeatingDetails` case above.

2. **if-then-else conditionals** — When the `if` condition is no longer met, prune fields defined only in the `then` block.

3. **enum-gated sections** — When an enum value changes and a section is only valid for the previous value, prune that section.

4. **Explicit dependencies** — The PDTF schema MAY annotate fields with a `x-pdtf-dependsOn` extension keyword to express dependencies not captured by JSON Schema conditional constructs.

**Implementation:** The pruning pass is implemented in the reference state assembly library (see 07 — State Assembly). It walks the schema tree, evaluates each conditional, and strips paths that fail their conditions.

### 5.5 Pruning and the Old Credential

An important subtlety: after pruning removes `centralHeatingDetails`, the original credential that asserted those details is not modified or revoked. The credential is still valid — it accurately records what the seller attested at that point in time. Pruning operates on **assembled state**, not on individual credentials.

The old credential's `centralHeatingDetails` data is simply no longer included in the assembled state because the newer credential's `heatingType: "None"` makes it irrelevant per the schema.

If the seller later changes back to `heatingType: "Central heating"`, the old `centralHeatingDetails` data could theoretically re-emerge from the earlier credential. Whether to allow this or require fresh attestation is an implementation decision for the state assembly layer.

### 5.6 Design Constraint: Issuers Are Stateless

Issuers assert what they know at the time of issuance. They have no visibility of the current assembled state and no obligation to know what other credentials exist. This means:

- An issuer whose response says there is no heating does not know that an earlier credential described the boiler
- Issuers cannot and should not be expected to explicitly clear dependent paths
- Pruning of schema-dependent paths (e.g., removing `centralHeatingDetails` when `heatingType` changes to `None`) is necessarily a **state assembly concern**, not an issuance concern
- The schema's existing `if/then/else` and `oneOf` discriminators define the dependency rules; the assembler applies them

This constraint decided the merge semantics (§5.7). Section-level REPLACE would avoid the pruning question (the issuer replaces the whole subtree), but only by requiring issuers to know path boundaries. Incremental MERGE puts the work on the assembler, which understands schema dependencies and prunes accordingly ([07 §6.10](/specs/07-state-assembly/)).

**Why this matters per credential type:**

- **Source credentials** (EPC, title register, searches): these issuers give the whole record every time, so under MERGE the later response overrides every fact it states.
- **Seller-attested credentials** (TA6, TA7, fixtures & fittings): Incremental MERGE is necessary because data arrives piecemeal as the seller fills in forms over time. A seller answering the services section doesn't re-submit the entire form. Issuing section by section amplifies this need — see Q1.2.

**The questions this raised, and their answers (§5.7):**

1. Should pruning happen at all? Yes. Letting contradictory data coexist leaves every consumer to interpret the discriminators itself.
2. Where are the dependency rules defined? In the entity schema's existing `if/then/else` and `oneOf` discriminators.
3. What is the assembler's obligation? It MUST prune, and MUST list the pruned credentials in the provenance.

### 5.7 Decision

**D5 status: ✅ Decided (December 2026; 00 Q1.1)**

MERGE with schema-driven dependency pruning. Credentials are sparse objects deep-merged per entity; after merging, the composer MUST remove every branch that the entity schema's `if/then/else` and `oneOf` discriminators make inapplicable. Pruning changes the composed view only: the pruned credentials remain valid and are listed in the provenance. Section-level REPLACE is not adopted, because it requires each issuer to know the path boundaries of data it did not issue, and seller-attested data arrives piecemeal.

The cost falls on the composer, which must read the schema's discriminators. The reference composer implements it ([07 §6](/specs/07-state-assembly/)), so an implementer can reuse it rather than rebuild it.

**Alternative considered.** **Full-object REPLACE at the section level**, in which each credential replaces the entire top-level path it touches (a credential asserting `heating` replaces the whole `heating` subtree), is simpler to compose but loses fine-grained merging, and a hybrid of the two needs a rule for which credential types use which strategy. Evidence that composers cannot implement pruning reliably would reopen the decision.

---

## 6. Evidence Model

### 6.1 Simplified from OIDC

**Decision D6:** The current OIDC-derived evidence schema is deeply nested and over-specified for actual usage patterns. PDTF 2.0 simplifies evidence to four types that reflect how property data is actually sourced.

**When evidence is required.** Evidence records how an issuer obtained claims it did not originate. It is therefore required whenever the issuer is not itself the source of the claims, and optional when it is:

- **The issuer is the source.** A primary source signing claims from its own records, such as the land registry signing a title it registers, MAY omit `evidence`. Its signature, and its `root_issuer` trust level ([04 §8](/specs/04-openid-federation/)), are the provenance. The same holds for a person's statement issued under the person's own DID (§3.2.1), whoever holds the key: it MAY carry a `UserAttestation` naming the issuer as `source`, to record the method.
- **The issuer passes on someone else's claims.** The credential MUST carry at least one evidence item saying where and how the claims were obtained. This covers an adapter issuing for a source (`ElectronicRecord`, `DocumentExtraction`), an account provider issuing under its own DID on the strength of what a person told it (`UserAttestation`, as on SellerCapacity), and checks performed by a professional or a verification service (`ProfessionalVerification`, `IdentityCheck`). What identifies a person's statement as an assertion is its issuer, not its evidence ([04 §6.5, §8.4](/specs/04-openid-federation/)).

Evidence is machine-readable: its `source` is a hostname or a DID, not a person's name. A source document (§6.6), such as a PDF of the register, is never required. A signed credential from the source does not need one to be trusted.

Evidence applies to the credential as a whole, not to individual fields. Where parts of the data were obtained differently, for example some fetched from a register and some declared by the seller, the issuer MUST put them in separate credentials, each with its own evidence. This follows the same rule as confidentiality classes (00 Q1.2): a credential is the unit of evidence, of access policy and of revocation. Status list credentials (§8) are exempt. This resolves §13.1 Q4.

The current v1 evidence model inherits from OpenID Connect's `verification.evidence[]` structure, which was designed for identity verification (vouching, documents, electronic records). Property data sourcing has different patterns — API fetches, PDF extraction, seller forms, professional checks — and needs a simpler model that captures provenance without the OIDC baggage.

### 6.2 Evidence Types

| Type | Description | Key Fields | When Used |
|------|-------------|-----------|-----------|
| `ElectronicRecord` | Data retrieved from an authoritative API | `source`, `retrievedAt`, `method` | EPC API, HMLR OC1, EA flood API, LLC API |
| `DocumentExtraction` | Data extracted from a document (PDF, scan, etc.) | `source`, `extractedAt`, `method`, `documentHash` | Title deeds PDF, search result documents, lease documents |
| `UserAttestation` | Data declared by a user (seller, buyer) | `source`, `attestedAt`, `method` | BASPI form, TA6/TA7/TA10, fixtures & fittings form |
| `ProfessionalVerification` | Data verified by a professional (conveyancer, surveyor) | `source`, `verifiedAt`, `method`, `professionalRole` | Conveyancer title review, surveyor inspection |
| `IdentityCheck` | A person's identity verified from an identity credential or document by a digital verification service | `source`, `verifiedAt`, `method`, `trustFramework`, `assuranceLevel` | Evidence on an `IdentityBindingCredential` (§3.9), or on a PersonCredential that carries a check (§3.10) |
| `CredentialReference` | Another PDTF credential that this one rests on | `source`, `credentialId`, `credentialDigest`, `statusCheckedAt` | A reliance credential, naming the shared findings behind it (§7.8.2) |

### 6.3 Common Fields

All evidence types share:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | string | Required | One of: `ElectronicRecord`, `DocumentExtraction`, `UserAttestation`, `ProfessionalVerification`, `IdentityCheck`, `CredentialReference` |
| `source` | string | Required | Origin of the evidence — API hostname, person DID, or document reference |
| `method` | string | Optional | How the evidence was obtained (e.g. "API", "PDF extraction", "Form completion") |

### 6.4 Type-Specific Fields

**ElectronicRecord:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `retrievedAt` | ISO datetime | Required | When the API call was made |
| `apiEndpoint` | string | Optional | Specific API endpoint called |
| `requestId` | string | Optional | API request identifier for audit trail |
| `sourceAsOf` | ISO datetime | Recommended | The date the source states its data is current to, where it states one ([14 §16.2](/specs/14-credential-revocation/)) |
| `documentType` | string | Optional | Where the record is itself a report, its kind, as a stable code (§6.4.1) |
| `documentIssuer` | object | Optional | Where the record is itself a report, who produced it (§6.4.1) |
| `documentReference` | string | Optional | The producer's own reference for the record (§6.4.1) |
| `datasets` | object[] | Optional | The datasets the record was produced from, each with its release (§6.4.1) |

```json
{
  "type": "ElectronicRecord",
  "source": "get-energy-performance-data.communities.gov.uk",
  "retrievedAt": "2026-03-24T09:58:00Z",
  "method": "API",
  "apiEndpoint": "/api/v4/domestic/certificate/1234-5678-9012-3456-7890"
}
```

**DocumentExtraction:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `extractedAt` | ISO datetime | Required | When extraction was performed |
| `documentHash` | string | Optional | SHA-256 hash of the source document |
| `documentType` | string | Optional | The kind of document, as a stable code (§6.4.1), for example `titleRegister` or `environmentalSearch` |
| `documentIssuer` | object | Optional | Who produced the document (§6.4.1) |
| `documentReference` | string | Optional | The producer's own reference for the document, as printed on it (§6.4.1) |
| `datasets` | object[] | Optional | The datasets the document was produced from, each with its release (§6.4.1) |
| `pageRange` | string | Optional | Pages from which data was extracted |
| `asWritten` | object[] | Optional | The document's own words, where they did not fit the answer they were written under (§6.4.2) |
| `sourceAsOf` | ISO datetime | Recommended | The date the document states its data is current to, such as a search's date ([14 §16.2](/specs/14-credential-revocation/)) |

```json
{
  "type": "DocumentExtraction",
  "source": "HMLR Official Copy (Title Register)",
  "extractedAt": "2026-03-24T10:15:00Z",
  "method": "PDF extraction — structured data parser",
  "documentHash": "sha256:a3f2b8c9d1e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0",
  "documentType": "titleRegister"
}
```

**UserAttestation:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `attestedAt` | ISO datetime | Required | When the user made the declaration |
| `formType` | string | Optional | The form used (e.g. "BASPI", "TA6", "TA7") |
| `questionRef` | string | Optional | Specific question reference (e.g. "TA6.7.1") |

```json
{
  "type": "UserAttestation",
  "source": "did:web:platform.example.com:people:4f7a2c91",
  "attestedAt": "2026-03-20T14:30:00Z",
  "method": "BASPI form completion",
  "formType": "BASPI",
  "questionRef": "BASPI.3.2"
}
```

**ProfessionalVerification:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `verifiedAt` | ISO datetime | Required | When verification was performed |
| `professionalRole` | string | Required | Role of the verifier (e.g. "Conveyancer", "Surveyor") |
| `firmDid` | string | Optional | DID of the professional's firm |
| `notes` | string | Optional | Verification notes |

```json
{
  "type": "ProfessionalVerification",
  "source": "did:web:smithandco.law",
  "verifiedAt": "2026-03-24T11:00:00Z",
  "method": "Title review — proprietorship cross-reference",
  "professionalRole": "Conveyancer",
  "firmDid": "did:web:smithandco.law"
}
```

**IdentityCheck:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `verifiedAt` | ISO datetime | Required | When the identity credential or document was verified |
| `source` | string | Required | DID or registered identifier of the service that performed the verification |
| `trustFramework` | string | Optional | The framework under which that service is certified |
| `assuranceLevel` | string | Optional | The assurance level reached, in that framework's terms |
| `checkReference` | string | Optional | The verifying service's reference for the check, for audit |

The issuer of the credential, which procured the check, is the credential's `issuer`; `source` is the service that verified the identity, which may be the same organisation.

**CredentialReference:**

Another PDTF credential that this one rests on, such as the findings behind a report (§7.8.2).

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `source` | string | Required | DID of the issuer of the credential referred to |
| `credentialId` | string | Required | Its `id` |
| `credentialDigest` | string | Required | SHA-256 hash of its `vc+jwt` compact serialisation exactly as issued, as `sha256:{hex}` |
| `statusCheckedAt` | ISO datetime | Required | When the issuer last confirmed that it was unrevoked |

The reference tells a reader exactly which credential was used. It gives no access to it: that credential's own `termsOfUse` still apply.

#### 6.4.1 The Document Behind the Evidence

Three different parties can stand behind one fact taken from a report, and evidence keeps them apart:

- the credential's `issuer`, which signs the credential and answers for it;
- the evidence's `source`, where the issuer obtained the data: an API host, or a document reference in the issuer's own records;
- the producer of the report itself, which may be neither of them. An issuer that reads a search report a buyer uploaded is the issuer, the upload is the source, and the search provider is the producer.

The producer, and the report's own identity, are described with these fields. They are optional, and apply to `DocumentExtraction`, and to `ElectronicRecord` where the record returned is itself a report:

| Field | Type | Description |
|-------|------|-------------|
| `documentType` | string | The kind of document or report, as a stable code in lower camel case, such as `titleRegister`, `environmentalSearch` or `environmentalScreen`, rather than display text. A verifier SHOULD be able to compare it without reading it. |
| `documentIssuer` | object | Who produced the document: `name`, the producer's name as the document gives it, and optionally `id`, a DID or a registered identifier for the producer. Where the producer has a DID, `id` SHOULD be that DID. |
| `documentReference` | string | The producer's reference for the document, as printed on it or returned with it. |
| `datasets` | object[] | The datasets the document was produced from. Each item has `name`, the dataset's stable name as its publisher gives it, and `releasedAt`, the date of the release used, kept apart so that a new release does not read as a new dataset. Optionally `publisher`. |

The report's date is `sourceAsOf` (§6.4, [14 §16.2](/specs/14-credential-revocation/)).

These fields are provenance. They describe where the facts came from, not the facts, so they belong in evidence and not in `credentialSubject`. In particular, a response to an instrument (§4.4) SHOULD NOT repeat the producer, kind, reference or date of the report it was read from among its answers. Two credentials whose evidence names the same `documentIssuer` and `documentReference` were read from the same report, which is how a verifier tells a re-read of one report from a second report (see [14 §16](/specs/14-credential-revocation/)).

Like all evidence, these fields describe the whole credential (§6.1). Where different parts of a report were produced from different datasets, `datasets` lists all of those the credential's claims rely on. Which dataset supports which answer is a matter for the reader's own record of what it read, not for evidence.

Example — an environmental search report, uploaded to the issuer and read by it:

```json
{
  "type": "DocumentExtraction",
  "source": "pdtf://transactions/abc123/documents/doc-env-001",
  "extractedAt": "2026-03-26T09:12:00Z",
  "method": "PDF extraction",
  "documentHash": "sha256:0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c",
  "documentType": "environmentalSearch",
  "documentIssuer": {
    "name": "Example Environmental Data Ltd",
    "id": "did:web:environmental.example.com"
  },
  "documentReference": "ENV-2026-004512",
  "sourceAsOf": "2026-03-25T00:00:00Z",
  "datasets": [
    { "name": "Flood Map for Planning: Flood Zones", "publisher": "Environment Agency", "releasedAt": "2026-02-10" },
    { "name": "Historical Landfill Sites", "publisher": "Environment Agency", "releasedAt": "2025-11-04" }
  ]
}
```

#### 6.4.2 Words That Do Not Fit an Answer

> **Proposed.** It goes with the open question of how far a document reader is trusted ([04 §13 Q8](/specs/04-openid-federation/)).

People write more on a form than its boxes allow: "250 (500 from 2031)" for a yearly rent, "120 + VAT" for a fee that should include it, or "as 1.5" for an address. An issuer that reads a completed document into a response (§4.4) follows these rules:

- It MUST NOT issue an answer that the document does not give. It does not calculate one, choose between two ticked boxes, or read an empty box as "No", unless the instrument says what an empty box means.
- Where the words include an answer and add to it, it gives the answer. Where they do not, it leaves the answer out.
- In both cases it SHOULD record the words in `asWritten`, so that a reader of the credential can tell a question left blank from one answered in words that did not fit.

Each item of `asWritten` has `answer`, a JSON Pointer to the answer's place in `credentialSubject`, whether or not an answer is there, and `text`, the words on the document, or a description of the marks where there are no words. The words are not an answer and state no fact. They can hold personal data, so they have the same confidentiality as the credential's subject.

```json
{
  "type": "DocumentExtraction",
  "source": "pdtf://transactions/abc123/documents/doc-pack-001",
  "extractedAt": "2027-01-05T09:30:00Z",
  "method": "PDF extraction",
  "documentHash": "sha256:3c2d1e0f9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d",
  "documentType": "leaseholdPack",
  "documentIssuer": { "name": "Example Block Management Limited" },
  "sourceAsOf": "2027-01-04T00:00:00Z",
  "asWritten": [
    { "answer": "/groundRent/annualGroundRent", "text": "250 (500 from 2031)" },
    { "answer": "/transferAndRegistration/deedOfCovenant/costIncludingVat", "text": "180 + VAT" }
  ]
}
```

### 6.5 Multiple Evidence Items

A credential MAY have multiple evidence items. This is common when data has been both fetched from an API and verified by a professional:

```json
{
  "evidence": [
    {
      "type": "ElectronicRecord",
      "source": "landregistry.data.gov.uk",
      "retrievedAt": "2026-03-24T08:14:00Z",
      "method": "OC1 API"
    },
    {
      "type": "ProfessionalVerification",
      "source": "did:web:smithandco.law",
      "verifiedAt": "2026-03-24T11:00:00Z",
      "method": "Conveyancer title review",
      "professionalRole": "Conveyancer"
    }
  ]
}
```

### 6.6 Source Documents

Evidence often refers to a source file — a title register PDF, an EPC certificate, a survey report, a search result document. The evidence model needs to support referencing these files and controlling access to them.

#### 6.6.1 The sourceDocument Object

Any evidence type MAY include a `sourceDocument` field referencing the underlying file:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `digest` | string | Required | Content hash for integrity verification. Format: `sha256:{hex}` |
| `mediaType` | string | Required | MIME type (e.g. `application/pdf`, `image/jpeg`) |
| `size` | integer | Optional | File size in bytes |
| `name` | string | Optional | Human-readable filename |
| `url` | string | Required | Retrieval URL — a `pdtf://` URI that resolves via the Transaction DID's document endpoint |
| `confidentiality` | string | Required | Access level. Same vocabulary as `termsOfUse` (§7.2): `public`, `transactionParticipants`, `roleRestricted`, `partyOnly` |
| `roleRestrictions` | string[] | Conditional | Required when `confidentiality` is `roleRestricted`. Role identifiers from §7.4, the same field and values as `termsOfUse`. |
| `recipients` | DID string[] | Conditional | The DIDs that may retrieve the document, with the same meaning and rules as in `termsOfUse` (§7.7) |

The issuer sets `confidentiality` when it issues the credential, and it is covered by the issuer's signature, so a holder or a platform relaying the credential cannot change it. It MUST NOT be less restrictive than the credential's own `termsOfUse`: a document can be held more tightly than the data extracted from it, never more loosely.

Example — title register PDF referenced from a DocumentExtraction evidence item, classified like the register extract itself (§7.3):

```json
{
  "type": "DocumentExtraction",
  "source": "HMLR Official Copy (Title Register)",
  "extractedAt": "2026-03-24T10:15:00Z",
  "method": "PDF extraction — structured data parser",
  "documentHash": "sha256:a3f2b8c9d1e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0",
  "documentType": "titleRegister",
  "sourceDocument": {
    "digest": "sha256:a3f2b8c9d1e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0",
    "mediaType": "application/pdf",
    "size": 245760,
    "name": "Official Copy - Title Register NK123456.pdf",
    "url": "pdtf://transactions/abc123/documents/doc-tr-nk123456",
    "confidentiality": "transactionParticipants"
  }
}
```

Note that `documentHash` on the evidence item and `digest` on `sourceDocument` are the same value here — the evidence is *about* the document, and the document is the source. They don't have to match (evidence could reference a different file from the one that was hashed at extraction time), but when they do, it's a strong integrity chain.

Example — survey report with restricted access:

```json
{
  "type": "ProfessionalVerification",
  "source": "did:web:abcsurveys.co.uk",
  "verifiedAt": "2026-03-25T14:00:00Z",
  "method": "Level 2 HomeBuyer Report",
  "professionalRole": "Surveyor",
  "sourceDocument": {
    "digest": "sha256:f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8",
    "mediaType": "application/pdf",
    "size": 4521984,
    "name": "HomeBuyer Report - 42 Oak Lane.pdf",
    "url": "pdtf://transactions/abc123/documents/doc-survey-hb-001",
    "confidentiality": "partyOnly",
    "recipients": ["did:web:platform.example.com:people:b72e9d04"]
  }
}
```

The survey is about a property, so the level alone does not say whose it is. `recipients` names the buyer who commissioned it, and only they can retrieve it. Nobody can change the terms afterwards, because the surveyor signed them. If the buyer wants someone else to have access, the surveyor issues the credential again for that reader (§7.7).

#### 6.6.2 Document Retrieval Protocol

The `pdtf://` URL scheme resolves through the Transaction DID document:

1. Parse the `pdtf://` URL to extract the transaction identifier and document path
2. Resolve the Transaction DID (`did:web:platform.example.com:transactions:{txnId}`)
3. Find the `PdtfDocumentEndpoint` service in the DID document:

```json
{
  "service": [{
    "id": "did:web:platform.example.com:transactions:abc123#documents",
    "type": "PdtfDocumentEndpoint",
    "serviceEndpoint": "https://platform.example.com/api/transactions/abc123/documents"
  }]
}
```

4. Present a Verifiable Presentation containing the requester's participation credential to the service endpoint
5. The endpoint verifies the VP, checks the requester's role against the document's `confidentiality` and `roleRestrictions`, and returns the file or a 403
6. The requester verifies the file's content against the `digest` field

```
GET /api/transactions/abc123/documents/doc-tr-nk123456
Authorization: Bearer <VP-token>

→ 200 OK
Content-Type: application/pdf
PDTF-Digest: sha256:a3f2b8c9d1e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0

<file bytes>
```

#### 6.6.3 Confidentiality Levels for Documents

Document confidentiality uses the same levels as credential `termsOfUse` (§7.2–7.3), ensuring a single access control model across the framework:

The level is the issuer's choice for each document (§7.9). The last column gives examples, not rules.

| Level | Who Can Access | For Example |
|-------|---------------|-------------------|
| `public` | Anyone with the URL | An energy performance certificate, a flood zone map |
| `transactionParticipants` | Any party holding a valid role-bearing relationship credential on the transaction (§7.4) | A search result |
| `roleRestricted` | Parties whose role is listed in `roleRestrictions` | A contract draft |
| `partyOnly` | The DIDs named in `recipients`, or the person the data concerns if none are named | A buyer's own survey report, an identity document |

Documents follow the same encryption model as credentials when synced between platforms (see [00 §12.4](/specs/00-architecture-overview/)). The `confidentiality` level determines the recipient set for per-document encryption keys.

#### 6.6.4 Design Principles

- **Files are referenced, not embedded.** A 50MB survey PDF does not belong inside a VC. The credential carries the provenance metadata and integrity hash; the file lives behind an authenticated endpoint.
- **One access control model.** Documents use the same confidentiality levels and VP-based authentication as credentials. No parallel auth system.
- **Digest is the anchor.** The SHA-256 digest binds the evidence claim to a specific file. A verifier can confirm the file hasn't been tampered with regardless of where it was fetched from.
- **`pdtf://` URIs are portable.** They resolve through DID documents, not hardcoded hostnames. If a transaction migrates between platforms, the URIs still resolve — the new platform updates the Transaction DID's service endpoint.

### 6.7 Migration from v1 Evidence

The current OIDC-derived evidence types map as follows:

| v1 Evidence Type | v2 Evidence Type | Notes |
|-----------------|-----------------|-------|
| `electronic_record` | `ElectronicRecord` | Direct mapping. Flatten nested `record` object. |
| `document` | `DocumentExtraction` | Flatten `document_details` (§6.4.1): `type` becomes `documentType`, `issuer` becomes `documentIssuer`, `number` (or `document_number`) becomes `documentReference`, and `date_of_issuance` becomes `sourceAsOf`. `source` is where the issuer obtained the document, not its producer. |
| `vouch` | `ProfessionalVerification` | `voucher` becomes `source` (DID). `attestation` becomes `notes`. |
| *(user form data — no explicit v1 type)* | `UserAttestation` | New. Currently inferred from claim context, not explicitly typed. |

---

## 7. Terms of Use

### 7.1 PdtfAccessPolicy

Every PDTF credential MUST include exactly one `termsOfUse` entry of type `PdtfAccessPolicy`, defining its access policy. There is no default by credential type: an issuer states the policy on every credential, so that the policy always travels with the data and is covered by the issuer's signature. Status list credentials (§8) are exempt, because they are public by construction. The `PdtfAccessPolicy` type carries the same semantics as the current v1 `terms_of_use` but in a cleaner structure aligned with W3C VC `termsOfUse`. This resolves §13.1 Q3.

> **Decision D46:** Who may read a credential is decided by the access policy its issuer signed, applied to the requester's roles and identity. It is never decided by the kind of data the credential holds.

- A system MUST NOT restrict or open a credential because of its type, its instrument or its source. Two credentials that answer the same instrument can have different policies, and each is served under its own.
- **Missing or unclear.** A policy is unusable if it is absent, if there is more than one, if it breaks a rule of §7.2 or §7.3, or if it uses a value the system does not recognise. A system MUST NOT guess what was meant or apply a default in its place. A system asked to store such a credential MUST refuse it ([11 §6.1](/specs/11-api-design/)). One that finds it already holds such a credential MUST NOT serve it to anyone but its issuer, and SHOULD tell the issuer, whose remedy is to issue it again correctly.
- **The issuer is responsible.** Every system downstream does what the policy says, so a mistake in it is repeated by all of them. §7.9 is guidance on choosing it.

```json
{
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "roleRestricted",
    "pii": true,
    "roleRestrictions": ["Seller's Conveyancer", "Buyer's Conveyancer"]
  }]
}
```

:::caution[Working assumption: provisional, consultation Q-ACCESS-CONTROL and Q-FILE-ACCESS]
§7.2–7.4 are the single statement of PDTF's classification vocabulary and role identifiers. Source documents (§6.6), the encryption tiers ([00 §12.4](/specs/00-architecture-overview/)) and the documentation use the same values. How access is enforced is still open: consultation [Q-ACCESS-CONTROL](/consultation/#q-access-control) covers graph-based access against a hub ACL, and [Q-FILE-ACCESS](/consultation/#q-file-access) covers access to source documents.
:::

### 7.2 Fields

| Field | Type | Required | Values | Description |
|-------|------|----------|--------|-------------|
| `type` | string | Required | `"PdtfAccessPolicy"` | Discriminator |
| `confidentiality` | enum | Required | `public`, `transactionParticipants`, `roleRestricted`, `partyOnly` | Access tier (§7.3) |
| `pii` | boolean | Required | `true`, `false` | Whether the data contains personally identifiable information |
| `roleRestrictions` | string[] | Conditional | Role identifiers (§7.4) | Required when confidentiality is `roleRestricted`; omitted otherwise |
| `recipients` | DID string[] | Conditional | DIDs | The particular people or organisations that may read (§7.7). With `partyOnly`, the complete list of who may read, and required unless the data concerns a person or organisation. With `transactionParticipants` and `roleRestricted`, narrows the level. MUST NOT be used with `public` |
| `mayBeReleased` | object | Optional | `by`, `confidentiality`, and `roleRestrictions` or `recipients` where they apply | Who may release the credential to more readers later, and how far (§7.10). Absent: nobody may |
| `relyingParty` | DID string | Optional | One DID | The party this credential was issued for, to rely on (§7.8). When present, it MUST also be listed in `recipients`. Absent: the credential is shared evidence, which any permitted party may use in its own due diligence |
| `relianceTerms` | URI | Conditional | | Where the terms on which `relyingParty` may rely are found. Required with `relyingParty`; omitted otherwise |
| `relianceBasis` | enum | Conditional | `contract`, `regulation39` | The kind of commitment made to `relyingParty` (§7.8.2). Required with `relyingParty`; omitted otherwise |
| `relianceFor` | DID string | Optional | One Transaction DID | The one sale the commitment is limited to (§7.8.2). Only with `relyingParty` |

### 7.3 Confidentiality Levels

The examples below show choices an issuer might make. They are not a classification: no kind of data belongs to a level, and the policy on the credential decides (§7.1).

**`public`** — Available without authentication. Anyone can read it.
- Might suit: a fact its source already publishes openly for anyone to reuse, such as an energy rating or a flood zone
- `roleRestrictions` SHOULD be omitted or empty
- `pii` MUST be `false`

**`transactionParticipants`** — Available to any party holding a role on the transaction (§7.4, §7.5).
- This includes anyone who has made an offer, before it is accepted ([11 §4.3](/specs/11-api-design/)), and the professionals acting for them
- Might suit: what a serious buyer needs in order to decide, such as a search result or the seller's answers about the property
- `roleRestrictions` SHOULD be omitted
- `pii` may be `true` or `false`

**A worked example: a title register extract.** The source is open to anyone, and the recommended policy is still `transactionParticipants` with `pii: true`. Three things lead to that, and none is that it is a title register. The extract names the proprietors, so it holds personal data and cannot be `public`. The issuer may disclose it only as widely as the licence it obtained it under allows. The third is scale and effort. Anyone can buy an official copy of a register from HM Land Registry, so the restriction can look redundant. An official copy is bought one title at a time, at the buyer's own cost. Credentials published as `public` across a very large number of transactions could be read in bulk at negligible cost, which would make proprietors' names, charges and restrictions far more visible than repeated individual purchases do. Splitting the extract into a public part and a restricted part is not proposed: the Title credential stays whole under one policy, so that its signature covers the register as HM Land Registry issued it. This is a working proposal under consultation Q-ACCESS-CONTROL, and evidence that a split or a `public` classification serves the use cases better would reopen it.

**`roleRestricted`** — Available only to parties whose role is listed in `roleRestrictions`.
- Might suit: what particular professionals need and a bidder does not, such as contact details, the terms of an offer or gift, or a draft contract
- `roleRestrictions` MUST list at least one role
- `pii` is typically `true`

**`partyOnly`** — Available only to particular people or organisations, whatever role they hold.
- They are the DIDs listed in `recipients` (§7.7). Where none are listed, it is the person or organisation the data concerns
- `recipients` MUST be present where `credentialSubject` is not about a person or organisation, such as a report on a property, because nothing else says whose it is
- Might suit: what one person holds for themselves, such as the detailed results of an identity check, or a survey they commissioned
- `roleRestrictions` MUST be omitted
- `pii` is typically `true`

### 7.4 Role Identifiers

Role identifiers are the v3 participant role enum. Each is carried by exactly one relationship credential (01 §3.2, D32): implied by `SellerCapacity`, `Offer` and `Gift`, explicit on `Representation` and `TransactionRole`.

| Role | Source | Description |
|------|--------|-------------|
| `Seller` | SellerCapacityCredential | Person or organisation selling, in a declared capacity |
| `Buyer` | OfferCredential (accepted) | Person with an accepted offer |
| `Prospective Buyer` | OfferCredential (pending) | Person with an offer not yet accepted |
| `Giftor` | GiftCredential | Person gifting funds towards an offer |
| `Seller's Conveyancer` | RepresentationCredential | Instructed by the seller |
| `Buyer's Conveyancer` | RepresentationCredential | Instructed by the buyer |
| `Estate Agent` | RepresentationCredential | Instructed by the seller |
| `Buyer's Agent` | RepresentationCredential | Instructed by the buyer |
| `Mortgage Broker` | RepresentationCredential | Instructed by the buyer |
| `Surveyor` | RepresentationCredential or TransactionRoleCredential | Instructed surveyor, or surveyor with no instructing party in the graph |
| `Lender` | TransactionRoleCredential | Mortgage lender, party to the transaction |
| `Landlord`, `Tenant`, `Platform Support` | TransactionRoleCredential | Roles with no instructing party |

### 7.5 Query-Time Filtering

When a requester queries transaction state (either via the API or through the graph composer), the system applies `termsOfUse` filtering:

1. **Determine requester's roles** — from relationship credentials the requester presents, or that the system already holds (SellerCapacity → `Seller`, Offer → `Buyer` if accepted and `Prospective Buyer` if pending, Gift → `Giftor`, Representation → its `role`, TransactionRole → its `role`). Each credential MUST reference the transaction being queried, and counts on the conditions of [11 §4.3](/specs/11-api-design/): for a Representation, the represented party must hold a role too.

2. **Filter credentials** — for each credential in the entity graph:
   - If `confidentiality` is `public` → include
   - If `confidentiality` is `transactionParticipants` → include if the requester holds any role on the transaction
   - If `confidentiality` is `roleRestricted` → include if the requester has at least one role listed in `roleRestrictions`
   - If `confidentiality` is `partyOnly` → include only if the requester has proved control of one of the DIDs in `recipients`, or, where none are listed, is the person or organisation the data concerns. No role is needed
   - Otherwise → exclude the credential from the response
   - Then, for `transactionParticipants` and `roleRestricted`, if `recipients` is present → keep the credential only if the requester has proved control of one of the listed DIDs (§7.7)

3. **Assemble filtered state** — compose state only from included credentials.

This means different requesters see different views of the same transaction. The difference comes from the policies on the credentials, not from what kind of data each holds. A prospective buyer who has not made an offer holds no role on the transaction and sees only public data. Once they have issued an Offer credential they hold the `Prospective Buyer` role and see `transactionParticipants` data, without waiting for the offer to be accepted (D38, [11 §4.3](/specs/11-api-design/)). Terms they should not see before acceptance are `roleRestricted`, to `Buyer` and the professionals concerned.

```
Buyer's Conveyancer requests state
  → Role: Buyer's Conveyancer, from a RepresentationCredential held or presented
  → Filter: include public + transactionParticipants + roleRestricted where "Buyer's Conveyancer" ∈ roleRestrictions
  → Result: every credential whose policy is met. The same title register extract is included if its issuer set
    transactionParticipants, and excluded if its issuer set roleRestricted to "Seller's Conveyancer" alone

Estate Agent requests state
  → Role: Estate Agent, from a RepresentationCredential held or presented
  → Filter: include public + transactionParticipants + roleRestricted where "Estate Agent" ∈ roleRestrictions
  → Result: as above for its own role. A credential restricted to the two conveyancers is excluded, whatever it holds

Unauthenticated request
  → No role
  → Filter: include only public
  → Result: only what issuers have marked public
```

### 7.6 PII Handling

The `pii` flag enables additional processing:

- **Logging:** PII-flagged data must not appear in application logs.
- **Caching:** PII-flagged credentials require shorter cache TTL or no caching.
- **Data subject requests:** PII-flagged credentials must be discoverable for GDPR subject access/erasure requests.
- **Export:** PII-flagged credentials must be excluded from anonymised datasets.

The `pii` flag is informational — it doesn't affect access control (that's `confidentiality` + `roleRestrictions`). It affects how the data is handled after access is granted.

### 7.7 Named Recipients

:::caution[Working assumption: provisional, consultation Q-ACCESS-CONTROL]
The `recipients` field is part of the classification vocabulary stated in §7.2 and is held open with it by consultation [Q-ACCESS-CONTROL](/consultation/#q-access-control).
:::

A role restriction says *which kind* of party may see a credential. Some credentials are meant for particular parties only: a check commissioned by one lender, or a credential issued for one party to rely on (§7.8). `recipients` lists the DIDs of those parties.

> **Decision D47:** An access policy can name who may read by identifier as well as by group. With `partyOnly`, the named DIDs are the readers. With a group, they narrow it.

| Level | What `recipients` does |
|---|---|
| `public` | Not allowed, because a public credential has no requester to check |
| `transactionParticipants`, `roleRestricted` | **Narrows.** A reader must belong to the group and be on the list. Naming someone outside the group does not admit them |
| `partyOnly` | **Names the readers.** The list is complete. The person the data concerns is not added to it automatically, so an issuer that means them to read lists them too |

Use `partyOnly` with `recipients` for a report commissioned by one party, or to share with someone who has no role in the sale. Use a group with `recipients` where a reader should lose access on losing their role.

- A reader proves control of a listed DID by presenting with a holder-signed `vp+jwt` (§9), or by authenticating as that DID to the platform serving the credential.
- An orchestrator, repository or other system that holds the credential for others MUST NOT serve it to anyone outside `recipients`, even another party on the transaction with a matching role. The one exception is a representative whose client has let them read it (D48, below).
- Under envelope encryption ([00 §12.4](/specs/00-architecture-overview/)), the recipient DIDs are the JWE recipients, so the list is enforced cryptographically as well as by filtering.
- A person's DID in `recipients` is personal data, so a credential that lists one MUST set `pii: true`.
- Everyone who can read the credential can see the whole list, and nobody else can. Where the readers should not learn of each other, the issuer issues a separate credential to each.

**Adding or removing a reader.** The list is signed, so nobody can change it, including the party it names.

- *To add one*, the issuer issues the same claims again in a credential addressed to the new reader. The first stays valid, so nothing is revoked.
- *To remove one*, the issuer revokes the credential and issues another to those who remain. What was already read is not recalled (§7.9).

**Representatives.** A conveyancer often needs a report that only their client is named on, and may be instructed after it was issued.

> **Decision D48:** A person decides, for each representative, whether that representative may read what is addressed to the person alone.

They say so in the Representation credential they sign, with `mayReadPartyOnly: true` (§3.5). A system then lets the representative read any `partyOnly` credential in that sale that the represented party may read, while the representation counts under [11 §4.3](/specs/11-api-design/). It ends when the representation is revoked, and no issuer has to issue anything again.

- It applies to `partyOnly` alone. At the other levels a representative has a role of their own, and a list of `recipients` is applied to their own DID.
- Without it, a system MUST NOT assume it. An estate agent instructed by a seller does not by that fact see the results of the seller's identity check.
- Whoever asks the person to sign MUST say in plain words what the representative will be able to read.
- It gives no right to rely on a credential (§7.8).

An account provider reading for its own user is a different case, because it acts as that person, with their permission ([11 §4.8](/specs/11-api-design/)).

### 7.8 Reliance

:::caution[Working assumption: provisional, consultation Q-RELIANCE]
This section is a proposal in this draft, held open by consultation [Q-RELIANCE](/consultation/#q-reliance). Consultation [Q-IDENTITY-REUSE](/consultation/#q-identity-reuse) asks the same question for identity checks, and [03 §10.5](/specs/03-did-methods/) defers to this section for it. It defines mechanisms only. Who may rely on what, and with what liability, is a legal matter outside this specification.
:::

A party that needs the result of a check, such as an identity check or a source-of-funds check, can get it in two ways. The two are equal. Neither is the default, and a firm may use one for one check and the other for the next.

| | Shared evidence | Reliance credential |
|---|---|---|
| What the party receives | The signed result of the check, which every permitted party can read | A credential made out to that party alone |
| What the party does with it | Uses it as evidence in its own due diligence, and reaches its own conclusion | Relies on the issuer's stated commitment, within its terms |
| What the issuer promises the party | That the credential is genuine and its own. Nothing more | What `relianceTerms` says |
| How it is recognised | No `relyingParty` | `relyingParty` is the party's own DID |

In both, any regulatory duty stays with the firm that has it. PDTF moves no liability.

#### 7.8.1 Shared evidence

A credential without `relyingParty` is shared evidence. Every party its `termsOfUse` admits can read it, verify that it is genuine, unrevoked and from an issuer authorised for it, and use it as evidence in its own due diligence. Whether the evidence is enough is that party's decision. Its issuer makes no promise to the reader about how it may be used, and an issuer SHOULD say so in those terms rather than mark the credential as not to be relied on, which would read as an instruction not to use it.

To be usable as evidence by a firm that did not commission it, a check credential SHOULD show who made the check, the method, when it was made, the period it covers, and any scheme the provider is certified under (§6.4). The issuer SHOULD say how a permitted party can obtain the underlying documents (§6.6). A party that uses the evidence MAY keep its own copy of the credential, with the time it checked its status, as its record of what it saw.

#### 7.8.2 Reliance credentials

A party that wants the provider of a check to stand behind it, to that party, asks for a **reliance credential**. The firm can ask, or the person checked can ask on the firm's behalf ([11 §5](/specs/11-api-design/)). A provider need not offer one, and MAY charge for it. Any charge is commercial, and outside this specification. It takes one of two forms:

- **The same result, reissued.** The subject and claims are those of the shared credential. This suits a check whose result is a set of facts, such as an identity check.
- **A report.** A credential of its own kind, answering its own instrument ([19 §2](/specs/19-instruments/)). It states the provider's conclusion, drawn from one or more shared credentials. A money-laundering status report and a source-of-funds report are of this form. The shared credential keeps to what was found (§3.10).

In either form the issuer:

- MUST give the credential its own `id`, `validFrom`, `validUntil`, evidence and status entry;
- MUST set `relyingParty` to the party's DID, after that party has proved control of it, and list that DID in `recipients`;
- MUST set `relianceTerms` and `relianceBasis`;
- MUST set `relianceFor` to the Transaction's DID where the commitment is limited to one sale, as it is for a source-of-funds report;
- MUST identify each shared credential the commitment rests on with a `CredentialReference` in `evidence` (§6.4), where there is one.

`relianceBasis` says what kind of commitment is made:

| Value | Meaning |
|---|---|
| `contract` | The issuer's own promise to `relyingParty`, on the terms at `relianceTerms` |
| `regulation39` | The issuer is a firm that `relyingParty` may rely on under regulation 39 of the Money Laundering, Terrorist Financing and Transfer of Funds (Information on the Payer) Regulations 2017, and has agreed to be relied on. `relianceTerms` points to that agreement or its published form |

Regulation 39 is narrow, and the value is not a way round its limits. It applies between firms of the kinds it lists, and only to the due diligence measures it lists. Scrutiny of the source of funds is part of ongoing monitoring, which is not among them, so a source-of-funds report is offered under `contract`. The relying firm stays liable for any failure to apply the measures. An issuer MUST NOT use `regulation39` for a measure the regulation does not cover, or where it is not itself a firm that can be relied on under it.

**Using one.** A verifier MUST treat a credential as made out to it only if `relyingParty` is its own DID. A reliance credential addressed to someone else gives it no commitment, and reliance does not pass from one party to another. The status rules are stricter than for shared evidence: a reliance credential whose status cannot be checked is not accepted, and its status is checked again each time it is used ([14 §13](/specs/14-credential-revocation/)). The relying party SHOULD keep the credential, and the result and time of each status check, as its record. A reliance credential is read as a credential, by its relying party. A composer MUST NOT merge its claims into state that other parties share ([07](/specs/07-state-assembly/)).

**Withdrawing one.** The credential is revoked on its own status entry, so the provider can withdraw its commitment to one party without affecting the shared evidence or any other party. If a shared credential named in its evidence is revoked, the issuer MUST review the reliance credential, and revoke it if the commitment no longer stands. Neither a withdrawal nor a refusal to issue gives a reason in the credential, its status or a notification, and a system SHOULD NOT show either to the person checked without advice, because telling them of a suspicion can be an offence (§3.10).

**Why it is made out to one party.** A single credential passed from party to party leaves open whom the issuer has promised, on what terms, and from when. A credential made out to one party answers all three on its face. The provider knows who relies on its check because it issued the credential to them, so no separate receipt is needed and PDTF defines none.

#### 7.8.3 Costs of each route

- *Shared evidence* leaves each firm to do its own assessment, and a firm whose policy or insurer requires a promise from the provider cannot meet that with evidence alone. Whether a firm may meet a particular duty from evidence that another firm commissioned is for its supervisor's guidance and its own advice.
- *Reliance credentials* bring one more credential for each firm, each with its own terms, life and status to check. A party that holds a report and not the evidence sees a conclusion without its grounds.

**Examples.**

- *Identity.* An account provider's `IdentityBindingCredential` (§3.9) is shared with the parties to the transaction. The seller's conveyancer uses it as evidence in its own due diligence. A lender asks for the same result reissued to it, under the provider's published terms.
- *Source of funds.* What a check found is shared as a PersonCredential (§3.10) with the buyer's conveyancer, who assesses it. The lender asks the same provider for a source-of-funds report on that purchase, made out to the lender and resting on the same findings.
- *Money-laundering status.* The result of screening is true only when it is made. A report says which lists were screened and when, and until when they are monitored if they are. It MUST NOT say that a person is cleared.

**Terms of a report.** The evidence and access policy of a source-of-funds report made out to a lender:

```json
{
  "evidence": [{
    "type": "CredentialReference",
    "source": "did:web:funds-check.example.org",
    "credentialId": "urn:pdtf:vc:5b0e7c12-9a4d-4e61-b3f8-6d2c1a7e9f04",
    "credentialDigest": "sha256:4c1d9e7a2b5f8036c4e1a9d7b2f5806e3c1a9d7e4b2f5806c3e1a9d7b4f2058e",
    "statusCheckedAt": "2026-12-04T10:12:00Z"
  }],
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "roleRestricted",
    "pii": true,
    "roleRestrictions": ["Lender"],
    "recipients": ["did:web:bigbank.co.uk"],
    "relyingParty": "did:web:bigbank.co.uk",
    "relianceBasis": "contract",
    "relianceTerms": "https://funds-check.example.org/terms/source-of-funds-report/v1",
    "relianceFor": "did:web:platform.example.com:transactions:tx-789"
  }]
}
```

**Example: the same result, reissued.** The lender `did:web:bigbank.co.uk` has asked the account provider for a reliance credential for the seller's identity check (§3.9). The claims and the check's evidence are those of the shared credential, which a `CredentialReference` identifies. The identifier, dates, status entry and `termsOfUse` are its own:

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2"
  ],
  "id": "urn:pdtf:vc:9c4d2e61-0b7a-4f3c-8e1d-2a6b5c4d3e2f",
  "type": ["VerifiableCredential", "IdentityBindingCredential"],
  "issuer": "did:web:platform.example.com",
  "validFrom": "2026-12-02T14:05:00Z",
  "validUntil": "2027-11-18T09:42:00Z",
  "credentialSubject": {
    "id": "did:web:platform.example.com:people:4f7a2c91",
    "boundIdentity": {
      "credentialType": "org.iso.18013.5.1.mDL",
      "format": "mso_mdoc",
      "issuer": "C=GB, CN=Example Driving Licence IACA",
      "reference": "sha-256:Xq2v9cM1bQ7pY4tL0eR8wZ3kN6hJ5gF2dS1aP9oI7uE",
      "basis": "procuredCheck",
      "matchedAttributes": ["family_name", "given_name", "birth_date"]
    }
  },
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/v4/IdentityBinding.json",
    "type": "JsonSchema"
  },
  "evidence": [{
    "type": "IdentityCheck",
    "source": "did:web:verifier.example.org",
    "verifiedAt": "2026-11-18T09:41:37Z",
    "method": "Mobile driving licence presented to a certified digital verification service",
    "trustFramework": "UK digital identity and attributes trust framework",
    "assuranceLevel": "GPG 45 medium confidence",
    "checkReference": "chk-20261118-77f3"
  }, {
    "type": "CredentialReference",
    "source": "did:web:platform.example.com",
    "credentialId": "urn:pdtf:vc:5b0e7c2a-41d9-4f3e-9a8b-6c1d2e3f4a5b",
    "credentialDigest": "sha256:9e2f4a7c1b8d3065e7f2a4c9b1d8e6035a7c2f4e9b1d8063c5e7a2f4b9d1c806",
    "statusCheckedAt": "2026-12-02T14:04:30Z"
  }],
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "roleRestricted",
    "pii": true,
    "roleRestrictions": ["Lender"],
    "recipients": ["did:web:bigbank.co.uk"],
    "relyingParty": "did:web:bigbank.co.uk",
    "relianceBasis": "contract",
    "relianceTerms": "https://platform.example.com/terms/identity-reliance/v1"
  }],
  "credentialStatus": {
    "id": "https://api.platform.example.com/status/identity/list-003#1907",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "1907",
    "statusListCredential": "https://api.platform.example.com/status/identity/list-003"
  }
}
```

Property data from a public register is normally shared evidence. Reliance credentials matter most for checks of people.

### 7.9 Choosing the Terms of Use

:::caution[Proposed]
This section is a proposal in this draft. The levels it explains are held open by consultation [Q-ACCESS-CONTROL](/consultation/#q-access-control).
:::

Everyone who handles a credential applies the policy its issuer signed (§7.1), and nobody checks whether the issuer chose well. This section is for whoever makes that choice: a data provider setting up an instrument, or software asking a person to sign.

**What each level means in practice.** An issuer should picture the widest group that could read the credential, not the reader it has in mind.

| Level | Who will be able to read it | Ask before choosing it |
|---|---|---|
| `public` | Anyone, without saying who they are, and for any purpose. Copies will be made and kept | Would it be acceptable on a public website, for every property, beside everything else known about that property? |
| `transactionParticipants` | Every party to the sale and everyone acting for them. That includes each person who has made an offer, whether or not the seller wants to deal with them, and buyers who later withdraw. Facts about a property or title outlast a sale, so it can include the parties to a later one ([11 §4.4](/specs/11-api-design/)) | Would it be acceptable for an unsuccessful bidder to have read it? |
| `roleRestricted` | Every holder of a listed role, on the other side of the sale too if the role is listed | Does each role listed need it for its work? |
| `partyOnly` | The people or organisations named in `recipients`, or the person the data concerns if none are named. Also any representative they have chosen to let read it (§7.7) | Is everyone who needs it to proceed named? Should those named see each other's identifiers? |

`recipients` (§7.7) also narrows the two middle levels to named parties. For a report one party commissioned, `partyOnly` naming that party is the usual choice.

**Start from the instrument's suggestion.** An instrument suggests terms of use and gives the reason for them ([19 §5](/specs/19-instruments/)). The suggestion is advice to issuers, and has no effect on a credential. 19 §5 says when an issuer may depart from it.

- A search result whose suggestion rests on naming an applicant, for example, can be issued more openly when it names nobody.
- An instrument with no suggestion yet is a case for care. An issuer that is unsure SHOULD choose the tighter of the levels it is considering, because widening access later is easy and narrowing it is not.

**Look for personal data in the response, not in the form.** A question that is usually harmless can receive an answer that names somebody. The places it is most often missed are:

- free text, such as a seller describing a dispute with a neighbour;
- names in an otherwise open record, such as a proprietor, an applicant or an assessor;
- details that identify a person indirectly, such as a health adaptation to the home or dates when it stands empty;
- the evidence, including a source document's contents and file name, and a person's identifier in the `recipients` list.

If any of these is present, `pii` MUST be `true`, and the credential cannot then be `public` (§7.3).

**Separate what has different readers.** A policy covers a whole credential. Where part of a response can be open and part cannot, the issuer SHOULD issue them separately, as sections of the instrument where it has them (§4.4). Otherwise the whole takes the level its most sensitive part needs. A record that must stay whole for its signature to mean something, as in the example of §7.3, is an instance of the second.

**Check the right to share as well.** The level says who may read. It does not give the issuer the right to let them. Before issuing, the issuer confirms that:

- the licence of its source allows disclosure to everyone the level admits, `public` above all;
- it has a lawful basis for disclosing any personal data to them, and has told the people concerned;
- where a person signs the statement, they were shown who will be able to read it, in plain words, before they signed.

**Check before signing.** An issuer SHOULD run these checks in software each time, and refuse to sign if one fails:

1. There is exactly one policy, and it satisfies §7.2 and §7.3.
2. `public` is used only where the issuer has decided that for this instrument, and never because a value was left out.
3. The response holds no personal data if `pii` is `false`. Free text is treated as personal data unless it has been checked.
4. A level looser than the instrument suggests has a recorded reason.
5. Each source document is held at least as tightly as the credential (§6.6).

**Where someone should approve first.** An issuer who wants a professional to review an answer before others see it chooses terms for that professional alone. Access is widened afterwards by signing again, or by a release (§7.10). It is never done by choosing the wider terms at the start and relying on systems to wait.

**If the terms were wrong.** An issuer that finds it has shared too widely SHOULD revoke the credential and issue it again with the right policy ([14 §1](/specs/14-credential-revocation/)). That stops further reading from systems that check status. It does not recall copies already made, so where personal data is involved the issuer also has to consider whether it has a data breach to report. That is why the choice matters most before the first issue.

### 7.10 Sharing More Widely Later

:::caution[Working assumption: provisional, consultation Q-ACCESS-CONTROL]
This section is the single statement of how access to a credential is widened after it is issued. It is held open with the access rules by consultation [Q-ACCESS-CONTROL](/consultation/#q-access-control).
:::

Some answers should be seen by one party first and by others once that party is content. A seller completes a property information form, for example. Their conveyancer reviews it, and only then should the buyer's side read it. The terms are signed, so something has to be signed for the access to change. There are three ways to do it, and this draft takes the third.

| | The seller signs again | The conveyancer issues a copy | The conveyancer signs a release |
|---|---|---|---|
| **What the buyer's side reads** | The seller's own statement | The conveyancer's statement of what the seller said | The seller's own statement |
| **Traces to the seller and their identity** | Directly | Only through a link to the original, which the reader may not be able to open | Directly |
| **Accepted under the present rules** | Yes | No. A party's answers are accepted only from that party ([04 §6.5](/specs/04-openid-federation/)) | Yes, under this section |
| **Records who approved it** | No | Yes | Yes |
| **Who has to act** | The seller, after the conveyancer | The conveyancer | The conveyancer |
| **Can be stopped later** | By the seller | By the conveyancer, for the copy | By the conveyancer for the release, or the seller for everything |
| **Main cost** | The sale waits for the seller, who signs the same answers twice | Two versions of one set of answers, which can come to differ | A new credential type, and another check on every read |

No existing credential does the third. Evidence of a professional's check (§6.4) is part of the credential it supports, so it cannot be added after signing. A Representation says who acts for whom, and not what may be read. Handing the conveyancer a credential already marked for every party, to deposit when ready, needs nothing new, but leaves the terms saying the opposite of what is meant: any system holding it could properly serve it at once.

> **Decision D49:** An issuer's terms can name who may release a credential and how far. A release is a separate signed credential about exactly one other. It changes who may read, and nothing else.

**What the issuer signs.** The policy carries `mayBeReleased`. Here the seller lets only their conveyancer read, and lets that conveyancer open the answers to the parties to the sale:

```json
{
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "roleRestricted",
    "pii": true,
    "roleRestrictions": ["Seller's Conveyancer"],
    "mayBeReleased": {
      "by": ["Seller's Conveyancer"],
      "confidentiality": "transactionParticipants"
    }
  }]
}
```

- `by` lists role identifiers (§7.4) or DIDs. A role is the better choice for a conveyancer, because it still works if the client changes firm. Where the role is to act for someone and the issuer is a person in the sale, it means the representative of that issuer. One joint seller's conveyancer cannot release the other's answers.
- `confidentiality`, with `roleRestrictions` or `recipients` where they apply, is the widest access a release can give. It MUST NOT be `public`.
- Without `mayBeReleased` nobody can widen access, and a system MUST ignore a release.
- Whoever asks a person to sign MUST tell them in plain words who can release their answers, and to whom.

**What the releaser signs.** A release states the `id` of the credential and a digest of its signed form, the transaction, and the access given. It is issued under the releaser's own DID, with its own status entry. A requester is admitted only if both the release and the limit in `mayBeReleased` would admit them, so a release can give less than the limit and never more. Its own terms admit the same readers, who can then see who approved the sharing. Evidence is optional, because the releaser is the source of the statement.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | URI | Required | The `id` of the credential released |
| `digest` | string | Required | `sha256:{hex}` of that credential's signed `vc+jwt`, so that the release is tied to one exact version |
| `transaction` | DID string | Required | The sale in which it is released |
| `readers` | object | Required | `confidentiality`, and `roleRestrictions` or `recipients` where they apply, with the meanings of §7.2 |

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2"
  ],
  "id": "urn:pdtf:vc:6b1f0e27-4c8d-4d52-9a3e-71c5d0b8f294",
  "type": ["VerifiableCredential", "ReleaseCredential"],
  "issuer": "did:web:platform.example.com:people:e18a5b37",
  "validFrom": "2026-04-02T15:20:00Z",
  "credentialSubject": {
    "id": "urn:pdtf:vc:c3a97d14-2e60-4b7f-8f15-0d9b6e4a7c82",
    "digest": "sha256:5d41a0c7e2b94f6813ad70c9be52f8641c7e09d3ab86f2541e90cd37b8a6f210",
    "transaction": "did:web:platform.example.com:transactions:tx-789",
    "readers": { "confidentiality": "transactionParticipants" }
  },
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/v4/Release.json",
    "type": "JsonSchema"
  },
  "evidence": [{
    "type": "ProfessionalVerification",
    "source": "did:web:platform.example.com:people:e18a5b37",
    "verifiedAt": "2026-04-02T15:18:00Z",
    "method": "Reviewed before sharing",
    "professionalRole": "Conveyancer"
  }],
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "transactionParticipants",
    "pii": true
  }],
  "credentialStatus": {
    "id": "https://api.platform.example.com/status/release/list-001#58",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "58",
    "statusListCredential": "https://api.platform.example.com/status/release/list-001"
  }
}
```

**What it means.** The releaser says that the credential may be shared. They do not say that the answers are right, and do not become their source. A reader checks the original against the seller, as if there had been no release.

**Checking it.** The system holding the record checks a release when it is deposited: that it names a credential the system holds, that the digest matches, and that the releaser was entitled at that time. At each read it checks that the original and the release are both still valid. A system that holds the original without the release applies the original terms, so a lost or delayed release shares too little and never too much.

**Working through the cases.**

- *A change of conveyancer.* Releases already made stand, because entitlement is tested when the release is made. Further releases come from the new conveyancer. The new one cannot withdraw the old one's release. If it has to stop, the former conveyancer withdraws it, or the seller revokes the original and signs again.
- *Withdrawing.* The releaser revokes the release. Access returns to the original terms, subscriptions that rested on it end, and nobody else can read it from then on. It does not recall what was read or copied. A system can rely on a stored status for a few minutes ([14 §9](/specs/14-credential-revocation/)), so withdrawal is quick and not instant.
- *Releasing part of a form.* A release covers a whole credential, because the signature does. A form that may be released in parts is issued one section to a credential (§4.4). To hold back one answer within a section, the seller signs a new response for it. A releaser cannot remove or change an answer.
- *A changed answer.* A new response is a new credential, held under its own terms until it is released. Until then the buyer's side would go on reading the old answer, and could be misled by it. The seller SHOULD therefore revoke the old one when it is no longer true ([14 §1](/specs/14-credential-revocation/)). Readers then see no answer until the new one is released. Software SHOULD tell the releaser that a released answer has changed.
- *Copies.* A system that kept a copy for a party who could read it follows [11 §7.3](/specs/11-api-design/). It passes the release on with the original wherever it passes the original on.
- *Source documents.* A release does not reach a source document (§6.6), whose terms are its own.
- *Encrypted copies.* The system or releaser, able to read the content, wraps its key for each reader the release admits ([00 §12.4](/specs/00-architecture-overview/)).

**Reading and events.** A release counts as a change for everyone it admits ([11 §7.1, §9.3](/specs/11-api-design/)). They receive an event, and the `after` cursor returns the original, although it was stored before they could read it.

**Not yet available.** The schema for a release credential, and `mayBeReleased` in the published policy artefacts, have still to be written.

---

## 8. Credential Status

### 8.1 Mandatory Revocation Support

:::caution[Provisional: follows consultation Q-CREDENTIAL-FORMAT]
The status mechanism is stated once, in [14 §1 (D18) and §1.1](/specs/14-credential-revocation/). It follows the securing mechanism (§2.4, consultation [Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format)), so it is provisional too.
:::

**Decision D18 (provisional):** Every PDTF credential MUST carry a revocation reference, with no exceptions. It is a `credentialStatus` entry pointing to a [W3C Bitstring Status List](https://www.w3.org/TR/vc-bitstring-status-list/) (W3C Recommendation, 15 May 2025). Credentials in other formats carry their own format's status mechanism, such as the IETF Token Status List for SD-JWT VC, and a verifier checks it in that form ([14 §1.1](/specs/14-credential-revocation/), §15.2).

**Rationale:** In a property transaction, data changes frequently (new EPC, price reduction, change of conveyancer, sale falling through). Without revocation, stale credentials are indistinguishable from current ones. A verifier must be able to check whether a credential is still valid.

### 8.2 BitstringStatusListEntry

Every PDTF credential includes:

```json
{
  "credentialStatus": {
    "id": "https://adapters.propdata.org.uk/status/epc/list-042#18293",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "18293",
    "statusListCredential": "https://adapters.propdata.org.uk/status/epc/list-042"
  }
}
```

| Field | Type | Description |
|-------|------|-------------|
| `id` | URI | Unique identifier for this status entry (list URL + fragment) |
| `type` | string | Always `"BitstringStatusListEntry"` |
| `statusPurpose` | string | `"revocation"` on every credential. A second entry with `"suspension"` is RECOMMENDED for relationship credentials and OPTIONAL for property data (working position, [14 §8](/specs/14-credential-revocation/)) |
| `statusListIndex` | string | Bit position in the status list bitstring |
| `statusListCredential` | URI | URL of the status list credential |

### 8.3 Status List Credentials

Each issuer hosts one or more status lists, and each is **signed by the issuer** ([14 §4](/specs/14-credential-revocation/)). For credentials issued under a DID an account provider hosts (§3.2.1), the provider issues the status list under its own DID; a verifier accepts it when the provider's DID is the `controller` of the credential issuer's DID document. A status list is a Bitstring Status List credential, itself a VC, secured as `vc+jwt` like any other PDTF credential. The example below is its credential document, the JWS payload:

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2"
  ],
  "id": "https://adapters.propdata.org.uk/status/epc/list-042",
  "type": ["VerifiableCredential", "BitstringStatusListCredential"],
  "issuer": "did:web:adapters.propdata.org.uk:epc",
  "validFrom": "2026-03-24T00:00:00Z",
  "validUntil": "2026-03-25T00:00:00Z",
  "credentialSubject": {
    "id": "https://adapters.propdata.org.uk/status/epc/list-042#list",
    "type": "BitstringStatusList",
    "statusPurpose": "revocation",
    "encodedList": "uH4sIAAAAAAAAA-3BMQEAAADCoPVPbQ..."
  }
}
```

The `encodedList` is the GZIP-compressed bitstring in base64url without padding, with the multibase prefix `u`. The encoding is stated in [14 §4](/specs/14-credential-revocation/). Each bit position corresponds to a `statusListIndex`. Bit = 0 means "not revoked"; bit = 1 means "revoked".

### 8.4 Revocation Flow

```
1. Issuer decides to revoke (data superseded, error found, mandate withdrawn)
2. Issuer flips bit at statusListIndex in the relevant status list
3. Issuer re-signs the status list credential
4. Verifiers fetch the status list (HTTP GET, cacheable with short TTL)
5. Verifier checks the bit at the credential's statusListIndex
6. If bit = 1 → credential is revoked → exclude from state assembly
```

### 8.5 Revocation Scenarios

| Scenario | Credential Revoked | Trigger |
|----------|-------------------|---------|
| New EPC issued | Old PropertyCredential (EPC paths), where it should no longer be accepted (14 §16.1) | Issuer has issued a credential for the new certificate |
| Seller changes conveyancer | Old RepresentationCredential | Seller instructs new firm |
| Sale completes | SellerCapacityCredential, RepresentationCredential, OfferCredential | Transaction closes |
| Sale falls through | OfferCredential | Offer withdrawn |
| Data correction | Any credential with incorrect data | Error discovered |
| Lender withdraws | TransactionRoleCredential | Lender no longer party to the sale |
| Gift cancelled | GiftCredential | Giftor withdraws |

### 8.6 Hosting and Caching

Status list credentials are hosted at stable URLs by each issuer:

- Adapters: `https://adapters.propdata.org.uk/status/{adapter}/{list-id}`
- Platform: `https://api.platform.example.com/status/{entity-type}/{list-id}`

**Caching:** Status lists SHOULD be served with `Cache-Control: max-age=300` (5 minutes). Verifiers SHOULD cache status lists and refresh on cache expiry. For time-sensitive revocations (e.g. conveyancer change), the issuer can invalidate the cache by updating the list and notifying known verifiers.

For full hosting infrastructure details, see 14 — Credential Revocation.

---

## 9. Securing Mechanism

:::caution[Provisional — see §2.4 and consultation Q-CREDENTIAL-FORMAT]
PDTF's provisional securing mechanism is an enveloping JOSE signature over the VCDM 2.0 credential document (`vc+jwt`), which every issuer MUST produce. A Data Integrity proof (§9.1) MAY be added alongside it.
:::

PDTF secures each credential as a JWS whose payload is the credential document, as [VC-JOSE-COSE](https://www.w3.org/TR/vc-jose-cose/) defines for `application/vc+jwt`.

**Protected header:**

| Parameter | Value |
|---|---|
| `typ` | `vc+jwt` |
| `cty` | `vc` |
| `alg` | `EdDSA` (Ed25519, D16) or `ES256` (P-256) |
| `kid` | DID URL of the issuer's key, e.g. `did:web:adapters.propdata.org.uk:epc#key-1` |

**Payload:** the credential document itself (§2, §3), with no `proof` property. PDTF adds one JWT claim:

| Claim | Description |
|---|---|
| `cnf` | Holder public key ([RFC 7800](https://www.rfc-editor.org/rfc/rfc7800)), present only on holder-bound credentials. In PDTF the subject of a credential is usually an entity (a property, a title, a capacity) rather than the holder, so holder binding cannot rest on `credentialSubject.id` |

Registered claims that duplicate a credential property (`iss`, `jti`, `sub`, `iat`, `exp`) are not used. Where an implementation emits them, they MUST equal `issuer`, `id`, `credentialSubject.id`, `validFrom` and `validUntil`.

- **Verification.** Check `typ`; resolve `kid` through the issuer's DID ([03](/specs/03-did-methods/)) and confirm the key is under `assertionMethod`; verify the JWS; confirm `kid` belongs to `issuer`; check the `@context` values against the locally held, pinned set and any `relatedResource` digests (§10.7); validate `credentialSubject` against `credentialSchema`; check `credentialStatus` ([14](/specs/14-credential-revocation/)) and `validFrom` / `validUntil`; resolve the issuer's trust chain ([04](/specs/04-openid-federation/)).
- **Presentation and holder binding.** The holder presents credentials in a Verifiable Presentation secured as `vp+jwt`, carrying the verifier's `nonce` and `aud`. Its protected header has `typ` `vp+jwt`, `cty` `vp`, and `alg` as for a credential. `kid` is the DID URL of the holder's key, and MAY be left out where the key is the one in `cnf`. Where a presented credential has a `cnf`, the presentation MUST be signed with that key. Where it has none, the presentation MUST be signed with a key listed under `authentication` in the DID document of its `holder`. A presentation has one signature, so credentials bound to different keys are presented separately. This proves possession and prevents replay, and is the proof-of-control primitive that cross-party identity reuse relies on ([03 §10.5](/specs/03-did-methods/)). OpenID4VP 1.0's W3C format profiles cite VCDM 1.1, so PDTF publishes a profile note fixing the DCQL `format` value and `meta` for a JSON-LD VCDM 2.0 credential secured as `vc+jwt` (§13.4).
- **Data minimisation.** There is no per-field selective disclosure. Issuers split data into fine-grained credentials (§4.4 rule 6), and holders present only the credentials a verifier is entitled to (§7).

**Worked example — a holder-bound SellerCapacity credential.** Compact serialisation (base64url; truncated):

```text
eyJ0eXAiOiJ2Yytqd3QiLCJjdHkiOiJ2YyIsImFsZyI6IkVkRFNBIiwia2lkIjoiZGlkOndlYjpwbGF0Zm9ybS5leGFtcGxlLmNvbSNrZXktMSJ9
.eyJAY29udGV4dCI6WyJodHRwczovL3d3dy53My5vcmcvbnMvY3JlZGVudGlhbHMvdjIi…fQ
.<sig>
```

Decoded protected header:

```json
{ "typ": "vc+jwt", "cty": "vc", "alg": "EdDSA", "kid": "did:web:platform.example.com#key-1" }
```

Decoded payload:

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2"
  ],
  "id": "urn:pdtf:vc:3a2b1c7f-4e9d-4a5f-9c8b-1e0d2f3a4b5c",
  "type": ["VerifiableCredential", "SellerCapacityCredential"],
  "issuer": "did:web:platform.example.com",
  "validFrom": "2026-03-24T08:00:00Z",
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/v4/SellerCapacity.json",
    "type": "JsonSchema"
  },
  "credentialStatus": [{
    "id": "https://platform.example.com/status/capacity/1#94",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "94",
    "statusListCredential": "https://platform.example.com/status/capacity/1"
  }, {
    "id": "https://platform.example.com/status/capacity/s1#94",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "suspension",
    "statusListIndex": "94",
    "statusListCredential": "https://platform.example.com/status/capacity/s1"
  }],
  "credentialSubject": {
    "id": "urn:pdtf:capacity:7c9e6679-7425-40de-944b-e07fc1f90ae7",
    "seller": "did:web:platform.example.com:people:4f7a2c91",
    "transaction": "did:web:platform.example.com:transactions:tx-789",
    "sellersCapacity": { "capacity": "Legal Owner" },
    "dateBecameOwnerOrAuthority": "2014-06-01"
  },
  "evidence": [{
    "type": "UserAttestation",
    "source": "did:web:platform.example.com:people:4f7a2c91",
    "attestedAt": "2026-03-24T07:58:00Z",
    "method": "Seller onboarding"
  }],
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "roleRestricted",
    "pii": true,
    "roleRestrictions": ["Seller's Conveyancer", "Buyer's Conveyancer", "Estate Agent"]
  }],
  "cnf": { "jwk": { "kty": "OKP", "crv": "Ed25519", "x": "l8k…holderPubKey" } }
}
```

The entity's own `status` field, where it has one, stays inside `credentialSubject` and does not collide with anything at the top level.

Decoded presentation payload (`vp+jwt`, signed by the holder's `cnf` key):

```json
{
  "@context": ["https://www.w3.org/ns/credentials/v2"],
  "type": ["VerifiablePresentation"],
  "holder": "did:web:platform.example.com:people:4f7a2c91",
  "verifiableCredential": [{
    "@context": ["https://www.w3.org/ns/credentials/v2"],
    "type": ["EnvelopedVerifiableCredential"],
    "id": "data:application/vc+jwt,eyJ0eXAiOiJ2Yytqd3Qi…"
  }],
  "nonce": "b3f1c9…",
  "aud": "did:web:joneslegal.co.uk"
}
```

### 9.1 Optional addition — Data Integrity

*(Permitted alternative. The primary form in earlier drafts, and the one the current reference libraries implement.)*

An issuer MAY additionally make a PDTF credential available with an embedded [Data Integrity](https://www.w3.org/TR/vc-data-integrity/) proof (W3C Recommendation, 15 May 2025). It is never a substitute for the `vc+jwt` form, which the issuer MUST produce in every case (§2.4). Verifiers MAY support it, and a verifier that does not can always fall back to the `vc+jwt` form. Two cryptosuites are permitted: `eddsa-jcs-2022`, which signs the JCS-canonical JSON, and `ecdsa-rdfc-2019`, which signs the canonical RDF graph and so protects meaning directly rather than through context pinning, at the cost of JSON-LD expansion and RDF canonicalisation on every verification. Either way, Data Integrity requires the verifier to validate contexts against a locally held, approved set.

The rest of this section documents `eddsa-jcs-2022`.

**Why eddsa-jcs-2022:**
- **Ed25519 keys** (D16) — fast, small signatures, widely supported in the DID ecosystem
- **JCS (JSON Canonicalization Scheme)** — deterministic JSON serialisation for signing. No ambiguity about whitespace, key ordering, or Unicode normalisation.
- **W3C Recommendation** — part of the [EdDSA Cryptosuites v1.0](https://www.w3.org/TR/vc-di-eddsa/) specification.

### 9.2 Proof Structure

```json
{
  "proof": {
    "type": "DataIntegrityProof",
    "cryptosuite": "eddsa-jcs-2022",
    "verificationMethod": "did:web:adapters.propdata.org.uk:epc#key-1",
    "proofPurpose": "assertionMethod",
    "created": "2026-03-24T10:00:00Z",
    "proofValue": "z4oJ9Bvn..."
  }
}
```

| Field | Type | Description |
|-------|------|-------------|
| `type` | string | Always `"DataIntegrityProof"` |
| `cryptosuite` | string | `"eddsa-jcs-2022"` (or `"ecdsa-rdfc-2019"`) |
| `verificationMethod` | DID URL | Points to the issuer's public key in their DID document. Format: `{issuer-did}#{key-id}` |
| `proofPurpose` | string | Always `"assertionMethod"` for PDTF credentials |
| `created` | ISO datetime | When the proof was generated |
| `proofValue` | string | Multibase-encoded Ed25519 signature over two SHA-256 hashes joined: that of the JCS-canonicalised proof options (`proof` without `proofValue`), then that of the JCS-canonicalised document (without `proof`) |

### 9.3 Verification Flow

To verify a PDTF credential's proof:

1. **Extract proof** — remove the `proof` property from the credential document.
2. **Canonicalise and hash** — apply JCS (RFC 8785) to the proof without its `proofValue`, and to the remaining document. Hash each with SHA-256 and join the two, proof first, to give 64 bytes.
3. **Resolve verification method** — resolve the DID in `verificationMethod` to obtain the public key.
   - For `did:key`: self-resolving — the key is encoded in the DID itself.
   - For `did:web`: fetch the DID document from `https://{domain}/.well-known/did.json` (or the path-based resolution for subpath DIDs).
4. **Extract public key** — from the resolved DID document's `verificationMethod` array, find the entry matching the fragment (e.g. `#key-1`).
5. **Verify signature** — verify the Ed25519 signature (`proofValue`, multibase-decoded) against those 64 bytes using the public key. They are not hashed again.
6. **Check proof purpose** — confirm the key is listed under the DID document's `assertionMethod` relationship.

### 9.4 Key Rotation

When an issuer rotates keys:

1. New key is added to the DID document's `verificationMethod` array (e.g. `#key-2`).
2. New credentials reference `#key-2` in their `verificationMethod`.
3. Old key (`#key-1`) is retained in the DID document for a transition period (existing credentials still verify).
4. The old key is removed only when nothing it signed still needs verifying (below).

The DID document is the single source of truth for which keys are valid. Key rotation does not require re-issuing existing credentials.

**When an old key may be removed.** This is the single statement of the rule; 00 §7.2 and 03 §8.2.2 defer to it. An issuer MUST keep a key in its DID document while any credential that key signed is still within its `validUntil`, or has no `validUntil` and has not been re-issued under a current key. Revocation alone does not release a key: a revoked credential MUST stay verifiable, so that a relying party can show what was asserted, by whom and when. A key MAY be removed once every credential it signed has expired, or has been re-issued under a current key and the original revoked. A compromised key is the exception: it is removed at once, and what it signed is re-issued ([06 §12.4](/specs/06-key-management/)).

---

## 10. JSON-LD Context & Semantic Grounding

:::caution[Provisional: consultation Q-CREDENTIAL-FORMAT and Q-GROUNDING]
The `@context` is the carrier of meaning for every PDTF credential, not an optional overlay. It is how a credential's fields are grounded in shared ontologies, and grounding is what lets a verifier interpret a claim built to a schema it has never seen (§15.1). The grounding of the PDTF entity schemas is in progress: a first, pilot release exists, but nothing is yet published at the identifiers below (§10.6).
:::

### 10.1 Role of the Context

Every PDTF credential MUST carry an `@context` whose first two entries are:

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2"
  ]
}
```

1. **W3C VC v2 context** (`https://www.w3.org/ns/credentials/v2`) — the base credential vocabulary: `VerifiableCredential`, `issuer`, `credentialSubject`, `evidence`, `termsOfUse`, `credentialStatus`, `credentialSchema`, `proof`.
2. **PDTF v2 context** (`https://trust.propdata.org.uk/ns/pdtf/v2`) — PDTF credential types and the terms used by the entity schemas, each mapped to its grounding (§10.3).

An instrument response (§4.4) carries its instrument's context after the PDTF context, whoever publishes the instrument (§15.1).

A verifier is not required to run a JSON-LD processor. It MAY treat a credential as plain JSON in compacted form, provided it checks that the `@context` values are ones it recognises, as the W3C data model requires of JSON-only processing. A verifier that needs to interpret fields it does not recognise, or to reason across schemas, uses the grounding.

The context alone cannot carry every field's meaning. It maps a key to an IRI and can map a value to an IRI. It cannot say that the answer "Yes" to a yes/no question means the boolean `true` of a term. The context maps a field straight to its term only where JSON-LD expansion gives exactly the term's fact:

- the field value is the term's value, as with a storey count or a date; or
- every value the field can take maps to a code of the term.

Every other grounded field keeps a `pdtf:` identifier in the context, and its meaning is in its `x-semantic` annotation (§10.4). A verifier that wants meaning uses both artefacts. Both give the same facts for the fields the context maps to terms.

The PDTF context is generated from the v4 entity schemas, as the entity schemas themselves are generated from `v3/combined.json` ([01 §2.3](/specs/01-entity-graph/)), so the two cannot drift.

### 10.2 What the PDTF Context Defines

**Credential types:** `PropertyCredential`, `TitleCredential`, `SellerCapacityCredential`, `OfferCredential`, `GiftCredential`, `RepresentationCredential`, `TransactionRoleCredential`, `TransactionCredential`, `PropertyTitleLinkCredential`, `IdentityBindingCredential`, `PersonCredential`, `ReleaseCredential` (§7.10; not yet in the published context).

**Evidence types:** `ElectronicRecord`, `DocumentExtraction`, `UserAttestation`, `ProfessionalVerification`, `IdentityCheck`, `CredentialReference`.

**Terms of use types:** `PdtfAccessPolicy`.

**Entity properties**, used by the credentials that take an entity's shape and by the composed view:
- All Property entity paths (e.g. `energyEfficiency`, `environmentalIssues`, `heating`, `buildInformation`)
- All Title entity paths (e.g. `registerExtract`, `ownership`, `titleExtents`)
- SellerCapacity entity fields (`seller`, `title`, `sellersCapacity`, `dateBecameOwnerOrAuthority`)
- Offer entity fields (`buyers`, `offerId`, `amount`, `status`, `buyerCircumstances`)
- Gift entity fields (`donor`, `offerId`, `giftDetails`)
- Representation entity fields (`representative`, `representedParty`, `role`)
- TransactionRole entity fields (`participant`, `role`)
- PropertyTitleLink entity fields (`property`, `title`, `basis`)
- Transaction entity fields (`milestones`, `saleContext`, `property`, `titlesToBeSold`, `participants`)
- The `transaction` reference shared by every role-bearing relationship credential

**Evidence properties:** `source`, `retrievedAt`, `attestedAt`, `extractedAt`, `verifiedAt`, `method`, `apiEndpoint`, `requestId`, `documentHash`, `documentType`, `pageRange`, `formType`, `questionRef`, `professionalRole`, `firmDid`.

**Access policy properties:** those of §7.2. `mayBeReleased` is not yet in the published context.

### 10.3 Grounding: from Field to Meaning

Mapping a field to the nearest ontology class is categorisation, not grounding. "Has the property been flooded?" mapped to a generic hazard class tells a machine almost nothing. A field usually packs a whole proposition, so grounding takes it apart and anchors each part separately.

| Part | Question it answers | Typical anchors |
|---|---|---|
| Subject | What is this about? | `schema:Accommodation`, `schema:Person`, a statutory definition such as the registered estate |
| Thing or event | What thing, right or event? | `bot:Element`, a statute section |
| Kind | What sort of it? | a code-list or register value |
| Relation | How do the parts connect? | `schema:includesObject`, `dcterms:hasPart`, `geo:sfWithin` |
| Part or place | Where, or which part? | `bot:Space`, `bot:Storey`, a GeoSPARQL geometry |
| Time | When, or for how long? | `time:Instant`, `time:Interval`, `time:before` |
| Who says so | Whose assertion, from what? | `prov:wasAttributedTo`, `prov:wasDerivedFrom` |

For example, a fittings and contents form marks the kitchen cooker as excluded from the sale. The subject is the sale (`schema:Offer`); the relation is inclusion, negated (`schema:includesObject`); the thing is a cooker, from a product classification; the place is the kitchen (`bot:Space`); the attribution is the seller (`prov:wasAttributedTo`) and the source is the form (`prov:wasDerivedFrom`). Whether the cooker is fitted or freestanding is a separate fact about the same item.

The subject of a term is a PDTF entity ([01 §3.1](/specs/01-entity-graph/)) or an identified sub-record held inside one: the **building** that contains a property, a **lease** held under a title, a **document** in the property pack. A sub-record can be the subject of a fact without being the subject of a credential of its own. A fact held in one entity can be about another: a property's marketed tenure is a fact about the title being sold. Until the entity graph defines stable keys for sub-records, a sub-record is addressed by its entity and a JSON Pointer.

Four rules govern how a part is anchored.

1. **Standards first, in a fixed order.** For a **legal concept**, the law of England and Wales comes first: a service charge, a restriction or a listed building is what the statute or the register says it is, and it is not mapped to a concept of another country's law. For every other part, take the first that fits: (1) an exact or close term from a standards body, such as W3C (PROV-O, OWL-Time, BOT, ODRL, ORG, Dublin Core), schema.org, OGC GeoSPARQL, EU INSPIRE, OASIS LegalRuleML, EDM Council FIBO or QUDT; (2) a UK statutory definition or authority-register identifier, such as a legislation.gov.uk section, the HM Land Registry register structure, planning.data.gov.uk, the EPC register or the National Heritage List for England; (3) only then a provisional term (§10.5), carrying broader, narrower or related mappings to the nearest standard terms. A statutory definition is often the strongest grounding available: "a relevant building under the Building Safety Act 2022" means exactly what the Act says.
2. **A form is where a fact came from, never the fact.** A form, its sections, its questions and an answer are provenance for the facts derived from them. An instrument response carries them in its `credentialSchema` and its answers (§4.4), and never in a term. An answer name has a published identifier and definition of its own ([19 §6](/specs/19-instruments/)), but it identifies the question asked and is not a term. A term such as "TA10 kitchen appliance" is form-shaped and is re-decomposed. Only a fact about a document itself (it is in the pack, signed, complete) names the document.
3. **The assertion is separate from its provenance.** `credentialSubject` holds the domain facts, or the answers they are derived from (§4.4), and never who says so. Who says so and on what basis are carried by `issuer` and `evidence`, which ground in PROV-O: the issuer as `prov:wasAttributedTo`, an evidence source as `prov:wasDerivedFrom`. Words such as "seller discloses" or "awaiting response" never appear in a subject term.
4. **Absence is unknown.** Terms are open-world by default: the absence of a claim that a property has a private water supply does not mean it has none. A term is closed-world only where an authority says, in words that can be quoted, that silence decides, such as a register on which no notice of a given right is entered. The grounding records each term's world assumption and its source.

Grounding uses the standards for their **patterns** as well as their terms: the modelling shapes their communities have already argued over. ISO 19152 LADM is used for its structure only: no official machine-readable form of it was found on 30 December 2026, so it offers no identifiers to anchor to. Covenants take LADM's taxonomy (a restriction on a registered unit), LegalRuleML's deontic relation (obligation or prohibition) and ODRL's constraint (a condition that can be tested). Building elements and spaces take W3C BOT's containment. Attribution takes PROV-O. A coarse anchor can hide a distinction that matters: "statutory height" for building safety and "height to the highest point" both map naively to one INSPIRE height property, and each needs its own narrower term recording its reference points.

**Vocabularies with special treatment.** A vocabulary generated from the PDTF schema itself cannot ground it, because the meaning would point back at the schema. Such vocabularies are kept as crosswalks, never as anchors. Licensed industry data models are cited by their public entity names only, unless their licence allows more.

### 10.4 Publication Artefacts

The grounding is published in versioned releases at stable, resolvable identifiers, as five artefacts:

| Artefact | Format | Purpose |
|---|---|---|
| Context | JSON-LD 1.1 | Maps each grounded field to its PDTF term IRI, and every other key to a `pdtf:` identifier (§10.1). The context MUST NOT map a field straight to a standard's IRI, even on an exact match: equivalence belongs in the mapping set, so the meaning of an issued credential never changes when a mapping does. |
| Mapping set | [SSSOM](https://mapping-commons.github.io/sssom/) | One row per mapping between a PDTF term and a standard term, with the predicate (`skos:exactMatch`, `skos:closeMatch`, `skos:broadMatch`, `skos:narrowMatch`, `skos:relatedMatch`), the justification and the author. An `exactMatch` row is also published as `owl:equivalentProperty` in the terms release. Retired terms stay in the set with what replaced them. |
| Terms | SKOS / OWL | PDTF terms: label, definition, subject type, datatype or code list, unit, world assumption, authority level and status (§10.5), and the term's decomposition, with each part's anchor. |
| Schema annotations | `x-semantic` keyword in each v4 entity schema | Each field's grounding as PDTF term IRIs, never anchors: the terms it asserts and their subject type, value mappings ("No" to boolean false, "England" to the code for England), and the terms it must not be mistaken for. A value that is not mapped asserts nothing. |
| Answer names | SKOS, with one JSON-LD context per instrument | Each answer name in each instrument ([19 §6](/specs/19-instruments/)): identifier, label, plain-English definition, the instrument and question it comes from, and what each answer states: the term, its value and the entity it is about, or the reason it states none. Published with the terms, as part of the same vocabulary. |

Consumers that reason over facts key on term identifiers, not on schema paths, and the anchors live in the mapping set. When a standards body adopts a term, or shows that an existing standard already covers one, the mapping changes and nothing keyed on the term does.

PDTF terms are published under `https://trust.propdata.org.uk/ns/terms/`. That namespace carries no status, so a term keeps its IRI from candidate to deprecated. The decomposition is part of the term, not of the mapping set: a mapping says how one term relates to another, while a decomposition says what a term is made of.

**The guarantee for extensions.** A field added to a PDTF entity schema ships with its grounding in the same release. A verifier that has never seen the extension can still interpret it, by resolving its term through the published context and mapping set.

### 10.5 Provisional Terms, Authority and Lifecycle

Where no published term fits, a **provisional term** MAY be minted. It carries a stable identifier, a label and definition, its decomposition with each part's anchor, its mappings to the nearest standard terms with justifications, its world assumption, and evidence of use. A provisional term is published in a namespace that names its publisher. It is a candidate, not a standard, and is never presented as one.

Provisional terms fall into two kinds. **Property-transaction terms** exist because conveyancing needs them: an estate rentcharge affecting a property, shared-ownership staircasing, a leasehold management pack, degree of annexation. They need a governed home in the property-data community. **General terms** were minted only because no ontology had them, though they are not about property: kinds of building work, fixtures and contents, a private water supply, an invasive plant. They belong with a body others already trust, for example W3C Linked Building Data or Uniclass for building works, GS1 for products, INSPIRE or the Drinking Water Inspectorate for utilities.

**Authority.** Ontologies differ chiefly in authority. Every term records its level, and its status at that level.

| Level | Who publishes | Examples | Weight |
|---|---|---|---|
| Legislature | Parliament, via legislation.gov.uk | "relevant building" (Building Safety Act 2022); planning obligation (Town and Country Planning Act 1990, s.106) | Definitive |
| Regulator | Statutory registers and regulators | HM Land Registry register structure, EPC register, planning.data.gov.uk, Environment Agency flood zones | Definitive within its scope |
| Industry best practice | Standards bodies and industry bodies | W3C, ISO and OGC vocabularies; industry data models; industry forms and lender requirements | Agreed practice |
| Organisation | One organisation's published vocabulary | A feed schema, a lender's own criteria, provisional terms | That organisation's view |
| Team or individual | Working vocabularies | Not used for grounding | None |

A relying party SHOULD know the authority level of the terms a decision rests on. A decision that would clear a serious risk SHOULD rest on legislature, regulator or industry-level terms, and one that rests on an organisation-level candidate says so.

**Lifecycle.**

1. **Candidate** (organisation level). Minted with definition, decomposition, mappings and evidence of use.
2. **Proposed.** Submitted to a harmonisation process, with its SSSOM mapping set and evidence of use.
3. **Harmonised**, with one of three outcomes. *Replaced*: an equivalent already exists, and the term is deprecated in its favour (`skos:exactMatch`, `dcterms:isReplacedBy`). *Adopted*: no equivalent exists, and the term moves to industry level under shared governance. *Scoped*: both exist and genuinely differ, so both stay, with explicit scope boundaries and mappings.
4. **Deprecated.** Kept resolvable and never reused.

Every step is a mapping change. No credential is reissued and no schema path changes when a term moves level.

**Harmonisation route.** Candidate routes include an industry data-model harmonisation process with published levels of authority and outcomes like those above (OSCRE's is one), with general terms taken to the standards bodies that own their domains. The route is an open question (§13.4). Because fields map only to PDTF term IRIs, adopting a term from another data model, or from a later version of one, is a change to the mapping set alone.

### 10.6 Status of the Grounding Work

Work is under way to ground every instrument, and the v4 entity schemas ([01 §3.1](/specs/01-entity-graph/)), in existing ontologies, and to propose terms where none exists. Drafts are in the `@pdtf/schemas` package on its `dev` channel. In `3.6.0-dev.67`, on 2 January 2027, there are 19 instruments with 2,165 questions: 1,702 state a term, and the other 463 give a reason ([19 §6](/specs/19-instruments/)). There are 898 terms. A standard term is mapped for 219 of them, none as an exact match, and a search of the standards found none for the rest. The parts the terms are made of fare better: 1,914 of 2,794 are anchored in a published source outside PDTF ([20 §5](/specs/20-meaning/)). Until the grounding is published at `trust.propdata.org.uk`:

- the published PDTF context maps every term to a `pdtf:` IRI, as in the excerpt in §10.8, and those IRIs are identifiers only, carrying no grounding of their own;
- the `x-semantic` annotations, the context, the terms and the mapping set are available only in the package;
- every term is a candidate at organisation level, and every anchor and mapping is unreviewed;
- the instruments, their answer names and their contexts are drafts in the package, and none has been published at its address;
- the framework's own model (sub-spec [16](/specs/16-framework-ontology/)) has the same status: it is generated beside the terms, as an ontology with its rules and access policy, and is a draft in the package;
- figures about coverage, where quoted, describe the share of anchored parts that point at a published standard, not the correctness of the anchors.

Every choice of standard is provisional until it has been reviewed by ontology and property-data specialists.

### 10.7 Context Hosting

Context documents are hosted under `https://trust.propdata.org.uk/ns/pdtf/` and MUST be:
- **Immutable** for a given version. Once published, a context version does not change. New terms go into a new version.
- **Versioned.** Each release has its own URL (e.g. `v2`, `v2.1`).
- **Integrity-protected.** A credential that references a context MAY pin it with a digest, and verifiers SHOULD ship known context versions locally rather than fetch them at verification time.
- **Available.** Hosted as static, CDN-backed files.

The mapping set, term releases, answer-name definitions and instrument contexts follow the same rules. Instrument contexts are hosted under `https://trust.propdata.org.uk/ns/instruments/`.

### 10.8 Context Document Structure (Excerpt)

```json
{
  "@context": {
    "@version": 1.1,
    "pdtf": "https://trust.propdata.org.uk/ns/pdtf/v2#",
    
    "PropertyCredential": "pdtf:PropertyCredential",
    "TitleCredential": "pdtf:TitleCredential",
    "SellerCapacityCredential": "pdtf:SellerCapacityCredential",
    "OfferCredential": "pdtf:OfferCredential",
    "GiftCredential": "pdtf:GiftCredential",
    "RepresentationCredential": "pdtf:RepresentationCredential",
    "TransactionRoleCredential": "pdtf:TransactionRoleCredential",
    "TransactionCredential": "pdtf:TransactionCredential",
    "IdentityBindingCredential": "pdtf:IdentityBindingCredential",
    "PersonCredential": "pdtf:PersonCredential",
    
    "ElectronicRecord": "pdtf:ElectronicRecord",
    "DocumentExtraction": "pdtf:DocumentExtraction",
    "UserAttestation": "pdtf:UserAttestation",
    "ProfessionalVerification": "pdtf:ProfessionalVerification",
    "IdentityCheck": "pdtf:IdentityCheck",
    "CredentialReference": "pdtf:CredentialReference",
    
    "PdtfAccessPolicy": "pdtf:PdtfAccessPolicy",
    "confidentiality": "pdtf:confidentiality",
    "pii": {"@id": "pdtf:pii", "@type": "http://www.w3.org/2001/XMLSchema#boolean"},
    "roleRestrictions": {"@id": "pdtf:roleRestrictions", "@container": "@set"},
    "recipients": {"@id": "pdtf:recipients", "@type": "@id", "@container": "@set"},
    "relyingParty": {"@id": "pdtf:relyingParty", "@type": "@id"},
    "relianceTerms": {"@id": "pdtf:relianceTerms", "@type": "@id"},
    "relianceBasis": "pdtf:relianceBasis",
    "relianceFor": {"@id": "pdtf:relianceFor", "@type": "@id"},
    "sourceAsOf": {"@id": "pdtf:sourceAsOf", "@type": "http://www.w3.org/2001/XMLSchema#dateTime"},
    
    "seller": {"@id": "pdtf:seller", "@type": "@id"},
    "buyers": {"@id": "pdtf:buyers", "@type": "@id"},
    "donor": {"@id": "pdtf:donor", "@type": "@id"},
    "representative": {"@id": "pdtf:representative", "@type": "@id"},
    "representedParty": {"@id": "pdtf:representedParty", "@type": "@id"},
    "participant": {"@id": "pdtf:participant", "@type": "@id"},
    "transaction": {"@id": "pdtf:transaction", "@type": "@id"},
    "title": {"@id": "pdtf:title", "@type": "@id"},
    "property": {"@id": "pdtf:property", "@type": "@id"},
    "titlesToBeSold": {"@id": "pdtf:titlesToBeSold", "@container": "@list", "@type": "@id"},
    "participants": {"@id": "pdtf:participants", "@container": "@list"},
    "offerId": "pdtf:offerId",
    "sellersCapacity": "pdtf:sellersCapacity",
    "giftDetails": "pdtf:giftDetails",
    
    "dateBecameOwnerOrAuthority": {"@id": "pdtf:dateBecameOwnerOrAuthority", "@type": "http://www.w3.org/2001/XMLSchema#date"},
    "verifiedAt": {"@id": "pdtf:verifiedAt", "@type": "http://www.w3.org/2001/XMLSchema#dateTime"},
    "status": "pdtf:status",
    "role": "pdtf:role",
    "scope": {"@id": "pdtf:scope", "@container": "@set"},
    "purpose": "pdtf:purpose",
    "amount": {"@id": "pdtf:amount", "@type": "http://www.w3.org/2001/XMLSchema#decimal"},
    "currency": "pdtf:currency",
    
    "source": "pdtf:source",
    "retrievedAt": {"@id": "pdtf:retrievedAt", "@type": "http://www.w3.org/2001/XMLSchema#dateTime"},
    "attestedAt": {"@id": "pdtf:attestedAt", "@type": "http://www.w3.org/2001/XMLSchema#dateTime"},
    "extractedAt": {"@id": "pdtf:extractedAt", "@type": "http://www.w3.org/2001/XMLSchema#dateTime"},
    "method": "pdtf:method",
    "documentHash": "pdtf:documentHash",
    "credentialId": {"@id": "pdtf:credentialId", "@type": "@id"},
    "credentialDigest": "pdtf:credentialDigest",
    "statusCheckedAt": {"@id": "pdtf:statusCheckedAt", "@type": "http://www.w3.org/2001/XMLSchema#dateTime"},
    "documentType": "pdtf:documentType",
    "documentIssuer": "pdtf:documentIssuer",
    "documentReference": "pdtf:documentReference",
    "datasets": {"@id": "pdtf:datasets", "@container": "@set"},
    "releasedAt": {"@id": "pdtf:releasedAt", "@type": "http://www.w3.org/2001/XMLSchema#date"},
    "formType": "pdtf:formType",
    "questionRef": "pdtf:questionRef",
    "professionalRole": "pdtf:professionalRole",
    "firmDid": {"@id": "pdtf:firmDid", "@type": "@id"},
    
    "energyEfficiency": "pdtf:energyEfficiency",
    "environmentalIssues": "pdtf:environmentalIssues",
    "heating": "pdtf:heating",
    "buildInformation": "pdtf:buildInformation",
    "residentialPropertyFeatures": "pdtf:residentialPropertyFeatures",
    "fixturesAndFittings": "pdtf:fixturesAndFittings",
    "councilTax": "pdtf:councilTax",
    "connectivity": "pdtf:connectivity",
    "registerExtract": "pdtf:registerExtract",
    "milestones": "pdtf:milestones",
    "saleContext": "pdtf:saleContext",
    "buyerCircumstances": "pdtf:buyerCircumstances",
    
    "profile": {"@id": "pdtf:profile", "@container": "@set"}
  }
}
```

**Note:** This is an excerpt. The full context will include all Property, Title, and other entity fields. It is generated from the v4 entity schemas. Every term here maps to a `pdtf:` IRI pending the first grounding release (§10.6). After it, a grounded field maps to its PDTF term IRI (`https://trust.propdata.org.uk/ns/terms/…`), and relations to standard terms are carried in the mapping set.

---

## 11. Full Examples

### 11.1 Data Credentials

The complete examples of data credentials are where their types are defined: an energy performance certificate and a seller's form in §3.2, and a title register in §3.3. The examples below are of relationship credentials, which answer no instrument.

### 11.2 SellerCapacityCredential (Thin Claim)

A complete ownership credential — thin assertion only, no duplicated title data:

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2"
  ],
  "id": "urn:pdtf:vc:3a2b1c7f-4e9d-4a5f-9c8b-1e0d2f3a4b5c",
  "type": ["VerifiableCredential", "SellerCapacityCredential"],
  "issuer": "did:web:platform.example.com",
  "validFrom": "2026-03-18T09:00:00Z",
  "credentialSubject": {
    "id": "urn:pdtf:capacity:7c9e6679-7425-40de-944b-e07fc1f90ae7",
    "seller": "did:web:platform.example.com:people:4f7a2c91",
    "transaction": "did:web:platform.example.com:transactions:tx-789",
    "sellersCapacity": { "capacity": "Legal Owner" },
    "dateBecameOwnerOrAuthority": "2014-06-01"
  },
  "evidence": [
    {
      "type": "ElectronicRecord",
      "source": "landregistry.data.gov.uk",
      "retrievedAt": "2026-03-18T08:55:00Z",
      "method": "OC1 proprietorship name match"
    },
    {
      "type": "UserAttestation",
      "source": "did:web:platform.example.com:people:4f7a2c91",
      "attestedAt": "2026-03-18T08:50:00Z",
      "method": "SellerCapacity declaration during onboarding"
    }
  ],
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "roleRestricted",
    "pii": true,
    "roleRestrictions": ["Seller's Conveyancer", "Buyer's Conveyancer", "Estate Agent"]
  }],
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/v4/SellerCapacity.json",
    "type": "JsonSchema"
  },
  "credentialStatus": {
    "id": "https://api.platform.example.com/status/ownership/list-001#892",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "892",
    "statusListCredential": "https://api.platform.example.com/status/ownership/list-001"
  }
}
```

### 11.3 RepresentationCredential

A complete representation credential — seller instructs a conveyancer, whose firm is on the Transaction roster:

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2"
  ],
  "id": "urn:pdtf:vc:1c7f3a2b-9d4e-4f6a-8b7c-0d1e2f3a4b5c",
  "type": ["VerifiableCredential", "RepresentationCredential"],
  "issuer": "did:web:platform.example.com:people:4f7a2c91",
  "validFrom": "2026-03-15T11:00:00Z",
  "credentialSubject": {
    "id": "urn:pdtf:representation:a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
    "representative": "did:web:platform.example.com:people:e18a5b37",
    "representedParty": "did:web:platform.example.com:people:4f7a2c91",
    "role": "Seller's Conveyancer",
    "transaction": "did:web:platform.example.com:transactions:tx-789"
  },
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "roleRestricted",
    "pii": true,
    "roleRestrictions": ["Seller's Conveyancer", "Buyer's Conveyancer"]
  }],
  "credentialSchema": {
    "id": "https://trust.propdata.org.uk/schemas/v4/Representation.json",
    "type": "JsonSchema"
  },
  "credentialStatus": {
    "id": "https://api.platform.example.com/status/representation/list-001#334",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "334",
    "statusListCredential": "https://api.platform.example.com/status/representation/list-001"
  }
}
```

---

## 12. Migration from Verified Claims

### 12.1 Overview

The current PDTF v1 system uses an OIDC-derived verified claims model. Each claim has a path (`claimPath`), a value (`claimValue`), and verification metadata (`verification`). PDTF 2.0 replaces this with W3C Verifiable Credentials.

This section provides a detailed mapping to guide the migration.

### 12.2 Structural Mapping

| v1 Verified Claim Field | v2 VC Equivalent | Notes |
|------------------------|------------------|-------|
| `claimPath` | The instrument's question, and the term its answer states | A v1 path did two jobs: it said what was asked and where the value belongs. The question keeps the first (§4.4), and the composed view the second (§12.3) |
| `claimValue` | The answer, in `credentialSubject` | In the source's or form's own words |
| `verification.trust_framework` | `issuer` DID + OpenID Federation trust resolution | Trust is cryptographic, not framework-declared |
| `verification.time` | `validFrom` | When the verification/assertion was made |
| `verification.evidence` | `evidence` | Simplified — see §6 |
| `verification.evidence[].type` (`electronic_record`) | `evidence[].type` (`ElectronicRecord`) | PascalCase, simplified fields |
| `verification.evidence[].type` (`document`) | `evidence[].type` (`DocumentExtraction`) | Renamed, flattened |
| `verification.evidence[].type` (`vouch`) | `evidence[].type` (`ProfessionalVerification`) | Renamed, clearer semantics |
| `verification.evidence[].record.source.name` | `evidence[].source` | Flattened — no nested `record.source` |
| `verification.evidence[].record.created_at` | `evidence[].retrievedAt` | Renamed for clarity |
| `verification.evidence[].document.issuer.name` | `evidence[].source` | Flattened |
| `verification.evidence[].document.document_details` | `evidence[].documentType`, `evidence[].documentHash` | Key fields extracted, rest dropped |
| `verification.evidence[].voucher.name` | `evidence[].source` (DID) | Person/org name → DID reference |
| `verification.evidence[].attestation` | `evidence[].notes` (ProfessionalVerification) | Free text preserved |
| `terms_of_use.confidentiality` | `termsOfUse[].confidentiality` | Same semantics |
| `terms_of_use.pii` | `termsOfUse[].pii` | Same semantics |
| `terms_of_use.roleRestrictions` | `termsOfUse[].roleRestrictions` | Same semantics, same values |
| *(no equivalent)* | `credentialStatus` | **New** — revocation support |
| *(no equivalent)* | `proof` | **New** — cryptographic signature |
| *(no equivalent)* | `@context` | **New** — JSON-LD context |
| `verifiedClaim.id` | `id` (optional) | Credential identifier |

### 12.3 Path Mapping

The `claimPath` in v1 uses the v3 schema paths. Each has a place in the composed view of an entity, which is where a fact derived from a response is written. For the types that answer no instrument, it is also the path in `credentialSubject`:

| v1 claimPath | v2 credential | Path in the entity schema |
|-------------|-----------|--------------------------|
| `/propertyPack/energyEfficiency/certificate/currentEnergyRating` | PropertyCredential | `energyEfficiency.certificate.currentEnergyRating` |
| `/propertyPack/heating/heatingSystem/heatingType` | PropertyCredential | `heating.heatingSystem.heatingType` |
| `/propertyPack/environmentalIssues/flooding/floodZone` | PropertyCredential | `environmentalIssues.flooding.floodZone` |
| `/propertyPack/buildInformation/buildDate` | PropertyCredential | `buildInformation.buildDate` |
| `/propertyPack/fixturesAndFittings/bathroom/items` | PropertyCredential | `fixturesAndFittings.bathroom.items` |
| `/propertyPack/address/line1` | PropertyCredential | `address.line1` |
| `/propertyPack/titlesToBeSold/0/registerExtract/proprietorship` | TitleCredential | `registerExtract.proprietorship` |
| `/propertyPack/titlesToBeSold/0/titleNumber` | TitleCredential | *(part of subject ID)* |
| `/propertyPack/ownership/ownershipsToBeTransferred/0/ownershipType` | TitleCredential | `ownership.ownershipType` |
| `/status` | TransactionCredential | `status` |
| `/milestones/saleAgreed` | TransactionCredential | `milestones.saleAgreed` |
| `/offers/{id}/amount` | OfferCredential | `amount` |
| `/offers/{id}/status` | OfferCredential | `status` |
| `/participants/0/name` | *(Person entity — not a VC path)* | *(Person entities are not claimPath-based)* |

### 12.4 Migration Strategy

The migration is not a big-bang cutover. It follows the dual state assembly approach (see [00 — Architecture Overview §8](/specs/00-architecture-overview/)):

1. **Phase 1:** Continue issuing v1 verified claims. `composeStateFromClaims` works unchanged.
2. **Phase 2:** Begin issuing VCs in parallel. Each adapter produces both a v1 claim and a v2 VC for the same data. `composeV3StateFromGraph` runs in shadow mode, output compared against `composeStateFromClaims`.
3. **Phase 3:** Once outputs match consistently, switch internal consumers to `composeV3StateFromGraph` (or `composeV4StateFromGraph` for new consumers).
4. **Phase 4:** Stop issuing v1 verified claims. All data is VC-only.

The migration is per-adapter, not all-at-once. The EPC adapter migrates first (just rebuilt, natural candidate), then HMLR, then others.

### 12.5 Claim Grouping

In v1, each `claimPath:claimValue` pair is an independent claim. In v2, the answers a source gave at one time are one response, in one credential. The grouping follows the instrument: an energy performance certificate is one credential, and a title register is another.

**v1 (4 separate claims):**
```json
[
  { "claimPath": "/propertyPack/energyEfficiency/certificate/currentEnergyRating", "claimValue": "C" },
  { "claimPath": "/propertyPack/energyEfficiency/certificate/currentEnergyEfficiency", "claimValue": 72 },
  { "claimPath": "/propertyPack/energyEfficiency/certificate/lodgementDate", "claimValue": "2024-01-15" },
  { "claimPath": "/propertyPack/energyEfficiency/certificate/certificateNumber", "claimValue": "1234-5678-9012-3456-7890" }
]
```

**v2 (1 credential):**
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
      "currentEnergyEfficiency": 72
    }
  }
}
```

This is more natural, more efficient (one signature instead of four), and keeps together what the source said together. The certificate's number and date move to `evidence`, because they identify the record (§6.4.1).

---

## 13. Open Questions

### 13.1 For Implementer Discussion

1. **D5: Sparse objects + dependency pruning vs section-level REPLACE.** *Decided (§5.7):* MERGE with schema-driven pruning.

2. **Credential granularity for seller forms.** *Resolved by [00 §14.1 Q1.2](/specs/00-architecture-overview/):* not prescribed. An issuer MAY issue a form submission as one credential or one per section, and SHOULD split data of different confidentiality classes into separate credentials, because `termsOfUse` applies to a whole credential (§7). Separate credentials allow finer-grained revocation and re-attestation; one credential is simpler to issue. MERGE with pruning (§5.7) composes either correctly.

3. **termsOfUse defaults.** *Resolved (§7.1):* no defaults; every credential MUST state its policy. The original question: Should there be default access policies per credential type, or must every credential explicitly declare its termsOfUse? Defaults reduce boilerplate but add implicit behaviour.

4. **Evidence granularity.** *Resolved (§6.1):* per credential, and required unless the issuer is the source of the claims. Data with different evidence goes in separate credentials. The original question: Should evidence be per-credential (current design) or per-path within a credential? Per-credential is simpler but means all paths in a credential share the same evidence metadata. Per-path is more precise but adds significant complexity.

5. **Credential ID assignment.** *Resolved by [00 §14.1 Q3.3](/specs/00-architecture-overview/):* every credential MUST carry an `id`, because state assembly needs it for deduplication. The correlation risk is mitigated as described in §14.7, not by omitting the `id`.

### 13.2 Architectural

6. **Multi-credential merge conflicts.** *Resolved by [00 §14.1 Q1.3](/specs/00-architecture-overview/):* PDTF does not prescribe conflict resolution, and every credential remains available for inspection. The reference composer's default, higher trust level first and then the later `validFrom`, is stated in [07 §7](/specs/07-state-assembly/).

7. **Credential versioning.** *Answered by [14 §16.1](/specs/14-credential-revocation/) (proposed):* a new credential does not refer to an earlier one. State assembly works out which is current, and the issuer revokes the earlier one where it should no longer be accepted.

8. **Status list sizing.** How many credentials per status list? The W3C spec suggests 16KB minimum (131,072 bit positions). Is that sufficient for PDTF's expected credential volume per issuer?

9. **Context evolution.** How do we handle adding new property data paths to the JSON-LD context without breaking existing credentials? JSON-LD's open-world assumption helps, but tooling may not handle unknown terms gracefully.

### 13.3 Internal (Platform)

10. **Custodial signing for user attestations.** The account provider holds the person's key and signs for them. Is this semantically honest? Should a different proof mechanism (e.g. counter-signature) make the custodial relationship explicit? *Working assumption (provisional, with consultation Q-CONSUMER-WALLET):* §3.2.1. The person is the issuer, under a `did:web` the provider hosts, and the DID document names the provider as `controller`, so the custody is stated in the record rather than hidden by it.

11. **Adapter credential caching.** Should adapters cache issued credentials (return the same VC for repeated requests for the same data) or always issue fresh ones? Caching is efficient but means the adapter stores credentials. Fresh issuance is stateless but means multiple VCs for the same data.

12. **Person/Organisation VCs.** *Answered for people by §3.10 (proposed):* a PersonCredential carries a person's own statement of their details, or the results of a check of them. Earlier drafts left personal details out, as identity data. They are attributes of the Person entity, and until a check confirms them the person is their source. Still open for organisations: should an Organisation have a credential of its own, or is its DID and its entry in the graph enough?

14. **Withdrawing a predecessor's release.** Should a new representative be able to withdraw a release made by the one before (§7.10, D49)? Today only the releaser can withdraw it, and the issuer can revoke the original.

### 13.4 Credential Format & Securing Mechanism

*(New — July 2026, following a review of the GOV.UK Wallet and eIDAS 2.0 credential-format commitments.)*

13. **Primary credential format: Data Integrity (JSON-LD) vs SD-JWT-VC vs mdoc.** §2.4/§9/§10 then committed to embedded **Data Integrity proofs over JSON-LD**. The wallet ecosystem PDTF must interoperate with points elsewhere:

    - **GOV.UK Wallet** mandates **`mdoc`** (ISO/IEC 18013-5) for new credentials; JSON-LD JWT-VC is a legacy exception only, and neither SD-JWT-VC nor JSON-LD Data Integrity is otherwise surfaced.
    - **eIDAS 2.0** mandates **SD-JWT-VC + mdoc**; W3C VCDM is optional (EAAs only). **OpenID4VC HAIP** profiles SD-JWT-VC + mdoc.
    - Selective disclosure — dismissed as "not needed" in §2.4 — is in fact relevant to property **data minimisation** and is native to SD-JWT-VC/mdoc but not to plain Data Integrity.

    **Two layers to decide separately:**
    1. *Identity ingestion* (GOV.UK-verified identity → `Person.identityBinding`, and the cross-party reuse in [03 §10.5](/specs/03-did-methods/)): PDTF must be able to **verify `mdoc` via OpenID4VP** (plus One Login OIDC) regardless — this is forced by the wallet.
    2. *PDTF's own property credentials* (Property, Title, SellerCapacity, …): free choice. Leading candidate is **SD-JWT-VC** (JSON, native selective disclosure, EU-aligned, HAIP-profiled), keeping **mdoc** confined to the identity boundary.

    **Provisional decision (July 2026, superseded below).** §2.4/§9/§10 then documented **SD-JWT-VC as the primary securing mechanism + mdoc at the GOV.UK identity boundary** (dual-format, mirroring HAIP/eIDAS); Data Integrity / JSON-LD is demoted to a superseded fallback and an optional semantic overlay. AI-agent legibility is *not* a discriminator here — agents read the composed entity graph over the API, not raw credentials.

    **Open at the time:**
    - Confirm SD-JWT-VC against the GOV.UK Wallet's current published format list, and ratify via consultation **Q-CREDENTIAL-FORMAT** before locking in.
    - **Revocation:** SD-JWT-VC uses the IETF **Token Status List** (`status` claim), not W3C BitstringStatusList. Sub-spec 14 now states this ([14 §1.1](/specs/14-credential-revocation/)), and §8 defers to it.
    - **Example migration:** the §3.2 examples and the §9 worked example are in SD-JWT-VC form. The remaining inline credential examples (§3.3–3.8, §11) still show the superseded JSON-LD + `DataIntegrityProof` serialisation. They need reissuing as SD-JWT-VC, with the claims model unchanged.
    - **Ripple:** 00 §4.4, 03, 04, 06, 13, 14, 15 and the documentation site now defer to §2.4. Their remaining Data Integrity material is labelled as the superseded representation, or as the current state of the reference libraries, which implement Data Integrity only.
    - Decide whether PDTF keeps the optional JSON-LD `@context` overlay for linked-data / ontology tooling, or drops it entirely.

    **Revised provisional decision (December 2026, adopted in this draft).** The working assumption moves to the **W3C VC Data Model 2.0 in compacted JSON-LD, secured as `vc+jwt`** (VC-JOSE-COSE), with Data Integrity (`eddsa-jcs-2022`, `ecdsa-rdfc-2019`) permitted as an embedded alternative, and the **W3C Bitstring Status List** for revocation (§2.4, §8, §9). The last bullet above decided it: the `@context` is kept, and made required, because it is how each field is grounded in shared ontologies (§10), and grounding is what lets claims built to different property-data schemas interoperate (§15.1). SD-JWT VC has no equivalent. The SD-JWT VC case remains sound for identity credentials, so mdoc and SD-JWT VC are accepted as first-class in their own formats (§15.2) rather than confined to an identity boundary.

    **Narrowed (8 December 2026).** Issuers MUST issue `vc+jwt`; Data Integrity MAY be added alongside it but never replaces it (§2.4, §9.1). Two optional forms would have forced every verifier to support both to be sure of reading any credential. Q20's securing-form question is answered provisionally on that basis; the SD-JWT VC question stays open.

    **Still open:**
    - Ratify via consultation **Q-CREDENTIAL-FORMAT**, which now asks a narrower question: the JSON-LD data model and mandatory `vc+jwt` are the working assumption, and the open choices are whether Data Integrity should remain a permitted addition and whether PDTF should also define an SD-JWT VC form of its person-centric credentials for wallets that hold only HAIP formats.
    - **Protocol profile.** OpenID4VP 1.0 defines `jwt_vc_json` (not JSON-LD) and `ldp_vc`, both against VCDM 1.1. PDTF needs a profile note, or an erratum upstream, for presenting a JSON-LD VCDM 2.0 credential secured as `vc+jwt`. OpenID4VCI's `jwt_vc_json-ld` serves issuance.
    - **Holder binding.** `cnf` in the `vc+jwt` claims set, proven by a holder-signed `vp+jwt` (§9), needs confirming against VC-JOSE-COSE and the OpenID4VP profile.
    - **Key algorithm.** D16 (Ed25519) stands, and `ES256` is now also permitted. Whether ES256 should become the default, for HSM and FIPS reach and HAIP alignment, is open.
    - **Reference libraries** implement Data Integrity `eddsa-jcs-2022` only. They move to `vc+jwt` as the issuing path, keeping Data Integrity as an optional addition. They need Bitstring Status List credentials secured as `vc+jwt`, `credentialSchema` validation and context pinning.
    - **Examples.** Done (December 2026): the inline examples in §3, §8 and §11 now show the credential document as the `vc+jwt` payload, without `proof`. §9.2 keeps one Data Integrity example. Some predate the `credentialSchema` requirement.

---

## 14. Implementation Notes

### 14.1 Reference Libraries

The following reference implementations support this spec:

| Library | Purpose | Status |
|---------|---------|--------|
| `@pdtf/vc-builder` | Create and sign PDTF VCs | Planned |
| `@pdtf/vc-validator` | Validate VC structure, proof, issuer, revocation | Planned |
| `@pdtf/did-resolver` | Resolve `did:key` and `did:web` to public keys | Planned |
| `@pdtf/state-assembler` | MERGE + prune state from VCs | Planned |
| `@pdtf/context` | PDTF v2 JSON-LD context document, with the SSSOM mapping set and term definitions (§10.4) | Planned |

### 14.2 VC Builder Flow

The flows below show `vc+jwt` (§9), with the optional Data Integrity addition (§9.1) noted where it differs. The current reference libraries implement only the Data Integrity path.

```
Input: answers to one instrument (or a relationship's fields), entity ID, issuer DID, evidence, termsOfUse
  → Construct credentialSubject from the answers, by name, + ID
  → Determine credential type from the instrument's main entity
  → Set @context, id, type, issuer, validFrom, credentialSchema
  → Attach evidence, termsOfUse
  → Attach relatedResource digests for each PDTF and instrument context, and the schema
  → Allocate status list index from issuer's current status list
  → Attach credentialStatus
  → Holder-bound? Add cnf
  → Sign: JWS over the document, header {typ: vc+jwt, cty: vc, alg, kid}
      (Data Integrity: JCS-canonicalise, sign, attach proof)
  → Output: complete signed VC
```

### 14.3 VC Validator Flow

```
Input: vc+jwt (or VC document with embedded proof)
  → vc+jwt: check typ, resolve kid, verify JWS, confirm kid belongs to issuer
  → Validate JSON structure (required fields, types)
  → Validate @context values against the locally held, pinned set
    (VC v2 + PDTF v2, and the instrument's own, §10.1)
  → Check relatedResource digests
  → Validate credentialSubject against credentialSchema
  → Validate type includes VerifiableCredential + PDTF type
  → Validate credentialSubject.id format matches credential type
  → Property, Title or Person credential: check that credentialSchema names an instrument (§4.4),
    and that the type and id are those of its main entity
  → Extract issuer DID
  → Resolve DID → DID document → public key
  → Data Integrity only: verify embedded proof (JCS canonical, Ed25519 verify)
  → Check credentialStatus:
      → Fetch BitstringStatusList credential (with caching)
      → Verify status list credential's own proof
      → Check bit at statusListIndex
  → Check validFrom ≤ now ≤ validUntil (if present)
  → Optionally: resolve issuer trust chain to the Trust Anchor and check that its Trust Mark names the credential's instrument
  → Output: { valid, revoked, expired, issuerTrust, errors[] }
```

### 14.4 Credential Sizing

Estimated credential sizes (JSON, uncompressed):

| Credential Type | Typical Size | Notes |
|----------------|-------------|-------|
| PropertyCredential (EPC) | 1.5–2 KB | Certificate + recommendations |
| PropertyCredential (seller form section) | 0.5–3 KB | Varies by section |
| PropertyCredential (full seller form) | 8–15 KB | All BASPI sections combined |
| TitleCredential | 2–5 KB | Register extract + ownership type |
| SellerCapacityCredential | 0.8–1 KB | Thin — smallest credential type |
| RepresentationCredential | 0.8–1 KB | Thin — similar to SellerCapacity |
| TransactionRoleCredential | 0.7–0.9 KB | Thin — three claims |
| GiftCredential | 1–1.5 KB | Includes gift terms |
| OfferCredential | 1–2 KB | Amount, conditions, buyer circumstances |
| TransactionCredential | 1.5–3 KB | Status, milestones, sale context |

A typical transaction might have 20–40 credentials totalling 30–80 KB of VC data.

### 14.5 Credential Lifecycle

```
                    ┌───────────┐
                    │  Created   │
                    │ (issued +  │
                    │  signed)   │
                    └─────┬─────┘
                          │
                    ┌─────▼─────┐
                    │  Active    │◄──── Verifiers check proof +
                    │ (valid,    │      status list. Bit = 0.
                    │  not       │
                    │  revoked)  │
                    └─────┬─────┘
                          │
              ┌───────────┼───────────┐
              │           │           │
        ┌─────▼─────┐ ┌──▼──┐ ┌─────▼─────┐
        │ Superseded │ │Revoked│ │  Expired  │
        │ (new VC    │ │(bit=1│ │ (validUntil│
        │  replaces) │ │in SL)│ │  passed)  │
        └───────────┘ └──────┘ └───────────┘
```

- **Superseded:** A new credential covers the same data. The new one does not refer to the old one, and the issuer revokes the old one where it should no longer be accepted (14 §16.1).
- **Revoked:** Explicitly invalidated (e.g. mandate withdrawn, error found). Bit flipped in status list.
- **Expired:** `validUntil` has passed. No bit flip needed — verifiers check the date.

### 14.6 Relationship to Other Sub-Specs

| Sub-spec | Relationship |
|----------|-------------|
| 01 — Entity Graph | Defines the entities credentials are about, and the schemas of the relationship credentials and the composed view. |
| 03 — DID Methods | Defines how `issuer` DIDs and `verificationMethod` DIDs resolve. This spec references them. |
| 04 — OpenID Federation | Defines which issuers are trusted for which instruments, via Trust Mark `pdtf_authority` claims. This spec's credentials are validated against those Trust Marks. |
| 07 — State Assembly | Implements the MERGE + prune semantics defined in §5 of this spec. |
| 08 — DE Migration | Maps DE evaluation paths to credential `credentialSubject` paths. |
| 14 — Credential Revocation | States the status mechanism (§1, D18). Details the hosting, caching and operational aspects of the status lists referenced in §8. |

### 14.7 Security Considerations

1. **Proof verification is mandatory.** Never trust a credential without verifying its proof. Even internal systems must verify — defence in depth.

2. **Status list freshness.** A cached status list may not reflect recent revocations. For security-critical checks (e.g. verifying a representation credential before granting data access), use short cache TTL or force-refresh.

3. **Issuer impersonation.** `did:web` resolution depends on DNS. An attacker who compromises a domain could issue fraudulent credentials. Mitigation: OpenID Federation trust resolution provides a second check — the issuer must hold a valid Trust Mark that names the credential's instrument, and the Subordinate Entity Statement from the Trust Anchor pins the expected JWKS. Monitor DID document changes.

4. **Credential correlation.** Every credential MUST carry an `id` ([00 §14.1 Q3.3](/specs/00-architecture-overview/)), and the same `id` appearing in different contexts links those contexts. Mitigations: mint each `id` as a fresh random UUID v4 that encodes nothing about the subject; never reuse an `id` across re-issuance; and rely on `termsOfUse` filtering (§7.5) to limit who sees a credential in the first place. Omitting the `id` is not permitted.

5. **Key compromise.** If an issuer's private key is compromised, all credentials signed with that key are suspect. The issuer must: rotate keys in the DID document, revoke all credentials signed with the compromised key, re-issue with the new key. See 06 — Key Management for rotation procedures.

6. **PII in evidence.** Evidence fields like `source` may contain a person's DID, which could be PII. The `termsOfUse.pii` flag should be set accordingly, and evidence data must be handled with the same access controls as the credential subject data.

---

## 15. Interoperability: Other Schemas, Other Formats

PDTF's own credentials are one kind of evidence in a wider property-data trust ecosystem. This section states what a PDTF verifier accepts beyond them: claims built to other property-data schemas (§15.1), and credentials in other formats and verification wrappers (§15.2), including several held in one wallet and presented together (§15.3).

### 15.1 Data in Another Organisation's Schema

:::caution[Provisional: consultation Q-GROUNDING]
The working assumption that other schemas are admissible is stated in [01 §2.4](/specs/01-entity-graph/). The conditions are those for any instrument ([19 §7](/specs/19-instruments/)).
:::

PDTF has no list of approved schemas. A case management system's export, a portal's feed or another country's property standard becomes usable here when its owner publishes it as an instrument: its fields as questions, its codes as answer options, and a grounding for each. It can stay in its owner's shape and at its owner's address, and it is then subject to the same rules as an instrument PDTF publishes.

A reader that has never seen it resolves each field through the published grounding. Where the field states a term the reader has accepted, the fact composes with everyone else's. Where it states a term of the owner's own, what the reader may do is set out in [19 §7.3](/specs/19-instruments/). A verifier MUST NOT infer meaning for a field that has no published grounding. It MAY reject a credential carrying such a field, or process the grounded fields and ignore the rest, and it records which it did.

Accepting another organisation's schema never widens what an issuer may assert, because the issuer's Trust Mark has to name the instrument ([04 §6.1](/specs/04-openid-federation/)).

**Beyond property.** Property data already shares anchors with other sectors: lenders and loans with finance (FIBO), energy performance with energy, identity with the identity sector, and the UPRN and INSPIRE with geography. Conditions 2 to 4 of [19 §7.1](/specs/19-instruments/) do not depend on property, and could serve as cross-sector interoperability criteria for Smart Data schemes: a scheme qualifies when its fields are grounded part by part in agreed ontologies, its mappings are published in an open format, each term states its authority, and its extensions go through a governed harmonisation process. That needs agreement on meaning, authority and process, not a single schema within a sector or across sectors. This is a proposal, related to consultation Q-SMART-DATA, and not something PDTF can settle alone.

### 15.2 Credentials in Other Formats

:::caution[Provisional: consultation Q-OTHER-FORMATS]
This section is the single statement of how PDTF treats credentials in other formats. Other sub-specs defer to it.
:::

Credentials issued in other formats, under other trust frameworks, are **first-class** in the PDTF ecosystem. A verifier verifies them natively, in their own format and against their own trust framework. It does not require them to be re-issued as PDTF credentials, which would lose the original issuer's signature and put an intermediary in the data path.

| Format | Securing and status | Typical credentials | Trust |
|---|---|---|---|
| ISO/IEC 18013-5 mdoc (`mso_mdoc`) | COSE-signed Mobile Security Object holding salted digests of each data element, which gives selective disclosure; a device key in the MSO; status lists or certificate revocation | Mobile driving licence, and other government documents | Each issuer's IACA root certificate; reader authentication where the issuer requires it |
| IETF SD-JWT VC (`dc+sd-jwt`) | JWS with salted disclosures and a key-binding JWT; IETF Token Status List | Person identification data and attestations in the EU Digital Identity Wallet | Issuer trust lists, X.509 chains, OpenID Federation |
| W3C VCDM 2.0 under another context (`vc+jwt`, Data Integrity) | As §9; Bitstring Status List or Token Status List | Credentials from other sectors and ecosystems | The issuer's own framework |

**Rules for accepting a credential in another format:**

1. **Verify natively and completely.** A verifier that accepts a format implements its whole verification: issuer signature and certificate chain, device or holder binding, status and validity.
2. **Trust comes from its own framework.** The issuer's authority is established by that format's trust framework, not by the PDTF federation. The Trust Anchor MAY publish which external frameworks it recognises, and for which purposes ([04 §13 Q7](/specs/04-openid-federation/)). In OpenID4VP, DCQL `trusted_authorities` can name OpenID Federation and other trust-list anchors in the same request.
3. **The data elements are grounded.** The facts an external credential carries are mapped to the same ontologies as PDTF fields, through a published mapping of that credential type's data elements (for an mDL, `family_name`, `given_name`, `birth_date` and `resident_address` to `schema:Person` properties). The facts can then be used in Person state and for matching, such as matching a seller's name against the registered proprietor. The credential itself is not altered.
4. **Each credential type is accepted for stated purposes,** such as identity verification for anti-money-laundering checks, or establishing the identity bound to a PDTF Person (consultation Q-WALLET-BINDING, Q-IDENTITY-REUSE). Accepting an identity credential does not make its issuer a source of property facts.
5. **Minimisation is honoured.** A verifier requests only the data elements its purpose needs. Both mdoc and SD-JWT VC support selective disclosure.

**UK position (December 2026).** GOV.UK Wallet's digital driving licence is an ISO/IEC 18013-5 mdoc, and new government credentials for that wallet are required to be mdoc. One credential already live there is a W3C VCDM 2.0 credential. The driving licence is not yet generally available, and government has said it will be introduced from 2027. Only digital verification services certified under the UK digital identity and attributes trust framework, and on its statutory register, can verify GOV.UK Wallet credentials, using reader certificates issued under a government PKI. In-person presentation follows ISO/IEC 18013-5; online presentation through OpenID4VP is announced but not yet live. A property verifier that wants to verify a UK mobile driving licence therefore needs to be, or to use, a certified service. The trust framework has had a statutory footing under Part 2 of the Data (Use and Access) Act 2025 since 1 December 2025, and its version 1.0, effective from 1 September 2026, adds rules for holder services (wallets). HM Treasury and DSIT guidance (February 2026) recognises certified, registered services as able to meet the identity-verification requirement of the Money Laundering Regulations. These dependencies are written as "when available" throughout PDTF.

**EU position (December 2026).** The EU Digital Identity Wallet architecture requires person identification data in both mdoc and SD-JWT VC, and qualified and public-body attestations in one or both of those formats. Non-qualified attestations may use W3C VCDM 2.0.

### 15.3 Several Formats in One Wallet

:::caution[Provisional: consultation Q-WALLET-BINDING and Q-OTHER-FORMATS]
The binding mechanisms below are a working assumption, stated here once.
:::

A property transaction often needs an identity credential and property or relationship credentials together: a seller proves who they are with a mobile driving licence and their capacity with a SellerCapacity credential. Wallets increasingly hold credentials of several formats, and PDTF expects to be presented with them side by side.

**Requesting them together.** OpenID4VP 1.0 lets a verifier request credentials of different formats in one request: a DCQL `credentials` array can mix `mso_mdoc`, `dc+sd-jwt` and W3C formats. `credential_sets` expresses the combinations required ("an identity credential *and* a SellerCapacity credential") and the acceptable alternatives (a mobile driving licence, *or* an EU PID, *or* a credential from a certified identity service). Browser-based platforms may reach a device wallet through the W3C Digital Credentials API, still a Working Draft, which carries OpenID4VP and the ISO mdoc protocol.

**Binding them to one holder.** No standard yet proves that credentials of different formats belong to the same holder. The working assumption is three mechanisms. The first two are used together whenever the credentials are presented side by side; the third records the result, so that it can be relied on later without the identity credential being presented again:

1. **Presentation-based.** All the credentials arrive in one OpenID4VP response, each with its own holder-binding proof over the same `nonce` and `aud`.
2. **Attribute-based.** The verifier matches identifying attributes across them, for example the name and date of birth in the driving licence against the Person entity, and records the match as `evidence` ([§6](#6-evidence-model)).
3. **Issuer-asserted.** The account provider that holds the person's account, and procured their identity check, issues an `IdentityBindingCredential` ([§3.9](#39-identitybindingcredential)) to the person's DID. It asserts that the person known by that DID is the person identified by the identity credential, references that credential by type, issuer and digest without copying its attributes, and carries an `IdentityCheck` evidence item naming the service that verified it. Verifiers rely on it at the `account_provider` trust level, and can still ask for the identity credential itself.

Cryptographic binding across formats (one key, or a proof linking keys) is possible only where both credentials are bound to keys the wallet can use together, and is left for when a standard mechanism exists.

**Custodial and general-purpose wallets.** A custodial cloud wallet ([00 §7.5](/specs/00-architecture-overview/), [06 §10](/specs/06-key-management/)) can hold PDTF credentials alongside other credentials whose issuers permit remotely held keys; the EU wallet architecture permits a wallet whose secure key store is a remote HSM. It cannot hold a UK mobile driving licence today. GOV.UK Wallet credentials are bound to the person's device and GOV.UK One Login account and cannot be moved, only government documents can be saved in GOV.UK Wallet, and certified holder services may offer only credentials derived from them. A combined presentation may therefore come from two wallets, the identity credential from the person's device and the PDTF credentials from the cloud wallet, joined by the first two mechanisms above, or by an `IdentityBindingCredential` issued when the identity was first checked. The trust framework's holder-service rules, and the government's planned attribute-sharing gateway, may change this.

---

## Appendix A: Architectural Decisions Referenced

| # | Decision | Status | Relevance to This Spec |
|---|----------|--------|----------------------|
| D3 | Representation to Organisations, not Persons | ⚪ Superseded by D33 | §3.5 — the representative is the instructed party (Person or Organisation); the firm is on the Transaction roster |
| D32 | Role lives only on the relationship credential; every credential references the Transaction | ✅ Confirmed | §3.4–3.7a, §7.4 — no role on the roster; nothing nests |
| D33 | One Representation per (representative, represented party) pair | ✅ Confirmed | §3.5 |
| D4 | Property-level VCs, not first-class entity VCs | ✅ Confirmed | §3.2, §4.4 — an EPC is a PropertyCredential, not an EPCCredential; its instrument says it is an EPC |
| D5 | Sparse objects + dependency pruning | ✅ Decided (Dec 2026) | §5 — Claims representation model |
| D6 | Simpler evidence model | ✅ Confirmed | §6 — Four evidence types replacing OIDC-derived schema |
| D7 | Provider-hosted did:web for persons by default, did:key for self-custody; did:web for organisations, transactions and adapters | 🔄 Revised (provisional, Q4) | §3.2.1, [03 §1.3](/specs/03-did-methods/) |
| D14 | Digital ID wallet binding (future, custodial for now) | ✅ Confirmed | §3.2.1 issuer of a person's assertion (provisional, Q4) |
| D16 | Ed25519 key algorithm | ✅ Confirmed; `ES256` also permitted (§13.4) | §9 — `EdDSA` JWS, and `eddsa-jcs-2022` in the Data Integrity alternative |
| D18 | Revocation reference mandatory on every credential (Bitstring Status List) | 🟡 Provisional, follows Q20 ([14 §1](/specs/14-credential-revocation/)) | §8 |
| D28 | SellerCapacity credential is thin (claim-vs-evidence separation) | ✅ Confirmed | §3.4 — SellerCapacityCredential design |
| D46 | Access is decided by each credential's own policy, never by the kind of data | 🟡 Working assumption (Q-ACCESS-CONTROL) | §7.1 |
| D47 | A policy can name its readers by identifier | 🟡 Working assumption (Q-ACCESS-CONTROL) | §7.7 |
| D48 | A person decides whether a representative may read what is addressed to them alone | 🟡 Working assumption (Q-ACCESS-CONTROL) | §7.7 |
| D49 | A named party can release a credential to more readers, where its issuer's terms allow | 🟡 Working assumption (Q-ACCESS-CONTROL) | §7.10 |

---

## Appendix B: Credential Type Quick Reference

```
PropertyCredential
  subject: urn:pdtf:uprn:{uprn}
  claims: the answers to one instrument (EPC, search, property information form, ...)
  issuer: the source, a proxy for it, a professional, or the seller

TitleCredential
  subject: urn:pdtf:titleNumber:{n} | urn:pdtf:unregisteredTitle:{id}
  claims: the answers to one instrument (title register, leasehold pack, ...)
  issuer: the source, a proxy for it, a professional, or the seller

SellerCapacityCredential                                  ⇒ Seller
  subject: urn:pdtf:capacity:{id}
  claims: seller, transaction, title?, sellersCapacity, dateBecameOwnerOrAuthority
  issuer: account provider (platform)
  NOTE: thin — no title details, just the capacity; one per seller

OfferCredential                                           ⇒ Buyer
  subject: urn:pdtf:offer:{id}
  claims: buyers[], transaction, offerId, amount, currency, status, conditions, buyerCircumstances
  issuer: each buyer, one credential each, same subject

GiftCredential                                            ⇒ Giftor
  subject: urn:pdtf:gift:{id}
  claims: donor, transaction, offerId, giftDetails
  issuer: platform (on behalf of giftor)

RepresentationCredential                                  role: which kind
  subject: urn:pdtf:representation:{id}
  claims: representative, representedParty, role, transaction
  issuer: platform (on behalf of the instructing party)
  NOTE: one per (representative, represented party) pair

TransactionRoleCredential                                 role: which role
  subject: urn:pdtf:role:{id}
  claims: participant, role, transaction
  issuer: platform

TransactionCredential
  subject: did:web:{host}:transactions:{id}
  claims: status, milestones, saleContext, offers, property, titlesToBeSold, participants (roster — no roles)
  issuer: platform
```

---


