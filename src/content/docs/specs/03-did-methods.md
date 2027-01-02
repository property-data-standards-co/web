---
title: "03 DID Methods & Identifiers"
description: "PDTF 2.0 specification document."
---


**Version:** 0.19 (Draft)
**Date:** 2 January 2027
**Author:** Ed Molyneux
**Status:** Draft
**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

**Changes in v0.19:** §6.5: a transaction's identifier travels with the sale, which is the normal way to find it. The Trust Anchor's list is the registry of repositories. A repository confirms a sale that is being marketed to anyone who asks about that property, and no other (D43). §4.3: a Transaction DID is not guessable.

**Changes in v0.18:** §10.5: a receiving firm may use a presented check as evidence in its own due diligence, or ask for a credential made out to it. The two are equal routes ([02 §7.8](/specs/02-vc-data-model/)).

**Changes in v0.17:** §5.1 says how a P-256 key is represented, since [02 §9](/specs/02-vc-data-model/) permits `ES256`. §6.5 names the role a repository claims conformance for.

**Changes in v0.16:** The Trust Mark claim is `pdtf_authority` ([04 §5.1](/specs/04-openid-federation/)).

**Changes in v0.15:** §6.1: a transaction's endpoint is that of the system holding its record, which may be a repository ([11 §3.1](/specs/11-api-design/), D41), named in the new `heldBy` property. Asking to join moves to `PdtfOrchestratorEndpoint` (§6.4).

**Changes in v0.14:** §6.1 to §6.4 follow sub-spec [11](/specs/11-api-design/), which now defines the operations behind each endpoint. `VcIssuanceEndpoint` takes orders by instrument, and its earlier request format is withdrawn. Authentication uses OAuth with the DID's own key in place of a PDTF challenge-response. `PdtfOrchestratorEndpoint` and `PdtfRepositoryEndpoint` are new.

**Changes in v0.13:** §4 names the PersonCredential among the ways a verifier learns who a person is ([02 §3.10](/specs/02-vc-data-model/)).

**Changes in v0.12:** A Trusted Adapter's Trust Mark names the instruments it may issue ([04 §6](/specs/04-openid-federation/)).

**Changes in v0.11:** §2.2, §4.3 and §6.5 use the ecosystem roles of [00 §6.6](/specs/00-architecture-overview/): a transaction DID is hosted by its orchestrator, and the systems answering subject queries are repositories, identified by the proposed `repository` Trust Mark.

**Changes in v0.10:** New §6.5 states the working assumption for subject discovery: a federated query each hub answers for itself, through a `PdtfSubjectQuery` service, with disclosure of existence and custody between sales still open (provisional, consultation Q-SUBJECT-DISCOVERY). §6.4 lists `PdtfSubjectQuery` and `PdtfChangeNotification`.

**Changes in v0.9:** Consultation questions are cited by identifier (for example Q-CREDENTIAL-FORMAT) rather than by number.

**Changes in v0.8:** §10.5 is a provisional working assumption for consultation Q-IDENTITY-REUSE, no longer "decided". A presented identity credential tells the receiving party that a check was done; reliance on it is a separate request under 02 §7.8 (Q23).

**Changes in v0.7:** Key removal (§8.2.2) defers to 02 §9.4.

**Changes in v0.6:** D7 and D35 are revised. A person's DID is by default a `did:web` under their account provider's domain, with the provider as `controller` (§2.2, §4.1.1); `did:key` remains for self-custody (§2.1, §4.1.2). A provider-managed organisation is a `did:web` under the provider's domain (§4.2.1), replacing provider-managed `did:key` and the managed-organisations list. New §8.4 makes a passing provision for moving provider.

**Changes in v0.5:** Vendor names removed from D35 and §4.2.1. Identity-credential verification refers to the federation trust chain rather than a "Federated Registry". Data Integrity is described as an optional addition to `vc+jwt`.

**Changes in v0.4:** Two links to a sub-spec 12 file that does not exist are replaced with a plain reference to the planned sub-spec. No normative change.

---

## 1. Purpose

This sub-specification defines the decentralised identifier (DID) system and URN naming scheme used throughout PDTF 2.0. It replaces the opaque platform-specific identifiers (platform account identifiers, internal database document IDs) of PDTF v1 with cryptographically verifiable, standards-based identifiers that enable:

- **Identity across platforms** — a person's DID can be resolved and verified by any PDTF-compliant platform, not only the one that hosts it.
- **Verifiable provenance** — every Verifiable Credential links back to an issuer DID whose keys can be independently resolved and verified.
- **Machine-readable discovery** — a transaction's DID document tells any agent where to find the PDTF API and MCP endpoint, without out-of-band configuration.
- **Entity addressability** — every property, title, ownership claim, and representation mandate has a stable, globally unique identifier.

### 1.1 Scope

This spec covers:

- DID method selection and rationale (decisions **D7**, **D35**)
- URN scheme for non-DID entities (decision **D23**)
- DID document structure for each entity type
- Verification methods and key encoding
- Service endpoint types
- DID resolution procedures
- Identifier lifecycle (creation, rotation, deactivation)
- Security considerations

It does **not** cover:

- Verifiable Credential data model (see [Sub-spec 02: VC Data Model](/specs/02-vc-data-model/))
- OpenID Federation trust architecture (see [Sub-spec 04: OpenID Federation](/specs/04-openid-federation/))
- Access control and credential presentation protocols (see sub-spec 12, Access Control & Encryption, which is planned and not yet written)

### 1.2 Normative References

| Reference | URL |
|-----------|-----|
| W3C DID Core v1.0 | https://www.w3.org/TR/did-core/ |
| W3C did:key Method | https://w3c-ccg.github.io/did-method-key/ |
| W3C did:web Method | https://w3c-ccg.github.io/did-method-web/ |
| Multibase | https://www.w3.org/TR/controller-document/#multibase-0 |
| Multicodec | https://github.com/multiformats/multicodec |
| Ed25519 (RFC 8032) | https://www.rfc-editor.org/rfc/rfc8032 |
| URN Syntax (RFC 8141) | https://www.rfc-editor.org/rfc/rfc8141 |
| ABNF (RFC 5234) | https://www.rfc-editor.org/rfc/rfc5234 |

### 1.3 Key Decisions

| ID | Decision | Rationale |
|----|----------|-----------|
| **D7** | `did:web` hosted by the account provider for Persons, or `did:key` for a person who holds their own key; `did:web` for Organisations, Transactions and Trusted Adapters | Revised in v0.6 to follow the working assumption in [02 §3.2.1](/specs/02-vc-data-model/) (provisional, consultation Q-CONSUMER-WALLET). A person's statements are signed under their own DID, with the key held by their account provider; a `did:web` under the provider's domain lets a verifier see who holds the key and trace the provider through the federation, which a custodial `did:key` does not. Transactions and adapters need the discoverable service endpoints that `did:web` provides. |
| **D23** | `urn:pdtf:unregisteredTitle:{uuid}` for unregistered titles | Unregistered land has no HMLR title number. A PDTF-minted UUID provides a stable identifier until first registration completes. **Open:** confirm UUID version and whether the URN should survive first registration. |
| **D35** | `did:web` for Organisations: under the account provider's domain (provider-managed) or at the firm's own domain (self-hosted) | Revised in v0.6. Most organisations will hold a DID their account provider hosts and keys, under the same model as persons ([02 §3.2.1](/specs/02-vc-data-model/)). The provider verifies the organisation's identity and regulatory status. A `did:web` at the firm's own domain is available for firms wanting direct control. |

---

## 2. DID Methods Used

### 2.1 did:key — Persons holding their own key

