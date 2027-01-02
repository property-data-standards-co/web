---
title: Digital Identity
description: How PDTF2 integrates with GOV.UK Wallet and national digital identity infrastructure.
---

PDTF2 is designed to interoperate with the UK's emerging national digital identity infrastructure — specifically **GOV.UK Wallet** and **GOV.UK One Login**. This page explains how verified digital identities flow through property transactions, eliminating redundant checks and establishing cryptographic proof of who people are and what they're authorised to do.

## The Opportunity

A typical property transaction today requires **five or more separate identity checks**:

1. The seller's conveyancer verifies their client's identity
2. The buyer's conveyancer does the same
3. The mortgage lender runs its own KYC/AML checks
4. The estate agent verifies both parties
5. HM Land Registry requires identity verification at registration

Each check is independent. None trusts the others. The buyer provides the same passport scan, the same utility bill, the same proof of address — over and over again.

A **single verified digital identity** that travels with the person across the transaction eliminates this redundancy. The identity is verified once, at government-grade assurance, and presented cryptographically to each party that needs it. No rescanning. No duplication. No inconsistency.

This isn't hypothetical. GOV.UK Wallet is being built on the OpenID credential exchange standards that PDTF2 also uses.

## GOV.UK Wallet Alignment

GOV.UK Wallet and PDTF2 share the protocols for exchanges with a wallet, but not the credential format:

| Standard | GOV.UK Wallet | PDTF2 |
|---|---|---|
| **Credential format** | **mdoc** (ISO/IEC 18013-5) for new credentials | **W3C VC Data Model 2.0** in JSON-LD, secured as `vc+jwt`, for PDTF's own credentials (provisional). mdoc and SD-JWT VC credentials accepted as first-class in their own formats |
| **OID4VCI** (OpenID for Verifiable Credential Issuance) | How credentials are issued to the wallet | How PDTF credentials are issued into a person's wallet, where they have one. Systems use the [property API](/architecture/exchange/) |
| **OID4VP** (OpenID for Verifiable Presentation) | How credentials are presented to verifiers | How a person presents PDTF credentials from a wallet, and how PDTF ingests GOV.UK-verified identity |

:::note[Provisional: consultation Q-CREDENTIAL-FORMAT]
PDTF's credential format and securing mechanism are stated in [Sub-spec 02 §2.4](/specs/02-vc-data-model/#24-credential-format--securing-mechanism), with the decision record in [02 §13.4](/specs/02-vc-data-model/#134-credential-format--securing-mechanism). They are open for consultation in [Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format). How credentials in other formats are accepted is stated in [02 §15.2](/specs/02-vc-data-model/#152-credentials-in-other-formats) and open in [Q-OTHER-FORMATS](/consultation/#q-other-formats). Earlier versions of this page said GOV.UK Wallet used the W3C VC Data Model with Bitstring Status List and was "natively interoperable" with PDTF. That was wrong: the wallet mandates mdoc.
:::