**Specification:** [W3C did:key Method](https://w3c-ccg.github.io/did-method-key/)

`did:key` encodes a public key directly into the DID string. The DID document is *implicit* — it can be deterministically derived from the DID itself without any network request. It suits a person who holds their own key in a wallet they control, because it needs:

- No infrastructure to maintain
- Instant key-pair generation (client-side, offline)
- Self-certifying identifiers — the DID *is* the public key

It is not the default for persons. When an account provider holds a person's key, the person's DID is a `did:web` under the provider's domain (§2.2, [02 §3.2.1](/specs/02-vc-data-model/)): a custodial `did:key` would hide who holds the key and give a verifier no route to the provider.

#### 2.1.1 Key Type

PDTF 2.0 uses **Ed25519** keys exclusively (RFC 8032). Ed25519 provides:

- 128-bit security level
- Fast signing and verification
- Small key and signature sizes (32-byte keys, 64-byte signatures)
- Deterministic signatures (no random nonce required)
- Wide library support across all platforms

#### 2.1.2 DID Derivation

The `did:key` identifier is derived from an Ed25519 public key through the following steps:

```
1. Generate an Ed25519 key pair → public key (32 bytes)
2. Prepend the multicodec prefix for Ed25519 public key: 0xed01 (2 bytes)
3. Encode the result with multibase using base58-btc (prefix 'z')
4. Prepend "did:key:" to form the DID
```

**Worked example:**

```
Raw Ed25519 public key (32 bytes, hex):
  d7 5a 98 18 2b 10 ab 7d 54 bf eb 3c 11 63 04 3c
  2b 7d 1a 31 03 66 c8 b4 05 e7 a8 43 4b 3a e1 41

With multicodec prefix (0xed 0x01):
  ed 01 d7 5a 98 18 2b 10 ab 7d 54 bf eb 3c 11 63
  04 3c 2b 7d 1a 31 03 66 c8 b4 05 e7 a8 43 4b 3a
  e1 41

Base58-btc encoded (with 'z' prefix):
  z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK

Final DID:
  did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK
```

> **Note:** All `did:key` identifiers for Ed25519 keys begin with `z6Mk`. This prefix is deterministic: `z` is the multibase base58-btc prefix, and `6Mk` is the base58-btc encoding of the `0xed01` multicodec header. If a DID starts with `did:key:z6Mk`, you know it's an Ed25519 key.

#### 2.1.3 When to Use

| Use case | DID method |
|----------|-----------|
| Person holding their own key in a wallet | `did:key` ✓ |
| Person whose key is held by their account provider (the default) | `did:web` under the provider's domain (§2.2) |
| Organisation managed by an account provider | `did:web` under the provider's domain (§2.2) |
| Any entity needing service endpoints | `did:web` (not `did:key`) |

### 2.2 did:web — Persons, Organisations, Transactions, and Trusted Adapters

**Specification:** [W3C did:web Method](https://w3c-ccg.github.io/did-method-web/)

`did:web` uses existing web infrastructure (DNS + HTTPS) to host DID documents. The DID encodes a URL path where the DID document can be fetched as a JSON file. This provides:

- **Discoverability** — service endpoints (APIs, MCP servers) are embedded in the DID document
- **Domain verification** — hosting the DID document at a domain proves control of that domain
- **Key rotation** — keys can be updated by republishing the DID document
- **Rich metadata** — DID documents can include regulatory identifiers, service descriptions, and linked resources

#### 2.2.1 URL Resolution Rules

The `did:web` method maps DID identifiers to HTTPS URLs using these rules:

```
did:web:{domain}
  → https://{domain}/.well-known/did.json

did:web:{domain}:{path1}:{path2}
  → https://{domain}/{path1}/{path2}/did.json

Percent-encoded characters:
  did:web:{domain}%3A{port}:{path}
  → https://{domain}:{port}/{path}/did.json
```

**PDTF examples:**

| DID | Resolves to |
|-----|-------------|
| `did:web:smithandjones.co.uk` | `https://smithandjones.co.uk/.well-known/did.json` |
| `did:web:platform.example.com:people:4f7a2c91` | `https://platform.example.com/people/4f7a2c91/did.json` |
| `did:web:platform.example.com:orgs:a81f03b7` | `https://platform.example.com/orgs/a81f03b7/did.json` |
| `did:web:platform.example.com:transactions:abc123` | `https://platform.example.com/transactions/abc123/did.json` |
| `did:web:adapters.propdata.org.uk:hmlr` | `https://adapters.propdata.org.uk/hmlr/did.json` |
| `did:web:adapters.propdata.org.uk:epc` | `https://adapters.propdata.org.uk/epc/did.json` |

#### 2.2.2 Entity Mapping

| Entity type | DID pattern | Example | Hosted by |
|-------------|-------------|---------|-----------|
| Person (provider-hosted, the default) | `did:web:{provider}:people:{opaque-id}` | `did:web:platform.example.com:people:4f7a2c91` | The person's account provider, which holds the key |
| Person (self-custody) | `did:key:z6Mk{base58}` | `did:key:z6MkhaXg...` | Implicit (no hosting — key held in the person's wallet) |
| Organisation (provider-managed) | `did:web:{provider}:orgs:{opaque-id}` | `did:web:platform.example.com:orgs:a81f03b7` | The organisation's account provider, which holds the key |
| Organisation (self-hosted) | `did:web:{firm-domain}` | `did:web:smithandjones.co.uk` | The firm itself |
| Transaction | `did:web:{platform}:transactions:{id}` | `did:web:platform.example.com:transactions:abc123` | The platform hosting the transaction |
| Trusted Adapter | `did:web:{adapter-host}:{adapter-name}` | `did:web:adapters.propdata.org.uk:hmlr` | The adapter operator |

#### 2.2.3 Domain Verification

Hosting a DID document at a domain constitutes proof of domain control. This has implications:

- **Organisations (did:web):** A conveyancer firm at `did:web:smithandjones.co.uk` has proven they control the `smithandjones.co.uk` domain. Combined with a `regulated-conveyancer` Trust Mark (which cross-references SRA number and Companies House number), this provides a strong identity binding.
- **Persons and Organisations hosted by an account provider:** The DID sits under the provider's domain, and its document names the provider's own DID as `controller`. The provider verified the person's or organisation's identity before creating it. Verifiers confirm that the DID falls under a prefix the provider's `account-provider` Trust Mark declares in `pdtf_authority.hosted_dids` ([04 §5.4](/specs/04-openid-federation/)). The path segment after `people:` or `orgs:` is opaque and carries no personal data ([02 §3.2.1](/specs/02-vc-data-model/)).
- **Transactions:** A transaction DID like `did:web:platform.example.com:transactions:abc123` is inherently scoped to the orchestrator hosting it ([00 §6.6](/specs/00-architecture-overview/)). The orchestrator's `orchestrator` Trust Mark (proposed, [04 §5](/specs/04-openid-federation/)) establishes its authority to host transactions.
- **Adapters:** An adapter at `did:web:adapters.propdata.org.uk:hmlr` is controlled by whoever operates the `adapters.propdata.org.uk` domain. A `pdtf-verified-issuer` Trust Mark binds this to an authorised adapter operator.

> **Security note:** `did:web` security depends entirely on DNS and TLS. See [Section 9: Security Considerations](#9-security-considerations) for threat analysis and mitigations.

---

## 3. URN Scheme

Entities that are not actors (they don't sign credentials or authenticate) use URN identifiers in the `urn:pdtf` namespace. These entities are *subjects* of credentials, not issuers.

### 3.1 Namespace Registration

```
NID: pdtf
Registration: Informal (property-data-standards-co governance)
Registrant: Property Data Standards Company
```

### 3.2 Identifier Definitions

| URN Pattern | Entity | Source of Identifier |
|-------------|--------|---------------------|
| `urn:pdtf:uprn:{uprn}` | Property | Ordnance Survey UPRN (Unique Property Reference Number) |
| `urn:pdtf:titleNumber:{number}` | Title (registered) | HMLR title number |
| `urn:pdtf:unregisteredTitle:{uuid}` | Title (unregistered) | Platform-generated UUID v4 (D23) |
| `urn:pdtf:vc:{uuid}` | Credential identifier (the credential's `id` / `jti`, not an entity) | Issuer-generated UUID v4 ([00 §14.1 Q3.3](/specs/00-architecture-overview/), [02 §2.2](/specs/02-vc-data-model/)) |
| `urn:pdtf:capacity:{uuid}` | SellerCapacity | Platform-generated UUID v4 |
| `urn:pdtf:offer:{uuid}` | Offer | Platform-generated UUID v4 |
| `urn:pdtf:gift:{uuid}` | Gift | Platform-generated UUID v4 |
| `urn:pdtf:representation:{uuid}` | Representation | Platform-generated UUID v4 |
| `urn:pdtf:role:{uuid}` | TransactionRole | Platform-generated UUID v4 |
| `urn:pdtf:propertyTitleLink:{uuid}` | PropertyTitleLink | Issuer-generated UUID v4 (HMLR, or the seller's conveyancer for unregistered land — 01 D34) |

### 3.3 ABNF Grammar

The following ABNF grammar (per RFC 5234) defines the syntax for each URN type:

```abnf
; Top-level PDTF URN
pdtf-urn          = "urn:pdtf:" pdtf-nss

pdtf-nss          = property-urn
                  / title-urn
                  / unregistered-title-urn
                  / capacity-urn
                  / offer-urn
                  / gift-urn
                  / representation-urn
                  / vc-urn
                  / role-urn
                  / property-title-link-urn

; Property — UPRN is a numeric identifier (up to 12 digits)
property-urn      = "uprn:" uprn
uprn              = 1*12DIGIT

; Title — HMLR title number format (e.g., "DN123456", "AGL12345", "WA123456")
title-urn         = "titleNumber:" title-number
title-number      = district-prefix 1*8DIGIT
district-prefix   = 1*4ALPHA

; Unregistered Title — UUID v4 (D23)
unregistered-title-urn = "unregisteredTitle:" uuid-v4

; Credential identifier — UUID v4 (00 Q3.3)
vc-urn            = "vc:" uuid-v4

; SellerCapacity — UUID v4
capacity-urn      = "capacity:" uuid-v4

; Offer — UUID v4
offer-urn         = "offer:" uuid-v4

; Gift — UUID v4
gift-urn          = "gift:" uuid-v4

; Representation — UUID v4
representation-urn = "representation:" uuid-v4

; TransactionRole — UUID v4
role-urn          = "role:" uuid-v4

; PropertyTitleLink — UUID v4 (01 D34)
property-title-link-urn = "propertyTitleLink:" uuid-v4

; UUID v4 (RFC 4122 format)
uuid-v4           = 8hexdig "-" 4hexdig "-" "4" 3hexdig "-"
                    variant-char 3hexdig "-" 12hexdig
variant-char      = "8" / "9" / "a" / "b"
                  / "A" / "B"
hexdig            = DIGIT / "a" / "b" / "c" / "d" / "e" / "f"
                  / "A" / "B" / "C" / "D" / "E" / "F"

; Imported from RFC 5234
DIGIT             = %x30-39          ; 0-9
ALPHA             = %x41-5A / %x61-7A ; A-Z / a-z
```

### 3.4 Examples

```
urn:pdtf:uprn:100023456789
urn:pdtf:titleNumber:DN123456
urn:pdtf:titleNumber:AGL12345
urn:pdtf:unregisteredTitle:f47ac10b-58cc-4372-a567-0e02b2c3d479
urn:pdtf:capacity:7c9e6679-7425-40de-944b-e07fc1f90ae7
urn:pdtf:offer:c3d4e5f6-a7b8-4c9d-8e1f-2a3b4c5d6e7f
urn:pdtf:gift:b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e
urn:pdtf:representation:a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d
urn:pdtf:role:d4e5f6a7-b8c9-4d0e-9f2a-3b4c5d6e7f8a
urn:pdtf:propertyTitleLink:e5f6a7b8-c9d0-4e1f-8a3b-4c5d6e7f8a9b
```

### 3.5 URN vs DID: When to Use Which

The boundary is clear: **actors get DIDs, subjects get URNs**.

| Has signing keys? | Has service endpoints? | Identifier type |
|-------------------|----------------------|-----------------|
| Yes | No | `did:web` hosted by an account provider, or `did:key` for self-custody |
| Yes | Yes | `did:web` |
| No | No | `urn:pdtf:*` |

- **Persons** sign their own statements and presentations → `did:web` hosted by their account provider, which holds the key, or `did:key` for a person holding their own key. Both are stated in [02 §3.2.1](/specs/02-vc-data-model/) (provisional, consultation Q-CONSUMER-WALLET)
- **Organisations** sign credentials → `did:web` under the account provider's domain (provider-managed, common case) or at the firm's own domain (self-hosted, with service endpoints)
- **Transactions** host endpoints (PDTF API, MCP) → `did:web`
- **Properties** are credential subjects, never issuers → `urn:pdtf:uprn:*`
- **Titles** are credential subjects → `urn:pdtf:titleNumber:*`
- **SellerCapacity, Offer, Gift, Representation, TransactionRole** are credential subjects → `urn:pdtf:{type}:{uuid}`

---

## 4. DID Document Structure

### 4.1 Person DID Document

A person's DID is, by default, a `did:web` hosted by their account provider, which holds the key ([02 §3.2.1](/specs/02-vc-data-model/)). A person who holds their own key uses `did:key` (§4.1.2).

#### 4.1.1 Hosted by the account provider (did:web)

For a seller whose account provider is `platform.example.com`, the DID `did:web:platform.example.com:people:4f7a2c91` resolves to `https://platform.example.com/people/4f7a2c91/did.json`:

```json
{
  "@context": [
    "https://www.w3.org/ns/did/v1",
    "https://w3id.org/security/multikey/v1"
  ],
  "id": "did:web:platform.example.com:people:4f7a2c91",
  "controller": "did:web:platform.example.com",
  "verificationMethod": [
    {
      "id": "did:web:platform.example.com:people:4f7a2c91#key-1",
      "type": "Multikey",
      "controller": "did:web:platform.example.com",
      "publicKeyMultibase": "z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"
    }
  ],
  "authentication": [
    "did:web:platform.example.com:people:4f7a2c91#key-1"
  ],
  "assertionMethod": [
    "did:web:platform.example.com:people:4f7a2c91#key-1"
  ]
}
```

**Key points:**

- `controller` names the account provider. Custody is stated in the document, not inferred, so a verifier knows that the provider's key management signs for this person.
- The final path segment is opaque. It MUST NOT be derived from the person's name, email address or any other attribute.
- No service endpoints and no personal data. Who the person is, where a verifier is entitled to know, comes from a PersonCredential ([02 §3.10](/specs/02-vc-data-model/)), an IdentityBindingCredential ([02 §3.9](/specs/02-vc-data-model/)) or the transaction's participant records.
- The provider rotates the key by updating the document (§8.2.2), so a hosted person DID does not change when its key does.

#### 4.1.2 Self-custody (did:key)

`did:key` DID documents are *implicit* — they are deterministically derived from the DID string itself. No hosting is required. The resolved form is shown below for reference.

For `did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK`:

```json
{
  "@context": [
    "https://www.w3.org/ns/did/v1",
    "https://w3id.org/security/suites/ed25519-2020/v1",
    "https://w3id.org/security/multikey/v1"
  ],
  "id": "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK",
  "verificationMethod": [
    {
      "id": "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK#z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK",
      "type": "Ed25519VerificationKey2020",
      "controller": "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK",
      "publicKeyMultibase": "z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"
    }
  ],
  "authentication": [
    "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK#z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"
  ],
  "assertionMethod": [
    "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK#z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"
  ],
  "capabilityDelegation": [
    "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK#z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"
  ],
  "capabilityInvocation": [
    "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK#z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"
  ]
}
```

> **Note:** The `verificationMethod.id` fragment is the full multibase-encoded public key. This is the canonical form per the did:key specification. The same key serves all verification relationships (authentication, assertion, delegation, invocation) because a Person's DID has exactly one key.

### 4.2 Organisation DID Documents

Organisations use `did:web`, either under their account provider's domain (provider-managed) or at their own domain (self-hosted). A provider-managed Organisation follows the same model as a person ([02 §3.2.1](/specs/02-vc-data-model/)): the provider verifies the organisation's identity (SRA number, Companies House registration, etc.), creates the DID under its own domain and holds the key. The provider's `account-provider` Trust Mark declares the prefix under which it hosts organisations (`pdtf_authority.hosted_dids`, [04 §5.4](/specs/04-openid-federation/)), so a verifier can trace the DID to a trusted source. This is expected to be the dominant model — most conveyancer firms and estate agencies will not run `did:web` infrastructure of their own.

#### 4.2.1 Organisation DID Document — Provider-Managed (did:web)

For a conveyancer firm `Smith & Jones LLP` managed by its account provider, the DID `did:web:platform.example.com:orgs:a81f03b7` resolves to `https://platform.example.com/orgs/a81f03b7/did.json`:

```json
{
  "@context": [
    "https://www.w3.org/ns/did/v1",
    "https://w3id.org/security/multikey/v1"
  ],
  "id": "did:web:platform.example.com:orgs:a81f03b7",
  "controller": "did:web:platform.example.com",
  "verificationMethod": [
    {
      "id": "did:web:platform.example.com:orgs:a81f03b7#key-1",
      "type": "Multikey",
      "controller": "did:web:platform.example.com",
      "publicKeyMultibase": "z6MkpJmqLFMmaFHCqS9jVjMNRNHriSNkFCyG3MLbiqkVMhvm"
    }
  ],
  "authentication": [
    "did:web:platform.example.com:orgs:a81f03b7#key-1"
  ],
  "assertionMethod": [
    "did:web:platform.example.com:orgs:a81f03b7#key-1"
  ]
}
```

**Key points:**

- No service endpoints — the Organisation's regulatory registrations and contact details live in the entity graph (Organisation entity), not in the DID document.
- The account provider holds the key material on behalf of the Organisation, and says so in `controller`.
- Verifiers trace the DID to a trusted provider through the `pdtf_authority.hosted_dids` prefixes of the provider's `account-provider` Trust Mark.
- The Organisation's identity (SRA number, Companies House registration) is verified by the account provider before the DID is created.
- A firm that later moves to its own domain, or to another provider, gets a new DID. Its new DID document lists the old one in `alsoKnownAs` (§8.4).

#### 4.2.2 Organisation DID Document — Self-Hosted (did:web)

For firms that want direct control of their identity, hosted at the firm's domain. For a conveyancer firm `Smith & Jones LLP` at `did:web:smithandjones.co.uk`, the DID document is served from `https://smithandjones.co.uk/.well-known/did.json`:

```json
{
  "@context": [
    "https://www.w3.org/ns/did/v1",
    "https://w3id.org/security/suites/ed25519-2020/v1",
    "https://w3id.org/security/multikey/v1"
  ],
  "id": "did:web:smithandjones.co.uk",
  "verificationMethod": [
    {
      "id": "did:web:smithandjones.co.uk#key-1",
      "type": "Ed25519VerificationKey2020",
      "controller": "did:web:smithandjones.co.uk",
      "publicKeyMultibase": "z6Mkr7JAFsC4K5Zmq3RqtEZjTNz9e3o8yBPyqGMpKVqZv2R"
    }
  ],
  "authentication": [
    "did:web:smithandjones.co.uk#key-1"
  ],
  "assertionMethod": [
    "did:web:smithandjones.co.uk#key-1"
  ],
  "service": [
    {
      "id": "did:web:smithandjones.co.uk#sra",
      "type": "RegulatoryRegistration",
      "serviceEndpoint": "https://www.sra.org.uk/solicitors/firm/612345",
      "name": "SRA Registration",
      "registrationNumber": "612345"
    },
    {
      "id": "did:web:smithandjones.co.uk#companies-house",
      "type": "CompanyRegistration",
      "serviceEndpoint": "https://find-and-update.company-information.service.gov.uk/company/OC123456",
      "name": "Companies House",
      "companyNumber": "OC123456"
    },
    {
      "id": "did:web:smithandjones.co.uk#pdtf-contact",
      "type": "PdtfOrganisationEndpoint",
      "serviceEndpoint": "https://portal.smithandjones.co.uk/pdtf",
      "description": "Where credentials for the firm can be deposited"
    }
  ]
}
```

**Key points:**

- The `#sra` and `#companies-house` service endpoints provide machine-readable links to regulatory registrations. The Trust Anchor cross-references these when issuing the Organisation's Trust Mark.
- `assertionMethod` is included because Organisations may issue credentials (e.g., a conveyancer firm issuing a Representation credential confirmation).
- The firm controls key rotation by updating the DID document at their domain.

### 4.3 Transaction DID Document (did:web)

Hosted by the transaction's orchestrator ([00 §6.6](/specs/00-architecture-overview/)) at the transaction's path. For `did:web:platform.example.com:transactions:abc123`, served from `https://platform.example.com/transactions/abc123/did.json`:

```json
{
  "@context": [
    "https://www.w3.org/ns/did/v1",
    "https://w3id.org/security/suites/ed25519-2020/v1",
    "https://w3id.org/security/multikey/v1"
  ],
  "id": "did:web:platform.example.com:transactions:abc123",
  "controller": "did:web:platform.example.com",
  "verificationMethod": [
    {
      "id": "did:web:platform.example.com:transactions:abc123#key-1",
      "type": "Ed25519VerificationKey2020",
      "controller": "did:web:platform.example.com:transactions:abc123",
      "publicKeyMultibase": "z6MknGc3ocHs3zdPiJbnaaqDi58NGb4pk1Sp7eTbCt2DADLY"
    }
  ],
  "authentication": [
    "did:web:platform.example.com:transactions:abc123#key-1"
  ],
  "assertionMethod": [
    "did:web:platform.example.com:transactions:abc123#key-1"
  ],
  "service": [
    {
      "id": "did:web:platform.example.com:transactions:abc123#pdtf-api",
      "type": "PdtfTransactionEndpoint",
      "serviceEndpoint": "https://api.platform.example.com/v2/transactions/abc123",
      "description": "PDTF v2 transaction API — credential submission, state retrieval, entity queries"
    },
    {
      "id": "did:web:platform.example.com:transactions:abc123#mcp",
      "type": "McpEndpoint",
      "serviceEndpoint": "https://api.platform.example.com/mcp/transactions/abc123",
      "description": "Model Context Protocol endpoint for AI agent access"
    }
  ],
  "alsoKnownAs": [
    "urn:pdtf:uprn:100023456789"
  ]
}
```

**Key points:**

- The `controller` field indicates `did:web:platform.example.com` controls this transaction DID. This establishes the orchestrator's authority over the transaction.
- `#pdtf-api` is the primary API endpoint for credential exchange and state retrieval.
- `#mcp` provides the MCP (Model Context Protocol) endpoint for AI agent interaction.
- `alsoKnownAs` links to the property UPRN for cross-referencing. Multiple URNs may be listed when a transaction involves multiple properties.

- The last part of a Transaction DID MUST NOT be guessable, for example a random identifier of at least 128 bits. The document is public to anyone who has the DID, and it names the property, so DIDs that could be counted through would reveal every sale.

### 4.4 Trusted Adapter DID Document (did:web)

For the HMLR Official Copies adapter at `did:web:adapters.propdata.org.uk:hmlr`, served from `https://adapters.propdata.org.uk/hmlr/did.json`:

```json
{
  "@context": [
    "https://www.w3.org/ns/did/v1",
    "https://w3id.org/security/suites/ed25519-2020/v1",
    "https://w3id.org/security/multikey/v1"
  ],
  "id": "did:web:adapters.propdata.org.uk:hmlr",
  "controller": "did:web:adapters.propdata.org.uk",
  "verificationMethod": [
    {
      "id": "did:web:adapters.propdata.org.uk:hmlr#key-1",
      "type": "Ed25519VerificationKey2020",
      "controller": "did:web:adapters.propdata.org.uk:hmlr",
      "publicKeyMultibase": "z6MkpTHR8VNs5xhqAKbSQgpzGRwXaN7cPsMjczbEPceFRFw8"
    },
    {
      "id": "did:web:adapters.propdata.org.uk:hmlr#key-2",
      "type": "Ed25519VerificationKey2020",
      "controller": "did:web:adapters.propdata.org.uk:hmlr",
      "publicKeyMultibase": "z6MkvZm1eJ9hRYdPB4q7SBLW9XprJPVt2Bv4c4f6kJfQxrKn"
    }
  ],
  "authentication": [
    "did:web:adapters.propdata.org.uk:hmlr#key-1"
  ],
  "assertionMethod": [
    "did:web:adapters.propdata.org.uk:hmlr#key-1",
    "did:web:adapters.propdata.org.uk:hmlr#key-2"
  ],
  "service": [
    {
      "id": "did:web:adapters.propdata.org.uk:hmlr#vc-issuance",
      "type": "VcIssuanceEndpoint",
      "serviceEndpoint": "https://adapters.propdata.org.uk/hmlr",
      "description": "Order HMLR Official Copies as Verifiable Credentials",
      "instruments": [
        "https://trust.propdata.org.uk/schemas/instruments/titleRegister.json"
      ]
    },
    {
      "id": "did:web:adapters.propdata.org.uk:hmlr#status",
      "type": "BitstringStatusListEndpoint",
      "serviceEndpoint": "https://adapters.propdata.org.uk/hmlr/status",
      "description": "Credential revocation status lists"
    }
  ]
}
```

**Key points:**

- Multiple keys in `assertionMethod` — adapters may use key rotation with overlapping validity periods. `key-2` might be the next rotation key, already listed in `assertionMethod` but not yet primary.
- The `#vc-issuance` service endpoint tells consumers where to request VCs and what credential types the adapter issues.
- The `#status` endpoint links to the adapter's status lists for revocation checking ([14 §1](/specs/14-credential-revocation/)).
- `credentialTypes` in the service endpoint metadata lists the VC types this adapter can issue, enabling automated discovery.

---

## 5. Verification Methods

### 5.1 Key Types

An Ed25519 key uses the `Ed25519VerificationKey2020` type with `publicKeyMultibase` encoding, as below. A P-256 key, which an issuer that signs with `ES256` needs ([02 §9](/specs/02-vc-data-model/)), uses the `Multikey` type (§5.1.2).

```json
{
  "id": "did:example:123#key-1",
  "type": "Ed25519VerificationKey2020",
  "controller": "did:example:123",
  "publicKeyMultibase": "z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"
}
```

#### 5.1.1 publicKeyMultibase Encoding

The `publicKeyMultibase` value encodes the raw Ed25519 public key using:

1. **Multicodec prefix:** `0xed01` (Ed25519 public key)
2. **Multibase encoding:** base58-btc (prefix `z`)

```
publicKeyMultibase = "z" + base58btc(0xed01 || raw_public_key_32_bytes)
```

All `publicKeyMultibase` values for Ed25519 keys will begin with `z6Mk`.

#### 5.1.2 P-256 Keys

A P-256 key is a `Multikey` whose `publicKeyMultibase` is `"z" + base58btc(0x8024 || compressed_public_key_33_bytes)`, as [Controlled Identifiers](https://www.w3.org/TR/cid-1.0/#Multikey) defines. These values begin with `zDn`. A `did:key` is always an Ed25519 key (§2.1.1), so this applies to keys in `did:web` documents. A verifier MUST accept both key types, and MUST reject a signature whose `alg` does not match the type of key its `kid` names.

### 5.2 Key Purposes

DID documents assign keys to specific verification relationships, which determine what the key may be used for:

| Relationship | Purpose in PDTF | Required for |
|-------------|-----------------|--------------|
| `authentication` | Prove control of the DID, by signing an OAuth client assertion or a presentation ([11 §4](/specs/11-api-design/)) | Access control — presenting credentials to access restricted data |
| `assertionMethod` | Sign Verifiable Credentials | VC issuance — any entity that issues credentials must have a key listed here |
| `capabilityDelegation` | Delegate authority to another DID | `did:key` Person DIDs only — present because did:key resolution assigns every relationship; PDTF does not use it (a Representation credential is signed under `assertionMethod`) |
| `capabilityInvocation` | Invoke capabilities | `did:key` Person DIDs only — included for completeness in did:key resolution |

#### 5.2.1 Key Purpose by Entity Type

| Entity type | `authentication` | `assertionMethod` | `capabilityDelegation` | `capabilityInvocation` |
|-------------|------------------|--------------------|------------------------|------------------------|
| Person (`did:web`, provider-hosted) | ✓ | ✓ | — | — |
| Person (`did:key`, self-custody) | ✓ | ✓ | ✓ | ✓ |
| Organisation (`did:web`) | ✓ | ✓ | — | — |
| Transaction (`did:web`) | ✓ | ✓ | — | — |
| Trusted Adapter (`did:web`) | ✓ | ✓ | — | — |

> **Note:** For `did:key`, all four relationships are automatically assigned to the single key. This is an inherent property of the did:key method — there's only one key, and it serves all purposes.

### 5.3 Proof Cryptosuite

:::note[Data Integrity: an optional addition]
The securing mechanism is stated once, in [02 §2.4](/specs/02-vc-data-model/): an enveloping JOSE signature (`vc+jwt`), provisional pending consultation [Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format). Issuers MUST issue `vc+jwt`. Data Integrity, described below, MAY be added alongside it ([02 §9.1](/specs/02-vc-data-model/)) and is the form the current reference libraries implement. Under `vc+jwt` the JWS header `kid` MUST likewise be a DID URL that references a key listed under the issuer's `assertionMethod`.
:::

In the Data Integrity representation, Verifiable Credentials in PDTF 2.0 use the `eddsa-jcs-2022` cryptosuite:

```json
{
  "proof": {
    "type": "DataIntegrityProof",
    "cryptosuite": "eddsa-jcs-2022",
    "verificationMethod": "did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK#z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK",
    "created": "2026-03-24T10:00:00Z",
    "proofPurpose": "assertionMethod",
    "proofValue": "z3FXQje2VihZqE3WPgtvJh4Kv8VDsK6dN4RGLMA2PdoYbzLFST..."
  }
}
```

**Why `eddsa-jcs-2022`:**

- Uses JSON Canonicalization Scheme (JCS, RFC 8785) for deterministic serialisation
- Ed25519 signatures — consistent with our key type
- No dependency on JSON-LD processing (unlike `eddsa-rdfc-2022`)
- Wide implementation support in VC libraries

The `verificationMethod` in the proof MUST reference a key listed in the issuer's DID document under `assertionMethod`.

---

## 6. Service Endpoints

Service endpoints in DID documents enable machine-readable discovery of APIs and capabilities. PDTF 2.0 defines three custom service endpoint types (§6.1–6.3) plus the additional types in §6.4. These `type` values are canonical, and the documentation and guides use them. A client looking for a transaction's API looks for `PdtfTransactionEndpoint`; one looking for its MCP server looks for `McpEndpoint`.

### 6.1 PdtfTransactionEndpoint

The primary API for interacting with a PDTF transaction.

```json
{
  "id": "did:web:platform.example.com:transactions:abc123#pdtf-api",
  "type": "PdtfTransactionEndpoint",
  "serviceEndpoint": "https://api.platform.example.com/v2/transactions/abc123",
  "description": "PDTF v2 transaction API"
}
```

**Capabilities exposed:**

| Operation | Method | Path (relative to serviceEndpoint) |
|-----------|--------|-----|
| Get composed state (v3 compat) | `GET` | `/state/v3` |
| Get composed state (v4 native) | `GET` | `/state/v4` |
| Submit credential | `POST` | `/credentials` |
| List credentials | `GET` | `/credentials` |
| Get entity | `GET` | `/entities/{entityType}/{id}` |

Each operation is defined in [11 §6 and §7](/specs/11-api-design/). Asking to join on a TransactionRole goes to the orchestrator and not to this endpoint (§6.4). Verification is not one of them: a relying party verifies for itself, and an answer from the system that served the credential would not be independent.

**`heldBy`.** This endpoint belongs to the home of the transaction's record ([11 §3.1](/specs/11-api-design/)). Where that is a repository and not the orchestrator, the entry names the repository's DID:

```json
{
  "id": "did:web:platform.example.com:transactions:abc123#pdtf-api",
  "type": "PdtfTransactionEndpoint",
  "serviceEndpoint": "https://api.repository.example.org/v2/transactions/abc123",
  "heldBy": "did:web:repository.example.org",
  "description": "PDTF v2 transaction API, served by the repository that holds the record"
}
```

The `controller` of the document remains the orchestrator. Where `heldBy` is absent, the orchestrator holds the record.

**Authentication:** An OAuth access token obtained with the DID's own key ([11 §4](/specs/11-api-design/)). `public` credentials are served without one.

### 6.2 McpEndpoint

The Model Context Protocol endpoint for AI agent interaction.

```json
{
  "id": "did:web:platform.example.com:transactions:abc123#mcp",
  "type": "McpEndpoint",
  "serviceEndpoint": "https://api.platform.example.com/mcp/transactions/abc123",
  "description": "Model Context Protocol endpoint for AI agent access"
}
```

**Capabilities:** Provides the same transaction data as the PDTF API but through the MCP protocol, enabling AI agents (property assistants, automated diligence tools, conveyancing copilots) to interact with transaction data using natural language tools.

**Authentication:** The same access tokens as `PdtfTransactionEndpoint`.

### 6.3 VcIssuanceEndpoint

Used by data providers to advertise that they take orders.

```json
{
  "id": "did:web:adapters.propdata.org.uk:hmlr#vc-issuance",
  "type": "VcIssuanceEndpoint",
  "serviceEndpoint": "https://adapters.propdata.org.uk/hmlr",
  "description": "Order HMLR Official Copies as Verifiable Credentials",
  "instruments": ["https://trust.propdata.org.uk/schemas/instruments/titleRegister.json"]
}
```

**Request flow:**

1. A client finds the provider through OpenID Federation, and the provider's DID document gives its `VcIssuanceEndpoint`
2. The client sends an order to `/orders` under `serviceEndpoint`, naming the instrument and the subject ([11 §5](/specs/11-api-design/))
3. The provider fetches the data from its source, signs the credential, and returns it or deposits it where the order asked

**`instruments`** — the `$id` of each instrument the provider accepts orders for. A platform can list the subordinate entities of the Trust Anchor from its `federation_list_endpoint` and find which provider to ask for a given instrument. Being listed here is an offer and not an authority: the Trust Mark says what a provider is authorised to issue ([04 §6](/specs/04-openid-federation/)).

### 6.4 Additional Service Endpoint Types

| Type | Used by | Purpose |
|------|---------|---------|
| `RegulatoryRegistration` | Organisations | Link to SRA, CLC, or other regulatory body registration |
| `CompanyRegistration` | Organisations | Link to Companies House record |
| `BitstringStatusListEndpoint` | Adapters | Credential revocation status list hosting |
| `PdtfOrganisationEndpoint` | Organisations | Where credentials for the firm can be deposited ([11 §6](/specs/11-api-design/)) |
| `PdtfOrchestratorEndpoint` | Orchestrators | Opening a transaction, and asking to join one on a TransactionRole ([11 §8](/specs/11-api-design/)) |
| `PdtfRepositoryEndpoint` | Repositories | Depositing and reading credentials outside a transaction's own endpoint ([11 §6, §7](/specs/11-api-design/)) |
| `PdtfDocumentEndpoint` | Transactions | Source-document retrieval for `pdtf://` URLs ([02 §6.6.2](/specs/02-vc-data-model/)) |
| `PdtfChangeNotification` | Issuers, orchestrators and repositories | Subscriptions to events ([11 §9](/specs/11-api-design/); [14 §16.6](/specs/14-credential-revocation/), proposed) |
| `PdtfSubjectQuery` | Repositories | Subject discovery: which holdings a repository has about a property or title (§6.5) |

### 6.5 Subject Discovery

:::caution[Working assumption: provisional, consultation Q-SUBJECT-DISCOVERY]
This section is the single statement of how a party finds who holds facts about a property or a title. It is held open by consultation [Q-SUBJECT-DISCOVERY](/consultation/#q-subject-discovery). [00 §5.3](/specs/00-architecture-overview/) defers to it.
:::

**With the transaction's identifier, nothing has to be searched.** The Transaction DID resolves to a document that names the system holding the record ([11 §3.1](/specs/11-api-design/)). It should therefore travel with the sale. An invitation, an instruction to a representative and a memorandum of sale SHOULD carry it, and so SHOULD the listing once the property is marketed, as a link or a code to scan. Having the DID gives no access: a reader still needs a role ([11 §4.3](/specs/11-api-design/)). Before marketing, it SHOULD be given only to the parties and those they instruct.

**The problem.** A party newly instructed on a sale may know only a UPRN or a title number. Nothing else in the framework tells it which systems hold credentials about that subject, so today it depends on being told, out of band, where to look.

**Working assumption: a federated query, as the fallback.** Each repository answers for itself, and there is no central index of subjects. A *repository* is an entity that holds credentials about subjects on behalf of others and holds the `repository` Trust Mark (proposed, [04 §5](/specs/04-openid-federation/)). An account provider or an orchestrator is often also a repository ([00 §6.6](/specs/00-architecture-overview/)).

1. **The registry of repositories.** The Trust Anchor's list endpoint ([04 §3](/specs/04-openid-federation/)) gives its subordinates, and those that hold the `repository` Trust Mark are the repositories to ask. The registry names organisations. It holds no property, transaction or query. A querier asks each repository, in parallel, and can keep the list between queries. No party sees every query, and no party sits in the data path.
2. **Service.** A repository advertises a `PdtfSubjectQuery` service in the DID document of its federation entity.
3. **Request.** Exactly one subject identifier, in full: `urn:pdtf:uprn:…`, `urn:pdtf:titleNumber:…` or `urn:pdtf:unregisteredTitle:…` ([00 §5.2](/specs/00-architecture-overview/)). The requester proves control of its DID, as in [02 §7.7](/specs/02-vc-data-model/).
4. **Response.** For each holding about the subject that the requester may learn of (see *Who may learn that a sale exists*, below): the Transaction DID or the endpoint at which the holding is served, and any credential about the subject whose `confidentiality` is `public`. Restricted credentials are never returned. They are fetched through the normal access route ([00 §5.4](/specs/00-architecture-overview/), [02 §7.5](/specs/02-vc-data-model/)).
5. **Obligation.** A repository that holds a Trust Mark declaring it a repository MUST answer subject queries, including with an empty answer. This is tested for the Repository role ([15 §1](/specs/15-conformance-testing/)), and it is what makes a federated query complete.
6. **Record.** A repository SHOULD record each query and what it disclosed, so that the subject of the data can learn who has asked about it.

**Who may learn that a sale exists.**

> **Decision D43:** A repository confirms a sale that is being marketed to anyone who asks about that property. It confirms any other sale only to a requester entitled to read at least one restricted credential in it.

- A sale is being marketed from the date its TransactionCredential records the `listed` milestone, until its status is `Completed`, `Registered` or `Cancelled`, or the seller withdraws it from the market. By listing the property the seller, or the agent acting for them, has already told the public that it is for sale.
- For a marketed sale the answer gives the Transaction DID and nothing else about the sale. Its parties, offers and progress stay under the access rules ([11 §4](/specs/11-api-design/)).
- A repository MUST NOT reveal a sale that is not being marketed. Its answer to a requester who is not entitled is the same as if it held nothing, apart from any `public` credentials about the property.
- The query answers about one property at a time. What stops it being used to copy the whole market is in [11 §7.4](/specs/11-api-design/).

**When an index would be worth adding.** Asking every repository works while there are few. If the number makes queries slow, or answers are often missing, an index from property to repository could sit beside the query. It should name repositories and not sales, so that each repository still decides what to reveal. Its operator would see every query, which is the reason not to start there.

**Still open, as part of the consultation question:**

- **Before marketing.** A conveyancer instructed before the property is listed, and before their Representation credential reaches the record, gets no answer. On what other evidence of instruction a repository could confirm the sale to them is not settled.
- **Private sales.** A sale that is never listed is confirmed only to its parties. Whether a seller should be able to choose otherwise is not settled.
- **Between sales.** If nobody holds Property and Title credentials between sales, there is nothing to discover. Who holds them is not decided here.
- **Identifiers.** A property with no UPRN, or land not yet registered, is found only by whatever identifier was minted for it ([01 §9.1](/specs/01-entity-graph/), items 5 and 7).

---

## 7. DID Resolution

### 7.1 did:key Resolution

`did:key` is **self-resolving**. The DID document is deterministically derived from the DID string — no network request is needed.

**Resolution algorithm:**

```
Input:  did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK
Output: DID Document (see Section 4.1)

1. Strip the "did:key:" prefix → multibase-encoded value
2. Decode base58-btc (strip 'z' prefix) → multicodec-prefixed key bytes
3. Verify multicodec prefix is 0xed01 (Ed25519)
4. Extract 32-byte raw public key
5. Construct DID document with the key in all verification relationships
```

**Properties:**

- Zero latency — no HTTP request
- Always available — no server dependency
- Deterministic — same DID always produces the same document
- Immutable — the document cannot change (key rotation = new DID)

### 7.2 did:web Resolution

`did:web` requires an HTTPS fetch to retrieve the DID document.

**Resolution algorithm:**

```
Input:  did:web:platform.example.com:transactions:abc123
Output: DID Document (fetched from HTTPS)

1. Parse the DID:
   - Method: "web"
   - Domain: "platform.example.com"
   - Path segments: ["transactions", "abc123"]

2. Construct the URL:
   - If path segments exist:
     https://{domain}/{path1}/{path2}/.../did.json
     → https://platform.example.com/transactions/abc123/did.json
   - If no path segments:
     https://{domain}/.well-known/did.json

3. Percent-decode any encoded characters in the domain
   (e.g., %3A for port numbers)

4. Fetch the URL via HTTPS (TLS required — HTTP MUST be rejected)

5. Parse the response as JSON

6. Validate:
   a. Response Content-Type is application/json or application/did+json
   b. The "id" field matches the input DID
   c. The document is valid per DID Core specification
   d. All verificationMethod entries have valid key encodings

7. Return the DID Document
```

### 7.3 Caching Strategy

DID documents (especially for Organisations and Adapters) should be cached to avoid repeated HTTP requests during credential verification chains.

| Entity type | Cache TTL | Rationale |
|-------------|-----------|-----------|
| Person (`did:web`, provider-hosted) | 1 hour | A person's key may be rotated after compromise; a short TTL bounds exposure |
| Person (`did:key`, self-custody) | ∞ (no cache needed) | Deterministic — always the same |
| Organisation (`did:web`) | 24 hours | Keys rotate infrequently; regulatory metadata is stable |
| Transaction (`did:web`) | 1 hour | Service endpoints may update; shorter TTL acceptable |
| Trusted Adapter (`did:web`) | 24 hours | Keys rotate on a scheduled basis; longer TTL is safe |

**Cache invalidation:**

- On verification failure (signature doesn't match any listed key), the resolver MUST re-fetch the DID document bypassing cache and retry verification once.
- Implementations SHOULD respect HTTP `Cache-Control` headers from the DID document server as a minimum TTL.

### 7.4 Error Handling

| Error | Condition | Behaviour |
|-------|-----------|-----------|
| `notFound` | HTTP 404 from DID document URL | DID cannot be resolved. Verification MUST fail. |
| `invalidDidDocument` | JSON parse failure or DID Core validation failure | Treat as unresolvable. Log the error for diagnostics. |
| `idMismatch` | `"id"` in the document doesn't match the queried DID | Reject — possible misconfiguration or attack. |
| `httpError` | HTTP 5xx, timeout, or connection failure | Retry with exponential backoff (max 3 attempts). If all fail, resolution fails. Use cached document if available and not expired. |
| `tlsError` | Certificate validation failure | Resolution MUST fail. Do not fall back to HTTP. |
| `deactivated` | DID document contains `"deactivated": true` | DID is deactivated. Return the document but flag it as deactivated. Verifiers MUST reject credentials from deactivated DIDs. |

### 7.5 DNSSEC Considerations

`did:web` security ultimately depends on DNS integrity. PDTF 2.0 **recommends** but does not **require** DNSSEC for `did:web` hosts, because:

- Many UK domains (.co.uk) do not yet support DNSSEC
- The Trust Mark cross-check (binding DID to regulatory registration) provides a secondary trust anchor
- Requiring DNSSEC would be a barrier to adoption

However, Trusted Adapter hosts (e.g., `adapters.propdata.org.uk`) **SHOULD** deploy DNSSEC, as they are high-value targets in the trust infrastructure.

---

## 8. Identifier Lifecycle

### 8.1 Creation

| Entity type | Creation process |
|-------------|------------------|
| Person (`did:web`, provider-hosted) | Account provider verifies the person's identity at onboarding, generates an Ed25519 key pair in its key management system, allocates an opaque identifier and publishes the DID document under a prefix its Trust Mark declares. |
| Person (`did:key`, self-custody) | Generate Ed25519 key pair (client-side, in the person's wallet). Derive DID from public key. No registration needed. |
| Organisation (`did:web`, provider-managed) | Account provider verifies the org's identity (SRA number, Companies House, etc.), generates a key pair on its behalf and publishes the DID document under a prefix its Trust Mark declares. No self-hosting required. |
| Organisation (`did:web`) | Generate Ed25519 key pair. Create DID document with regulatory metadata. Host at firm's domain. Apply to the Trust Anchor for a `regulated-conveyancer` Trust Mark. |
| Transaction (`did:web`) | Platform generates transaction ID. Creates DID document with service endpoints. Hosts at platform domain. |
| Trusted Adapter (`did:web`) | Adapter operator generates key pair. Creates DID document with issuance endpoint. Publishes Entity Configuration referencing the Trust Anchor via `authority_hints`; receives a `pdtf-verified-issuer` Trust Mark naming the instruments it may issue. |
| Property (`urn:pdtf:uprn:*`) | Derived from UPRN. No creation step — the identifier exists as long as the UPRN exists. |
| Title (`urn:pdtf:titleNumber:*`) | Derived from HMLR title number. No creation step. |
| Unregistered Title (`urn:pdtf:unregisteredTitle:*`) | Platform generates UUID v4 when a transaction involves unregistered land. |

### 8.2 Key Rotation

Key rotation differs fundamentally between `did:key` and `did:web`:

#### 8.2.1 did:key Rotation

**`did:key` cannot rotate keys.** The key *is* the identifier. Changing the key changes the DID.

This applies to a person holding their own key. A provider-hosted person DID rotates in place (§8.2.2). When a self-custody Person needs a new key (compromise, device loss, routine rotation):

1. Generate new Ed25519 key pair → new `did:key`
2. Issue a **DID succession credential** from the old DID (if old key is still available):

```json
{
  "@context": ["https://www.w3.org/ns/credentials/v2"],
  "type": ["VerifiableCredential", "DidSuccession"],
  "issuer": "did:key:z6MkOLD...",
  "credentialSubject": {
    "id": "did:key:z6MkNEW...",
    "succeeds": "did:key:z6MkOLD...",
    "reason": "routineRotation"
  },
  "proof": { "..." : "signed by old key" }
}
```

3. Update all credentials that reference the old DID:
   - Re-issue SellerCapacity credentials with new DID
   - Re-issue Representation credentials with new DID
   - Previous credentials remain valid (signed by old key) but point to a now-superseded DID

4. If old key is compromised and unavailable, the Person must re-establish their identity through out-of-band verification (e.g., re-verification by the platform, re-issuance of SellerCapacity credentials).

#### 8.2.2 did:web Rotation

**`did:web` supports in-place key rotation.** Update the DID document to add the new key and (eventually) remove the old one.

**Recommended rotation procedure:**

```
Phase 1 — Add new key (overlap period):
  verificationMethod: [key-1 (old), key-2 (new)]
  assertionMethod: [key-1, key-2]
  
  Duration: at least 2× the cache TTL for this entity type

Phase 2 — Switch primary:
  Sign new credentials with key-2
  Stop signing with key-1
  Keep key-1 in verificationMethod for verification of old credentials

Phase 3 — Remove old key (only as 02 §9.4 allows: every credential it signed has expired, or has been re-issued and the original revoked):
  verificationMethod: [key-2]
  assertionMethod: [key-2]
```

> **Important:** During the overlap period, verifiers may have either the old or new DID document cached. Both keys must be valid for verification during this window.

### 8.3 Deactivation

#### 8.3.1 Transaction Deactivation

When a transaction completes (or is withdrawn), the platform should:

1. Update the DID document to include `"deactivated": true`
2. Remove service endpoints (API and MCP are no longer active)
3. Retain verification methods for historical credential verification
4. Maintain the DID document at its URL for at least 7 years (legal retention)

```json
{
  "@context": ["https://www.w3.org/ns/did/v1"],
  "id": "did:web:platform.example.com:transactions:abc123",
  "deactivated": true,
  "verificationMethod": [
    {
      "id": "did:web:platform.example.com:transactions:abc123#key-1",
      "type": "Ed25519VerificationKey2020",
      "controller": "did:web:platform.example.com:transactions:abc123",
      "publicKeyMultibase": "z6MknGc3ocHs3zdPiJbnaaqDi58NGb4pk1Sp7eTbCt2DADLY"
    }
  ],
  "assertionMethod": [
    "did:web:platform.example.com:transactions:abc123#key-1"
  ]
}
```

#### 8.3.2 Organisation Deactivation

If a firm ceases to operate (SRA de-registration, company dissolution):

1. Remove DID document from domain (or mark as deactivated)
2. The corresponding Trust Mark is marked revoked via the Trust Anchor's `federation_trust_mark_status_endpoint`
3. All Representation credentials issued to this Organisation should be revoked through their status lists ([14 §1](/specs/14-credential-revocation/))

#### 8.3.3 Person DID Deactivation

A provider-hosted person DID is deactivated by its provider, which marks the document deactivated or removes it once no credential issued under it is still relied on. Because credentials the person issued remain in transactions after the account closes, the provider SHOULD keep the document resolvable, with its keys, for as long as those credentials may be verified.

`did:key` cannot be "deactivated" in the DID document sense (there is no hosted document). Instead:

- The private key is securely destroyed
- Any credentials issued by this DID remain verifiable (signatures are still valid) but new credentials cannot be created
- SellerCapacity and Representation credentials referencing this DID should be revoked if the person is withdrawing from the transaction

### 8.4 Moving Account Provider

People rarely change account provider during a transaction, and this specification does not define a migration protocol. Where a person or organisation does move, the new DID document lists the old DID in `alsoKnownAs`, and the old provider MAY issue a `DidSuccession` credential (§8.2.1) linking the two. The old provider keeps the old document resolvable for as long as credentials issued under it are relied on (§8.3.3). A DID that survives a change of host, as `did:webvh` offers, is not assumed: it is held open with consultation Q-CONSUMER-WALLET.

---

## 9. Security Considerations

### 9.1 did:web Threat Model

`did:web` inherits the security properties (and weaknesses) of the web PKI:

| Threat | Impact | Likelihood | Mitigation |
|--------|--------|-----------|------------|
| **DNS hijacking** | Attacker serves fraudulent DID document | Low (DNSSEC mitigates) | Federation cross-check: verifier confirms the Subordinate Entity Statement from the Trust Anchor pins the expected JWKS and matches regulatory IDs in the Trust Mark |
| **Domain compromise** | Attacker replaces DID document with their own keys | Low–Medium | Federation cross-check + certificate transparency monitoring + JWKS pinned by Trust Anchor in Subordinate Entity Statement |
| **TLS interception** | MITM serves modified DID document | Low (certificate pinning mitigates) | Strict TLS validation, reject HTTP, certificate transparency |
| **Domain expiry** | Firm lets domain lapse; new owner can serve fraudulent DID doc | Medium (human process risk) | Trust Anchor monitors domain ownership changes; revoke Trust Mark on ownership change |
| **Insider threat** | Firm's IT admin rotates keys and issues fraudulent credentials | Low | Credential verification includes Trust Mark `pdtf_authority` check of issuance authorisation |

### 9.2 did:key and Hosted DID Threat Model

For a provider-hosted DID, the provider's key management carries the key-compromise risk below, and a compromised provider could sign as any person or organisation it hosts. The `controller` entry makes the dependence visible, and the provider's `account-provider` Trust Mark can be revoked; neither removes it ([02 §3.2.1](/specs/02-vc-data-model/)).


| Threat | Impact | Likelihood | Mitigation |
|--------|--------|-----------|------------|
| **Key compromise** | Attacker can sign credentials as the person | High impact, low likelihood | Key rotation (new DID + succession credential). Hardware key storage (future). |
| **Key loss** | Person loses access to their DID permanently | Medium | Out-of-band identity re-verification. Platform re-issuance of credentials. |
| **Quantum computing** | Ed25519 vulnerable to quantum attacks | Future risk (10+ years) | Migration path to post-quantum algorithms. DID method is agnostic to key type — can switch to dilithium/kyber when multicodec prefixes are assigned. |

### 9.3 Federation Cross-Check as Defence in Depth

OpenID Federation trust resolution ([04 §7](/specs/04-openid-federation/)) provides a critical second layer of trust for `did:web`:

```
Verification chain:
1. Resolve did:web → get DID document
2. Verify credential signature against key in DID document
3. Resolve issuer trust chain to the Trust Anchor:
   a. Is this DID registered?
   b. Does its Trust Mark name this instrument?
   c. Does the Trust Mark's subject metadata match the DID document's regulatory metadata?
   d. Is the Trust Mark still active (status endpoint reports not revoked)?
4. Only if ALL checks pass: credential is trusted
```

This means that even if an attacker compromises a domain and serves a fraudulent DID document, they cannot issue trusted credentials unless they also compromise the Trust Anchor's signing key (which is held in an HSM with separate, independently governed access).

### 9.4 Key Storage Recommendations

| Entity type | Key storage | Minimum requirement |
|-------------|-------------|---------------------|
| Person (`did:web`, provider-hosted) | Provider's KMS infrastructure ([06 §10](/specs/06-key-management/)) | Provider is responsible for key security |
| Person (`did:key`, self-custody) | Device keychain (iOS Keychain, Android Keystore) | Encrypted at rest, biometric-gated access |
| Organisation (`did:web`, provider-managed) | Provider's KMS infrastructure | Provider is responsible for key security |
| Organisation (`did:web`, self-hosted) | HSM or HSM-backed cloud key management service | FIPS 140-2 Level 2+ |
| Transaction | Platform KMS | Platform's standard key management |
| Trusted Adapter | HSM | FIPS 140-2 Level 2+ (adapters are high-value targets) |

---

## 10. Open Questions

### 10.1 D23 — Unregistered Title Identifier Design

**Status:** Open

Unregistered land (land not registered at HMLR) has no title number. PDTF needs to identify these titles for credential issuance and reference.

**Current proposal:** `urn:pdtf:unregisteredTitle:{uuid-v4}`

**Open questions:**

1. **UUID version:** Should we use UUID v4 (random) or UUID v5 (deterministic, based on a namespace + name like the property UPRN)? UUID v5 would mean the same unregistered title always gets the same identifier, but it creates a dependency on knowing the UPRN.

2. **First registration transition** *(proposed — 01 §4.2.2: option (b), with HMLR's PropertyTitleLink superseding the conveyancer's)*: When unregistered land is first registered at HMLR, it receives a title number. Should:
   - (a) The `urn:pdtf:unregisteredTitle:{uuid}` be retired and replaced with `urn:pdtf:titleNumber:{number}`, with a succession credential linking them?
   - (b) The unregistered title URN remain as an alias (`alsoKnownAs`) alongside the new title number URN?
   - (c) Both — succession credential + alias?

3. **Scope:** Does the identifier cover the title (the legal interest) or the physical extent of unregistered land? Multiple titles can overlap the same land.

### 10.2 D35 — Organisation DID Methods

*Renumbered from D26, which [01 §3.3](/specs/01-entity-graph/) uses for "Transaction-centric graph". D34 is 01's Property–Title link decision.*

**Status:** Decided, revised in v0.6 (`did:web` under the account provider's domain as default, `did:web` at the firm's own domain as option)

**Decision:** Most organisations will use a `did:web` their account provider hosts and keys, under the prefix its `account-provider` Trust Mark declares in `pdtf_authority.hosted_dids`. The account provider verifies the organisation's identity and regulatory status before creating the DID. Self-hosted `did:web` at the firm's domain is available for firms wanting direct control, but adoption is expected to be gradual. This replaces the earlier provider-managed `did:key` and its `managedOrganisations` list: a `did:web` under the provider's domain shows who holds the key, and a prefix in the Trust Mark replaces a list the provider had to keep and verifiers had to fetch.

**Remaining questions:**

1. **Self-hosted `did:web` guidance:** For firms that choose `did:web`, should PDTF provide a standard tool/template for generating and hosting DID documents? (Likely yes — see Implementation Notes.)

2. **Domain verification cadence:** For `did:web` Organisations, how often should the Trust Anchor re-verify that a firm's DID document is still hosted and unchanged before renewing the Subordinate Entity Statement / Trust Mark? (Proposal: daily automated check.)

3. **Provider migration:** If an Organisation switches account providers, it gets a new DID under the new provider's domain, listing the old DID in `alsoKnownAs` (§8.4). Whether the old provider must also issue a DID succession credential is open.

### 10.3 Multi-Key Entities

Should Organisations be allowed to have multiple active keys for different purposes (e.g., one key for credential signing, another for authentication)? The current spec allows it (multiple entries in `verificationMethod`) but does not mandate it. Need to assess whether the added complexity is justified.

### 10.4 DID Method Migration

If `did:web` is superseded by a more secure method (e.g., `did:webvh` with verifiable history, or `did:tdw`), what is the migration path? OpenID Federation is DID-method-agnostic and can support multiple methods simultaneously, but credential re-issuance may be needed.

---

### 10.5 Cross-Party Identity Reuse

:::caution[Working assumption: provisional, consultation Q-IDENTITY-REUSE]
This section states the working assumption for how a verified identity is presented in a new transaction. What a receiving party may then do with that check is consultation Q-RELIANCE and is stated in [02 §7.8](/specs/02-vc-data-model/); this section defers to it.
:::

**Problem:** A person who has been identity-verified in Transaction A (e.g., as a buyer) subsequently enters Transaction B (e.g., as a seller, or as a buyer of a different property). How do they carry their verified identity across without re-verification, and how does the receiving party in Transaction B trust the assertion "this is my identity"?

**Recommended approach: DID-bound credential with platform-managed proof of control (Option C).**

The person's identity verification credential is bound to their DID via `credentialSubject.id`. When they enter a new transaction, the platform proves DID control on their behalf (signing a challenge with the platform-managed key) and presents the identity credential. The receiving firm verifies:

1. **Credential signature** — valid, signed by an issuer whose trust chain resolves in the federation ([04](/specs/04-openid-federation/))
2. **DID binding** — `credentialSubject.id` matches the DID presenting the credential
3. **Proof of control** — the presenter signed the challenge with the private key corresponding to the DID (proving they are the credential subject, not a replayer)
4. **Revocation status** — the status list ([14 §1](/specs/14-credential-revocation/)) confirms the credential has not been revoked
5. **Issuer authority** — the issuing entity holds a trust mark authorising it as an identity verifier ([04](/specs/04-openid-federation/))

**Verification flow:**

```
Transaction A (completed):
  Person verified by Firm X → Identity VC issued
    credentialSubject.id: did:web:{provider}:people:{id}
    issuer: did:web:{provider}:orgs:{firmX}  (or platform DID)
    type: [VerifiableCredential, IdentityVerification]
    evidence: [{type: "DocumentVerification", ...}]

Transaction B (new):
  1. Person enters transaction, platform asserts their DID
  2. Receiving Firm Y sends challenge nonce
  3. Platform signs challenge with person's key (platform-managed)
     → proves person controls their DID
  4. Platform presents Identity VC from Transaction A
  5. Firm Y verifies:
     a. VC signature valid
     b. credentialSubject.id == DID that signed the challenge
     c. Issuer's trust chain resolves, with a trust mark as identity verifier
     d. Credential not revoked
  6. Firm Y knows the person's identity was checked, by whom, how and when,
     without re-verification. Firm Y uses it as evidence in its own due
     diligence, or asks the provider for a reliance credential made out
     to it (02 §7.8)
```

**Why this approach:**

- **Cryptographic binding** — the relationship assertion ("this is my identity") is provable via DID control, not merely claimed. A bearer token without holder-binding could be replayed by anyone who obtains the credential.
- **Platform-managed keys** — the account holder does not need to manage cryptographic keys directly. The platform holds the key in KMS and signs on behalf of the person. This preserves the zero-friction onboarding model (Sub-spec 06 §10.1) while providing the cryptographic guarantees of self-sovereign identity.
- **Forward-compatible** — when digital identity wallets mature (Sub-spec 06 §10), the person can migrate to a self-held key. The credential format and verification flow are identical; only the key custody changes.
- **Consent-gated** — the person must initiate or approve the presentation. The platform cannot unilaterally share identity credentials into a new transaction.

**Alternative approaches (presented for industry consultation):**

| Option | Mechanism | Trust model | Key management | Limitations |
|--------|-----------|-------------|----------------|-------------|
| **A. Bearer VC presentation** | Person presents identity VC directly; no DID-binding proof | Credential signature + federation trust chain | None (bearer token) | Without holder-binding, anyone with a copy of the VC can present it. Requires additional anti-replay measures (audience restriction, nonce binding). |
| **B. Firm-to-firm transfer with consent** | Person authorises Firm X to share credential with Firm Y; platform brokers the handoff | Firm-to-firm trust, both in the federation | None (firm-held) | Person has no independent control over their identity. Not truly portable — tied to the originating firm's willingness to share. |
| **C. DID-bound + platform-managed proof of control** _(recommended)_ | Person's DID is bound to credential; platform proves DID control on their behalf | Cryptographic proof of control + federation trust chain | Platform-managed (KMS) | Requires platform to manage keys on behalf of users. Person trusts platform not to sign without consent. Mitigated by audit logging and future wallet migration. |

**Identity verified from a credential in another format.** Where the person's identity was verified from an identity credential that PDTF does not re-issue, such as a mobile driving licence or a certified identity service's credential ([02 §15.2](/specs/02-vc-data-model/)), the credential presented in Transaction B is the account provider's `IdentityBindingCredential` ([02 §3.9](/specs/02-vc-data-model/)) rather than a re-issued identity credential. The flow above is otherwise unchanged: the binding credential's subject is the person's DID, so steps 2–5 prove control of that DID and check the binding's signature, status and issuer. The receiving firm can still ask for the identity credential itself.

**Sharing the fact and relying on it.** What the flow carries is the fact of a check: who was checked, by whom, by what method and when. Every party in Transaction B can read and verify it. Firm Y may use that as evidence in its own due diligence, such as its anti-money-laundering checks, and reach its own conclusion. If it wants the provider to stand behind the check, it asks for a credential made out to it, naming it as `relyingParty`. The two routes are equal, and [02 §7.8](/specs/02-vc-data-model/) sets out both. Either way Firm Y keeps its own regulatory duty.

**Consultation question:** See [Industry Consultation Q-IDENTITY-REUSE](/consultation/#q-identity-reuse), and [Q-RELIANCE](/consultation/#q-reliance) for reliance.

---

## 11. Implementation Notes

### 11.1 Reference Implementation: pdtf-did-resolver

The `pdtf-did-resolver` package (to be published at `property-data-standards-co/pdtf-did-resolver` on GitHub) provides:

- **did:key resolution** — deterministic DID document generation from Ed25519 keys
- **did:web resolution** — HTTPS fetch with caching, error handling, and TLS validation
- **URN validation** — ABNF grammar validation for all `urn:pdtf:*` identifiers
- **Key derivation** — Ed25519 key pair generation and `did:key` derivation
- **DID document builder** — typed builder for constructing Organisation, Transaction, and Adapter DID documents

#### 11.1.1 API Surface (TypeScript)

```typescript
import {
  resolveDidKey,
  resolveDidWeb,
  resolveDid,
  generateDidKey,
  validatePdtfUrn,
  DidDocumentBuilder
} from '@pdtf/did-resolver';

// Generate a new did:key
const { did, publicKey, privateKey } = await generateDidKey();
// → did = "did:key:z6Mk..."

// Resolve any DID
const didDocument = await resolveDid('did:web:platform.example.com:transactions:abc123');
// → { id: "did:web:...", verificationMethod: [...], service: [...] }

// Resolve did:key (synchronous — no network)
const keyDoc = resolveDidKey('did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK');

// Validate a PDTF URN
const valid = validatePdtfUrn('urn:pdtf:titleNumber:DN123456');
// → true

// Build a DID document
const doc = new DidDocumentBuilder('did:web:smithandjones.co.uk')
  .addVerificationMethod({
    id: '#key-1',
    type: 'Ed25519VerificationKey2020',
    publicKeyMultibase: 'z6Mkr7JAFsC4...'
  })
  .addAuthentication('#key-1')
  .addAssertionMethod('#key-1')
  .addService({
    id: '#sra',
    type: 'RegulatoryRegistration',
    serviceEndpoint: 'https://www.sra.org.uk/solicitors/firm/612345',
    registrationNumber: '612345'
  })
  .build();
```

#### 11.1.2 DID Document Hosting for did:web

Organisations and platforms hosting `did:web` DID documents must serve them with:

- **Content-Type:** `application/json` or `application/did+json`
- **HTTPS only** — HTTP MUST be rejected by resolvers
- **CORS headers:** `Access-Control-Allow-Origin: *` (DID documents are public by design)
- **Cache-Control:** Set appropriate TTL (recommended: `max-age=3600` for transactions, `max-age=86400` for organisations)

**Minimal hosting example (static file):**

A conveyancer firm can host their DID document as a static JSON file at `https://smithandjones.co.uk/.well-known/did.json`. No dynamic server required — a CDN or static site host (GitHub Pages, Cloudflare Pages, Netlify) is sufficient.

### 11.2 Dependencies

| Package | Purpose |
|---------|---------|
| `@noble/ed25519` | Ed25519 key generation, signing, verification |
| `multiformats` | Multibase/multicodec encoding and decoding |
| `@digitalbazaar/ed25519-verification-key-2020` | Ed25519VerificationKey2020 type implementation |

### 11.3 Test Vectors

The reference implementation MUST include test vectors for:

1. **did:key derivation** — known public key → expected DID string
2. **did:key resolution** — known DID → expected DID document
3. **did:web URL construction** — known DID → expected HTTPS URL
4. **URN validation** — valid and invalid URN strings for each type
5. **Round-trip** — generate key pair → derive DID → resolve → verify key matches

### 11.4 Organisation Onboarding Tool

To lower the barrier for firms, PDTF will provide a CLI tool:

```bash
# Generate Organisation DID document
npx @pdtf/did-tools org-init \
  --domain smithandjones.co.uk \
  --sra-number 612345 \
  --company-number OC123456 \
  --output .well-known/did.json

# Verify DID document is correctly hosted
npx @pdtf/did-tools org-verify --did did:web:smithandjones.co.uk
```

This generates the key pair, constructs the DID document with regulatory metadata, and outputs the file for hosting. The `org-verify` command checks that the document is accessible, valid, and matches the expected format.

---

## Appendix A: Identifier Quick Reference

| Entity | Identifier Type | Pattern | Example |
|--------|----------------|---------|---------|
| Person (provider-hosted, default) | `did:web` | `did:web:{provider}:people:{opaque-id}` | `did:web:platform.example.com:people:4f7a2c91` |
| Person (self-custody) | `did:key` | `did:key:z6Mk{base58}` | `did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK` |
| Organisation (provider-managed) | `did:web` | `did:web:{provider}:orgs:{opaque-id}` | `did:web:platform.example.com:orgs:a81f03b7` |
| Organisation (self-hosted) | `did:web` | `did:web:{domain}` | `did:web:smithandjones.co.uk` |
| Transaction | `did:web` | `did:web:{platform}:transactions:{id}` | `did:web:platform.example.com:transactions:abc123` |
| Trusted Adapter | `did:web` | `did:web:{host}:{adapter}` | `did:web:adapters.propdata.org.uk:hmlr` |
| Property | URN | `urn:pdtf:uprn:{uprn}` | `urn:pdtf:uprn:100023456789` |
| Title (registered) | URN | `urn:pdtf:titleNumber:{number}` | `urn:pdtf:titleNumber:DN123456` |
| Title (unregistered) | URN | `urn:pdtf:unregisteredTitle:{uuid}` | `urn:pdtf:unregisteredTitle:f47ac10b-58cc-4372-a567-0e02b2c3d479` |
| SellerCapacity | URN | `urn:pdtf:capacity:{uuid}` | `urn:pdtf:capacity:7c9e6679-7425-40de-944b-e07fc1f90ae7` |
| Offer | URN | `urn:pdtf:offer:{uuid}` | `urn:pdtf:offer:c3d4e5f6-a7b8-4c9d-8e1f-2a3b4c5d6e7f` |
| Gift | URN | `urn:pdtf:gift:{uuid}` | `urn:pdtf:gift:b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e` |
| Representation | URN | `urn:pdtf:representation:{uuid}` | `urn:pdtf:representation:a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d` |
| TransactionRole | URN | `urn:pdtf:role:{uuid}` | `urn:pdtf:role:d4e5f6a7-b8c9-4d0e-9f2a-3b4c5d6e7f8a` |
| PropertyTitleLink | URN | `urn:pdtf:propertyTitleLink:{uuid}` | `urn:pdtf:propertyTitleLink:e5f6a7b8-c9d0-4e1f-8a3b-4c5d6e7f8a9b` |

## Appendix B: Decision Log

| ID | Decision | Date | Status |
|----|----------|------|--------|
| D7 | Provider-hosted `did:web` for Persons by default, `did:key` for self-custody; `did:web` for Organisations, Transactions/Adapters | 2026-12-08 | **Revised** — follows the working assumption in 02 §3.2.1 (provisional, consultation Q-CONSUMER-WALLET) |
| D23 | `urn:pdtf:unregisteredTitle:{uuid}` for unregistered titles | 2026-03-24 | **Open** — UUID version and first-registration transition TBD |
| D35 (was D26) | Organisations use `did:web` under the account provider's domain (default) or at their own domain | 2026-12-08 | **Revised** — replaces provider-managed `did:key` and the `managedOrganisations` list |

## Appendix C: Related Sub-specs

| Sub-spec | Relevance |
|----------|-----------|
| [01 — Entity Graph & Schema](/specs/01-entity-graph/) | Entity types that these identifiers address |
| [02 — VC Data Model](/specs/02-vc-data-model/) | How DIDs appear in `issuer` and `credentialSubject.id` fields |
| [04 — OpenID Federation](/specs/04-openid-federation/) | Federation accreditation of `did:web` entities via Entity Statements and Trust Marks |
| [11 — Exchange and API Design](/specs/11-api-design/) | The operations behind the service endpoints, and how a DID's key is used to authenticate |
| [07 — State Assembly](/specs/07-state-assembly/) | How identifiers are used in graph composition |

---