The alignment is at the protocol layer, and it is prospective. GOV.UK Wallet's mobile driving licence is due from 2027, online presentation through OID4VP is announced but not yet live, and only digital verification services certified under the UK digital identity and attributes trust framework can verify GOV.UK Wallet credentials. When those are in place, a PDTF platform that is, or uses, a certified service can request a GOV.UK Wallet **mdoc** identity credential alongside PDTF credentials in one OID4VP request, verify each in its own format, and record the binding in the Person entity (below). PDTF's own property credentials are a different format and are not stored in the GOV.UK Wallet, so the two may come from different wallets ([02 §15.3](/specs/02-vc-data-model/#153-several-formats-in-one-wallet)).

For the Smart Data ecosystem, this shows how a sector-specific scheme (property) can interoperate with national digital identity infrastructure by sharing protocols rather than custom integrations, while choosing the credential format that suits its own data.

## Person Identity Binding

When a consumer holds a verified identity in their GOV.UK Wallet, that identity can be **bound** to their PDTF Person entity through a simple flow:

```
┌─────────────┐    OID4VP     ┌──────────────────┐
│  GOV.UK     │──────────────▶│  Conveyancer's   │
│  Wallet     │  identity VC  │  Platform        │
└─────────────┘               └────────┬─────────┘
                                       │
                              Records DID or hash
                              in a binding
                                       │
                                       ▼
                              ┌──────────────────┐
                              │  PDTF Identity   │
                              │  Binding         │
                              │                  │
                              │  identityBinding:│
                              │    did:web:…     │
                              └──────────────────┘
```

1. **Presentation:** The consumer presents their GOV.UK Wallet identity credential via OID4VP to their conveyancer's platform.
2. **Binding:** The platform records the wallet's DID (or a verifiable hash of the identity VC) in an `IdentityBindingCredential` about the person ([02 §3.9](/specs/02-vc-data-model/#39-identitybindingcredential)).
3. **Linking:** From that point, all PDTF credentials associated with this person — `SellerCapacity`, `Offer`, `Representation` — are **cryptographically linked to a government-verified identity**.
4. **Reuse:** The identity proof is reusable across the entire transaction. When the lender needs to verify the buyer's identity, they request it via OID4VP. The wallet presents the same credential. No separate ID check required.

This means a buyer who verifies their identity once with GOV.UK One Login carries that verification through every stage of the transaction — from instruction through to Land Registry registration.

## Organisation & Employee Identity

Consumer identity is only half the picture. Property transactions involve **professionals** — conveyancers, mortgage advisers, estate agents — who also need verified identities linked to their firm and their regulatory status.

PDTF2 supports a **credential chain** for professional identity:

```
GOV.UK Wallet (Person)
        │
        ▼
┌───────────────────┐
│ Personal Identity  │  Issued by: GOV.UK / DVS provider
│ VC                 │  Proves: who they are
└────────┬──────────┘
         │
         ▼
┌───────────────────┐
│ Practising         │  Issued by: SRA / CLC / regulator
│ Certificate VC     │  Proves: licensed to practise
└────────┬──────────┘
         │
         ▼
┌───────────────────┐
│ Employee           │  Issued by: their firm
│ Credential         │  Proves: works for this Organisation
└────────┬──────────┘
         │
         ▼
┌───────────────────┐
│ PDTF              │  Checked against: entity graph
│ Representation     │  Proves: firm acts on this transaction
└───────────────────┘
```

When a professional connects to a PDTF-enabled system (via MCP or OID4VP), they present:

- Their **personal identity VC** (from GOV.UK Wallet or a DVS-certified provider)
- Their **EmployeeCredential** (issued by their firm, linking them to the Organisation entity)

The platform validates the full chain:

> **GOV.UK verified person** → **works for firm** → **firm holds Representation on transaction**

This chain establishes not just *who* the person is, but *what authority they have* within the transaction — without any platform-specific accounts or API keys.

## Wallet as Authentication

With the credential chain in place, the GOV.UK Wallet becomes the **authentication mechanism** itself:

- **Challenge-response** using the wallet's DID proves the person's identity. The platform sends a nonce; the wallet signs it with its private key. No passwords.
- Combined with **Representation** and **TransactionRole** credentials, this proves both **who they are** and **what they can access**.
- No API keys. No passwords. No OAuth client credentials. Just **cryptographic proof**.

A conveyancer opening a transaction file doesn't log in with a username and password. They present their wallet credentials, and the system verifies: this person is licensed, works for this firm, and this firm is instructed on this transaction. Access granted — with a full audit trail of verifiable credentials.

## Phase 1 vs Phase 2

GOV.UK Wallet is not yet widely deployed. PDTF2 is designed to work **today** while being ready for **tomorrow**.

| | Phase 1 (Now) | Phase 2 (Wallet Era) |
|---|---|---|
| **Consumer identity** | Provider-hosted `did:web`, with the key held by the platform; identity verified by the platform via traditional KYC | Consumer holds their own DID in GOV.UK Wallet; identity VC presented via OID4VP |
| **Professional identity** | Provider-hosted `did:web`; regulatory status checked via API lookups | Regulator-issued practising certificate VC; firm-issued EmployeeCredential |
| **Authentication** | OAuth 2.0 / API keys with platform-managed DIDs | Wallet-based challenge-response with self-sovereign DIDs |
| **Identity binding** | Platform attests identity internally | `IdentityBindingCredential` refers to the identity credential, with government-grade assurance |

The architecture supports **both phases simultaneously**. A transaction can have some participants using Phase 1 (platform-managed) identity and others using Phase 2 (wallet-based) identity. The credential format is identical — only the DID method and assurance level differ.

This gradual migration path means the ecosystem doesn't need to wait for universal wallet adoption to start delivering value.

## Questions for OfDIA / DSIT

As PDTF2 develops its digital identity integration, we'd welcome engagement with the Office for Digital Identities and Attributes (OfDIA) and DSIT on the following:

1. **Third-party issuer support:** Will GOV.UK Wallet support credentials issued by third parties (sector-specific schemes like PDTF, professional regulators like SRA/CLC), or only government-issued credentials? The interoperability value multiplies dramatically when the wallet holds both identity credentials *and* sector-specific credentials.

2. **DID methods:** Which DID method(s) will GOV.UK Wallet use for holder DIDs? This affects how PDTF2 records identity bindings and resolves DIDs for verification. We currently plan for `did:key` (Phase 1) and `did:jwk` or `did:web` (Phase 2) — alignment here avoids unnecessary bridging.

3. **Asynchronous verification:** Property transactions involve offline processes (e.g., signing a transfer deed, exchanging contracts by phone). Can GOV.UK Wallet identity VCs be verified asynchronously — that is, can a verifier check a previously-presented credential's status without requiring the holder to be online? Bitstring Status List supports this, but we'd like to confirm the intended verification model.

4. **Sector-specific credential profiles:** Is there a mechanism for sector-specific schemes to register credential types with the GOV.UK Wallet ecosystem? PDTF defines credentials like `SellerCapacityCredential` and `RepresentationCredential` that have no general-purpose equivalent. Understanding the extensibility model helps us design for long-term wallet integration.

---

PDTF2's alignment with GOV.UK Wallet is a concrete example of how **Smart Data interoperability** works in practice. The same person, verified once, trusted everywhere — across a property transaction and beyond.
