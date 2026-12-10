---
title: "04 OpenID Federation Trust Architecture"
description: "PDTF 2.0 specification document."
---


**Version:** 0.10 (Draft)
**Date:** 10 December 2026
**Author:** Ed Molyneux
**Status:** Draft
**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

**Changes in v0.10:** §3 and §10 name the Phase 1 operator in place of "the platform operator" ([00 §6.5](/specs/00-architecture-overview/)). §10.1 lists the issuers of the proposed `orchestrator` and `repository` marks, and states which other roles the Phase 1 operator holds.

**Changes in v0.9:** §5 adds two proposed Trust Marks, `orchestrator` and `repository`, for the ecosystem roles of [00 §6.6](/specs/00-architecture-overview/).

**Changes in v0.8:** New §10.5 (proposed) states what admission must publish and record: criteria in each Trust Mark's policy, a record of every decision with reasons, published counts, and review by someone other than the decision-maker. §10.2 defers to it. §12.4 no longer describes a person's DID as `did:key`.

**Changes in v0.7:** Consultation questions are cited by identifier (for example Q-CREDENTIAL-FORMAT) rather than by number.

**Changes in v0.6:** A `trusted_proxy` credential's evidence MUST include an `ElectronicRecord` for the source call (§8.2).

**Changes in v0.5:** The `account-provider` Trust Mark declares `delegation.hosted_dids`, the prefixes under which the provider hosts people's and organisations' DIDs; §5.4 replaces the managed-organisations document with that prefix and the DID document's `controller`. §6.5 and §8.4 identify an assertion by its issuer being a person's DID, not by `UserAttestation` evidence.

**Changes in v0.4:** New §6.5 states once how a person's assertion is authorised: by their relationship credential, not by the account provider's path list. §6.4 points to 07 §7 for the reference composer's conflict default. §5 and §10.1 describe trust-mark subjects and issuers by role, and no longer suggest that regulators have agreed to issue trust marks.

---

## Table of Contents

1. [Purpose](#1-purpose)
2. [Design Principles](#2-design-principles)
3. [Trust Anchor](#3-trust-anchor)
4. [Entity Statements](#4-entity-statements)
5. [Trust Marks](#5-trust-marks)
6. [Entity:Path Authorisation (delegation claim)](#6-entitypath-authorisation-delegation-claim)
7. [Trust Resolution](#7-trust-resolution)
8. [Trust Levels](#8-trust-levels)
9. [Federation Metadata Cache](#9-federation-metadata-cache)
10. [Governance](#10-governance)
11. [Migration Path](#11-migration-path)
12. [Security Considerations](#12-security-considerations)
13. [Open Questions](#13-open-questions)
14. [Implementation Notes](#14-implementation-notes)

---

## 1. Purpose

PDTF 2.0 replaces the single-platform trust model of v1 with a federated architecture where multiple issuers produce W3C Verifiable Credentials about property data. This creates a fundamental question: **how does a verifier know whether a given issuer is authorised to make the claims it's making?**

A Verifiable Credential's cryptographic signature proves that the credential has not been tampered with and was issued by the entity controlling the signing key. But it does *not* prove that the issuer had the **authority** to make those claims. Anyone can mint a VC claiming a property has an EPC rating of A — the question is whether the issuer is recognised as a legitimate source for EPC data.

PDTF 2.0 answers this question using **[OpenID Federation 1.0](https://openid.net/specs/openid-federation-1_0.html)**. A federation Trust Anchor publishes signed Entity Statements about subordinate entities, and issues signed **Trust Marks** that carry a PDTF-specific `delegation` claim describing the exact entity:path combinations an issuer is authorised to populate.

Verifiers establish trust by:

- Resolving the issuer's Entity Configuration (at `.well-known/openid-federation`)
- Walking the `authority_hints` chain to a recognised Trust Anchor
- Verifying the Trust Anchor's signed Entity Statement about the issuer
- Verifying the Trust Mark JWT(s) the issuer presents
- Checking the `delegation.authorised_paths` claim against the claims inside the VC

### 1.1 Why OpenID Federation

Earlier drafts of this specification described a bespoke GitHub-hosted Trusted Issuer Registry. External review flagged this as reinventing OpenID Federation with weaker guarantees (unsigned JSON vs signed JWTs) and a flat topology that would not scale beyond a handful of issuers. OpenID Federation provides:

- **Signed trust chains** — every level is cryptographically verifiable, not just the leaf credential
- **Decentralised governance** — each Trust Anchor sets its own policy; there is no single registry to control
- **Ecosystem alignment** — UK Smart Data, GOV.UK Wallet, and EUDI are all converging on OpenID Federation
- **Credential-format agnostic** — the trust chain is about the issuer, not the credential, so it serves Data Integrity and JOSE-secured W3C credentials, SD-JWT VCs and other formats alike
- **Existing infrastructure** — plugs into the OAuth/OIDC infrastructure platforms already operate

### 1.2 What the Federation Is Not

The federation is **not** a certificate authority. Issuers manage their own key material (see [Sub-spec 06: Key Management](/specs/06-key-management/)). The Trust Anchor signs Entity Statements and Trust Marks, not issuer keys.

The federation is **not** a DID registry. DID resolution happens separately via the appropriate DID method (`did:web`, `did:key`). Entity Statements and DID documents are complementary: Entity Statements describe what an entity is authorised to *do* in the federation; DID documents describe how to cryptographically verify the entity's signatures.

The federation is **not** an access control list. It governs *issuance authority*, not *read access*. Who can access a credential is governed by `termsOfUse` within the credential itself and by participation credentials presented at the API layer.

---

## 2. Design Principles

### 2.1 Standards-First

Everything is an OpenID Federation standard construct where one exists: Entity Configuration, Subordinate Entity Statements, Trust Marks, Trust Chain resolution. PDTF's only extension is a single claim (`delegation`) inside the Trust Mark.

### 2.2 Signed All The Way Down

Every level of the trust chain is a signed JWT. A verifier never has to "trust GitHub" or any HTTP endpoint as a source of authority — it only has to trust the Trust Anchor's public key (pinned out-of-band).

### 2.3 Entity:Path Granularity

Trust is not binary. The Trust Mark's `delegation.authorised_paths` claim specifies exactly which entity types and JSON paths an issuer is authorised for. An issuer trusted for EPC data is not automatically trusted for title register data.

> **Decision D20:** Authorisation is expressed as entity:path combinations (e.g. `Property:/energyEfficiency/certificate`), not issuer-level trust.

### 2.4 Federation Topology Can Grow

Phase 1 is a flat topology (Trust Anchor → leaf issuers). Phase 2+ can introduce intermediate entities (a sector authority below the Trust Anchor, or a conveyancing regulator issuing its own Trust Marks). No schema changes are required — OpenID Federation supports arbitrary chain depth natively.

> **Decision D24:** 3-phase evolution — platform proxies → independently hosted adapters → primary-source root issuers.

---

## 3. Trust Anchor

The PDTF Trust Anchor is operated at:

| Property | Value |
|----------|-------|
| Entity identifier | `https://propdata.org.uk` |
| DID | `did:web:propdata.org.uk` |
| Entity Configuration | `https://propdata.org.uk/.well-known/openid-federation` |
| Fetch endpoint | `https://propdata.org.uk/federation/fetch` |
| List endpoint | `https://propdata.org.uk/federation/list` |
| Trust Mark issuance | `https://propdata.org.uk/federation/trust_mark` |
| Trust Mark status | `https://propdata.org.uk/federation/trust_mark_status` |

**Operator and hostname.** In Phase 1 the Trust Anchor is operated by the Phase 1 operator, the single organisation that holds every ecosystem role ([00 §6.5](/specs/00-architecture-overview/)), as an interim, project-led Trust Anchor (§10.1). Who operates it in the long term is held open by consultation [Q-TRUST-ANCHOR](/consultation/#q-trust-anchor). `https://propdata.org.uk` is the single hostname used throughout the specification and documentation for the Trust Anchor and for trust mark identifiers. If operation passes to a consortium or regulator, the entity identifier changes with it, and verifiers re-pin the new Trust Anchor key (§12.1). Earlier drafts also used `trust.pdtf.org`. That name is retired.

### 3.1 Entity Configuration

The Trust Anchor's self-signed Entity Configuration is a JWT published at `.well-known/openid-federation`:

```json
{
  "iss": "https://propdata.org.uk",
  "sub": "https://propdata.org.uk",
  "iat": 1776038400,
  "exp": 1776124800,
  "jwks": {
    "keys": [
      {
        "kty": "OKP",
        "crv": "Ed25519",
        "kid": "ta-2026-01",
        "x": "..."
      }
    ]
  },
  "metadata": {
    "federation_entity": {
      "organization_name": "PDTF Trust Anchor",
      "federation_fetch_endpoint": "https://propdata.org.uk/federation/fetch",
      "federation_list_endpoint": "https://propdata.org.uk/federation/list",
      "federation_trust_mark_endpoint": "https://propdata.org.uk/federation/trust_mark",
      "federation_trust_mark_status_endpoint": "https://propdata.org.uk/federation/trust_mark_status"
    }
  },
  "trust_mark_issuers": {
    "https://propdata.org.uk/trust-marks/pdtf-verified-issuer": [
      "https://propdata.org.uk"
    ],
    "https://propdata.org.uk/trust-marks/account-provider": [
      "https://propdata.org.uk"
    ],
    "https://propdata.org.uk/trust-marks/regulated-conveyancer": [
      "https://propdata.org.uk",
      "https://sra.org.uk",
      "https://clc-uk.org"
    ]
  }
}
```

The Trust Anchor's public key is the single out-of-band root of trust. It is pinned in verifier configuration and in reference implementation bundles.

---

## 4. Entity Statements

A **Subordinate Entity Statement** is a signed JWT issued by the Trust Anchor (or an intermediate entity) about an entity immediately below it in the federation.

A subordinate entity (e.g. an adapter) publishes its own self-signed **Entity Configuration** at its `.well-known/openid-federation` URL, and declares the Trust Anchor(s) that accredit it via `authority_hints`.

### 4.1 Adapter Entity Configuration

```json
{
  "iss": "https://adapters.propdata.org.uk/hmlr",
  "sub": "https://adapters.propdata.org.uk/hmlr",
  "iat": 1776038400,
  "exp": 1776124800,
  "jwks": { "keys": [ { "kty": "OKP", "crv": "Ed25519", "kid": "hmlr-2026-01", "x": "..." } ] },
  "authority_hints": ["https://propdata.org.uk"],
  "metadata": {
    "federation_entity": {
      "organization_name": "PDTF HMLR Adapter",
      "contacts": ["trust@propdata.org.uk"]
    },
    "openid_credential_issuer": {
      "credential_issuer": "https://adapters.propdata.org.uk/hmlr",
      "credential_endpoint": "https://adapters.propdata.org.uk/hmlr/credential",
      "credentials_supported": [
        {
          "format": "jwt_vc_json-ld",
          "credential_definition": {
            "@context": ["https://www.w3.org/ns/credentials/v2", "https://trust.propdata.org.uk/ns/pdtf/v2"],
            "type": ["VerifiableCredential", "TitleCredential"]
          },
          "cryptographic_binding_methods_supported": ["did:web"]
        }
      ]
    }
  },
  "trust_marks": [
    {
      "id": "https://propdata.org.uk/trust-marks/pdtf-verified-issuer",
      "trust_mark": "eyJhbGciOiJFZERTQSIs..."
    }
  ]
}
```

### 4.2 Subordinate Entity Statement (issued by Trust Anchor)

When a verifier fetches `https://propdata.org.uk/federation/fetch?sub=https://adapters.propdata.org.uk/hmlr`, the Trust Anchor returns a signed JWT:

```json
{
  "iss": "https://propdata.org.uk",
  "sub": "https://adapters.propdata.org.uk/hmlr",
  "iat": 1776038400,
  "exp": 1776124800,
  "jwks": { "keys": [ { "kty": "OKP", "crv": "Ed25519", "kid": "hmlr-2026-01", "x": "..." } ] },
  "metadata_policy": {
    "openid_credential_issuer": {
      "credentials_supported": {
        "subset_of": [
          {
            "format": "jwt_vc_json-ld",
            "credential_definition": { "type": ["VerifiableCredential", "TitleCredential"] }
          }
        ]
      }
    }
  }
}
```

The `jwks` in the subordinate statement pins the keys the Trust Anchor has witnessed. A verifier therefore does not have to trust the subordinate's DNS-delivered JWKS on its own — the Trust Anchor's attestation is authoritative.

---

## 5. Trust Marks

A **Trust Mark** is a signed JWT asserting that a subject entity meets a named policy.

:::caution[Catalogue: provisional, consultation Q-TRUST-MARKS]
The table below is the single PDTF trust mark catalogue. 00 §6.2 and the documentation site defer to it. It is provisional pending consultation [Q-TRUST-MARKS](/consultation/#q-trust-marks), which asks how granular trust must be. The working assumption is that authority over data categories is expressed by `delegation.authorised_paths` (§6) inside one `pdtf-verified-issuer` mark, not by a mark per category. Earlier drafts listed per-category marks such as `title-data-provider`, `property-data-provider`, `search-provider`, `energy-data-provider` and `environmental-data-provider`. Those marks are withdrawn.
:::

PDTF defines the following trust marks:

| Trust Mark ID | Meaning | Typical Subject |
|---------------|---------|-----------------|
| `https://propdata.org.uk/trust-marks/pdtf-verified-issuer` | Authorised to issue PDTF VCs for specific entity:path combinations | Adapters, root issuers |
| `https://propdata.org.uk/trust-marks/account-provider` | Authorised to issue user/organisation DIDs on behalf of people | Platforms that manage accounts for people and firms, wallet providers |
| `https://propdata.org.uk/trust-marks/regulated-conveyancer` | SRA/CLC regulated conveyancing firm | Conveyancer organisations |
| `https://propdata.org.uk/trust-marks/orchestrator` | *Proposed.* Authorised to host Transaction DIDs and to issue Transaction and TransactionRole credentials ([00 §6.6](/specs/00-architecture-overview/)) | Conveyancing and agency platforms, transaction management services |
| `https://propdata.org.uk/trust-marks/repository` | *Proposed.* Holds credentials about subjects for others, and answers subject queries ([03 §6.5](/specs/03-did-methods/)) | Account providers, orchestrators, custodians of the enduring record |

The last two rows follow the ecosystem roles of [00 §6.6](/specs/00-architecture-overview/). A role needs a Trust Mark only where it issues for others or hosts for others; a relying party or a holder needs none.

### 5.1 `pdtf-verified-issuer` Structure

```json
{
  "iss": "https://propdata.org.uk",
  "sub": "https://adapters.propdata.org.uk/hmlr",
  "id": "https://propdata.org.uk/trust-marks/pdtf-verified-issuer",
  "iat": 1776038400,
  "exp": 1776643200,
  "ref": "https://propdata.org.uk/trust-marks/pdtf-verified-issuer/policy",
  "delegation": {
    "trust_level": "trusted_proxy",
    "proxy_for": "https://hmlr.gov.uk",
    "authorised_paths": [
      "Title:/titleNumber",
      "Title:/titleExtents",
      "Title:/registerExtract/*",
      "Title:/ownership/*"
    ]
  }
}
```

The `delegation` claim is the PDTF-specific extension. Everything else is vanilla OpenID Federation.

### 5.2 `account-provider` Structure

```json
{
  "iss": "https://propdata.org.uk",
  "sub": "https://platform.example.com",
  "id": "https://propdata.org.uk/trust-marks/account-provider",
  "iat": 1776038400,
  "exp": 1776643200,
  "delegation": {
    "trust_level": "account_provider",
    "identity_verification": {
      "methods": ["email", "sms", "document-check"],
      "description": "Email + SMS at registration; document-based identity checks for seller/buyer roles."
    },
    "hosted_dids": [
      "did:web:platform.example.com:people",
      "did:web:platform.example.com:orgs"
    ]
  }
}
```

`hosted_dids` lists the prefixes under which this account provider hosts the DIDs of the people and organisations whose identity it has verified, and whose keys it holds (see §5.4).

### 5.3 Trust Mark Revocation

Each trust mark carries `iat`/`exp` and can be checked for live status against the `federation_trust_mark_status_endpoint`. The Trust Anchor SHOULD set short lifetimes (days, not years) for high-impact trust marks; the examples in §5.1–5.2 use seven days and are re-issued before expiry, and rely on status endpoint polling for faster revocation than the cache TTL would allow.

### 5.4 Hosted DIDs

An account provider hosts the DIDs of the people and organisations it onboards under its own domain, and holds their keys ([02 §3.2.1](/specs/02-vc-data-model/), [03 §4.1–4.2](/specs/03-did-methods/)). Its `account-provider` Trust Mark declares where, in `delegation.hosted_dids`: a list of `did:web` prefixes, each of which MUST be the provider's own `did:web` followed by one or more path segments.

A verifier treats a DID as hosted by a trust-marked account provider when all of the following hold:

1. The DID begins with one of the provider's `hosted_dids` prefixes, followed by `:` and a single further segment.
2. The resolved DID document names the provider's DID as `controller`.
3. The provider's `account-provider` Trust Mark is valid and not revoked (§5.3).

Both the prefix and the `controller` are needed. The prefix alone shows only where the document is served; the `controller` alone is a claim any document could make. Together they show that a trust-marked provider publishes the document and accepts custody of the key.

This replaces the managed-organisations document of earlier drafts, a signed list of provider-managed `did:key` identifiers. A prefix does not grow with the number of accounts, does not have to be fetched and cached separately, and does not publish a list of the provider's customers.

A DID that is not hosted, such as a self-custody `did:key` or a firm's own `did:web`, is not thereby untrusted. A person's DID is tied to the transaction by the relationship credential naming it (§6.5), and a firm's by its own Trust Mark.

---

## 6. Entity:Path Authorisation (delegation claim)

The `delegation.authorised_paths` array inside a `pdtf-verified-issuer` Trust Mark carries the entity:path authorisation that was, in earlier drafts, expressed as the `authorisedPaths` field of a TIR entry.

### 6.1 Format

```
Entity:/json/pointer/path
```

Where **Entity** is the PDTF entity type name, capitalised as per the entity graph (`Property`, `Title`, `Person`, `Organisation`, `SellerCapacity`, `Representation`, `Transaction`). The colon `:` separates entity from path. **Path** is a JSON Pointer (RFC 6901) prefixed with `/`.

### 6.2 Wildcards

A final path segment of `*` matches any subtree beneath the preceding path:

| Pattern | Matches |
|---------|---------|
| `Title:/registerExtract/*` | Any path under `/registerExtract` |
| `Property:/energyEfficiency/*` | Any path under `/energyEfficiency` |
| `Property:/*` | Any path on the Property entity |

The wildcard `*` MUST appear only as the **final** path segment. Mid-path wildcards (e.g. `Property:/*/certificate`) are not supported.

### 6.3 Path Matching Algorithm

```
function isPathAuthorised(entityType, dataPath, authorisedPaths):
    for each authorisedPath in authorisedPaths:
        [authEntity, authPath] = split(authorisedPath, ":")
        if authEntity != entityType: continue
        if authPath == dataPath: return true
        if authPath ends with "/*":
            prefix = authPath without trailing "/*"
            if dataPath starts with prefix + "/": return true
            if dataPath == prefix: return true
    return false
```

### 6.4 Multiple Issuers Per Path

Multiple issuers are permitted for the same entity:path — for example, competing search providers or valuers. The federation does not enforce exclusivity; state assembly (see [Sub-spec 07](/specs/07-state-assembly/)) merges credentials from multiple issuers for the same path. How a conflict between them is resolved is not prescribed; the reference composer's default is stated in [07 §7](/specs/07-state-assembly/).

### 6.5 Authorisation of an Assertion

This is the single statement of how a credential at the `assertion` level (§8.4) is authorised. Other sub-specs ([02 §3.2.1](/specs/02-vc-data-model/), [07 §3.3](/specs/07-state-assembly/), [13 §3.1](/specs/13-reference-implementations/), [16 §9](/specs/16-framework-ontology/)) defer to it.

An assertion is not authorised by `delegation.authorised_paths`. Its issuer is a person, who holds no Trust Mark; the account provider that hosts the person's DID holds an `account-provider` Trust Mark, which carries no paths; and the statement is the person's, not the provider's. It is authorised instead by the **relationship** of the person who made the statement. A verifier accepts an assertion-level credential when all of the following hold:

1. The issuer is the person's own DID ([02 §3.2.1](/specs/02-vc-data-model/)). Where that DID is hosted, it is hosted by a provider holding a valid `account-provider` Trust Mark (§5.4). A self-custody `did:key` is accepted on the strength of condition 3 alone.
2. The credential is signed with a key listed under `assertionMethod` in that DID's document.
3. When the credential was issued, that person held a relationship credential entitling them to make statements about the credential's subject:
   - a seller holding a SellerCapacity on a Transaction, about the Property and Titles of that Transaction, such as the answers to the property information forms ([02 §3.4](/specs/02-vc-data-model/));
   - a buyer on an Offer, about their own circumstances on that Offer ([02 §3.7a](/specs/02-vc-data-model/));
   - a giftor, about their own Gift ([02 §3.6](/specs/02-vc-data-model/)).
4. That relationship credential is itself valid under its own issuer rule ([16 §9](/specs/16-framework-ontology/)).

No list of paths limits what a seller may state. A seller's statement on a path that an authorised issuer also populates is recorded, attributed to the seller, and at the `assertion` level. Under the reference composer's default it gives way to the higher trust level ([07 §7.2](/specs/07-state-assembly/)). A relationship that ends later does not withdraw a statement made while it held: the statement remains an attributable record of what the person said at the time.

---

## 7. Trust Resolution

When a verifier receives a VC, trust resolution proceeds as follows:

```
┌────────────────────────────────────────────┐
│ 1. Parse VC; extract issuer identifier    │
│    (DID or HTTPS URL) and entity:paths    │
└───────────────┬────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────────┐
│ 2. Fetch issuer Entity Configuration       │
│    from .well-known/openid-federation      │
└───────────────┬────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────────┐
│ 3. Walk authority_hints to Trust Anchor    │
│    At each step, fetch the superior's      │
│    Subordinate Entity Statement about the  │
│    issuer; verify signatures; collect JWKS │
└───────────────┬────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────────┐
│ 4. Verify Trust Anchor identity            │
│    Trust Anchor key MUST match pinned      │
│    value. Fail if not.                     │
└───────────────┬────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────────┐
│ 5. Verify Trust Mark(s)                   │
│    Verify signature by a permitted issuer  │
│    listed in trust_mark_issuers at the TA. │
│    Optionally poll trust_mark_status.      │
└───────────────┬────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────────┐
│ 6. Check delegation.authorised_paths       │
│    For each entity:path in the VC, run     │
│    the path matching algorithm against the │
│    Trust Mark's delegation claim.          │
└───────────────┬────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────────┐
│ 7. Return TrustResolutionResult            │
└────────────────────────────────────────────┘
```

### 7.1 Result Object

```typescript
interface TrustResolutionResult {
  /** Whether the issuer is trusted for the claimed paths */
  trusted: boolean;

  /** The issuer's federation entity identifier */
  issuer: string;

  /** Trust chain: [leaf, ..., trust anchor] */
  trustChain: string[];

  /** Issuer trust level from the delegation claim (§8.1–8.3). Federation
   *  resolution never returns "assertion": that level is assigned per
   *  credential from its evidence (§8.4). */
  trustLevel: "root_issuer" | "trusted_proxy" | "account_provider" | null;

  /** Whether all entity:paths in the VC are covered by delegation.authorised_paths */
  pathsCovered: boolean;

  /** Paths not covered by the delegation claim */
  uncoveredPaths: string[];

  /** Non-fatal warnings */
  warnings: string[];
}
```

---

## 8. Trust Levels

This section is the canonical PDTF trust-level taxonomy. Sub-spec 07 §7.2, 00 and the documentation site use these identifiers and defer to it. There are **four** trust levels:

- **Three issuer levels**, recorded in the federation as `delegation.trust_level` on the issuer's Trust Mark: `root_issuer`, `trusted_proxy` and `account_provider`.
- **One credential level**, `assertion`. The federation does not record it. It applies to a credential whose evidence is a person's own statement (§8.4).

The federation therefore records the trust level of each **issuer**. A verifier reads the level of an individual **credential** from the issuer's level together with the credential's `evidence`.

### 8.1 `root_issuer`

The primary authoritative source for the data. Issues VCs directly from its own canonical dataset. Examples: HM Land Registry (title data), MHCLG EPC Register, Valuation Office Agency. `delegation.proxy_for` is omitted.

### 8.2 `trusted_proxy`

An authorised intermediary that fetches data from a primary source's API and repackages it as signed VCs. `delegation.proxy_for` is REQUIRED and references the root issuer's entity identifier. The VC's `evidence` MUST include an `ElectronicRecord` for the source call it was built from, carrying the source in `source` and the time of the call in `retrievedAt`, and SHOULD carry `apiEndpoint` and `requestId` ([02 §6.4](/specs/02-vc-data-model/)), so that each claim can be traced back to the primary source.

### 8.3 `account_provider`

A platform that issues user or organisation DIDs and is responsible for identity verification at onboarding. Uses the separate `account-provider` trust mark (not `pdtf-verified-issuer`). Carries `delegation.identity_verification` and, where it hosts DIDs, `delegation.hosted_dids` (§5.4). Under the working assumption in [02 §3.2.1](/specs/02-vc-data-model/), an account provider hosts its users' DIDs and holds their keys, and signs their assertions under their DIDs, not its own. Those credentials carry the `assertion` level (§8.4), not `account_provider`. An account provider also issues `IdentityBindingCredential`s ([02 §3.9](/specs/02-vc-data-model/)), binding a user's DID to an identity credential in another format on the basis of a check it procured. Those carry the `account_provider` level, and the checks they rest on are among those listed in `delegation.identity_verification`.

### 8.4 `assertion`

A person stating something as true, recorded against their verified identity. The TA6 / BASPI answers are the canonical case: whether the boiler has been serviced, whether there has been a boundary dispute. No registry holds these facts. Only the person can state them, and they carry liability for what they say.

- **How it is identified.** A credential is at the `assertion` level when its issuer is a person's DID ([02 §3.2.1](/specs/02-vc-data-model/)): one hosted by an account provider (§5.4), whose key the provider holds, or a `did:key` the person holds in their own wallet. A person's DID never holds a Trust Mark of its own, so federation trust resolution cannot place it at any other level.
- **How it is authorised.** By the person's relationship to the subject, not by authorised paths (§6.5).
- **What it means.** It is a signed, attributable statement, not independent confirmation. Verifiers MUST NOT treat it as registry data.
- **Why it is a level.** It is traceable to an identified individual and the liability that attaches to them. A physically signed form is not.
- **Not a federation level.** It never appears as `delegation.trust_level`, and federation trust resolution never returns it (§7.1).

### 8.5 Comparison

| Aspect | root_issuer | trusted_proxy | account_provider | assertion |
|--------|-------------|---------------|------------------|-----------|
| Applies to | Issuer | Issuer | Issuer | Credential |
| Recorded in | `delegation.trust_level` | `delegation.trust_level` | `delegation.trust_level` | Issuer is a person's DID |
| Data source | Own canonical dataset | Primary source API | User onboarding / identity verification | The person's own statement |
| VC content | Authoritative assertion | Faithful reproduction | Identity binding | Attributable statement |
| `proxy_for` required | No | Yes | No | — |
| Trust mark ID | `pdtf-verified-issuer` | `pdtf-verified-issuer` | `account-provider` | — (issuer holds `account-provider`) |
| Phase | Phase 3 (future) | Phase 1 (now) | Phase 1 (now) | Phase 1 (now) |

Conflict ordering for state assembly, highest first: `root_issuer` > `trusted_proxy` > `account_provider` > `assertion` ([07 §7.2](/specs/07-state-assembly/)).

---

## 9. Federation Metadata Cache

Verifiers MUST NOT resolve trust chains from scratch on every credential verification. OpenID Federation provides several caching hooks.

### 9.1 Cache Keys

| Object | Cache key | Recommended TTL |
|--------|-----------|-----------------|
| Entity Configuration | `iss` URL | `exp - iat` (typically 1 day) |
| Subordinate Entity Statement | `(iss, sub)` | `exp - iat` (typically 1 day) |
| Trust Mark JWT | `(iss, sub, id)` | `exp - iat` |
| Trust Mark status | `(iss, sub, id)` | 1 hour |
| Hosted DID document | DID | 1 hour ([03 §7.3](/specs/03-did-methods/)) |

### 9.2 Stale Behaviour

| Scenario | Behaviour |
|----------|-----------|
| Cache fresh | Use cache |
| Cache expired, fetch succeeds | Replace cache |
| Cache expired, fetch fails, within stale window (24h) | Use stale, log warning |
| No cache, fetch fails | Fail verification |

**Fail-open vs fail-closed** is a deployment decision. Reference implementations default to fail-closed for high-assurance verifier contexts and fail-open with `trustUnverified` flagging for UI display.

### 9.3 Bootstrap Bundle

Reference implementations SHOULD ship with a bundled snapshot of the Trust Anchor's Entity Configuration and the set of currently active Subordinate Entity Statements. This is used on first run before any network fetch and as a last-resort fallback.

---

## 10. Governance

### 10.1 Phase 1

The Trust Anchor is operated by the Phase 1 operator, as the interim, project-led arrangement ([00 §6.5](/specs/00-architecture-overview/)). That operator also holds every other ecosystem role ([00 §6.6](/specs/00-architecture-overview/)): it is the sole account provider, runs the adapters, and is the orchestrator and repository for every transaction. Each role is held by a separate entity with its own key ([06 §3.3](/specs/06-key-management/)), so that each can pass to another organisation without disturbing the others, but while one organisation holds them all the Trust Anchor is not outside the data path ([00 §6.6.3](/specs/00-architecture-overview/)). Long-term governance is held open by consultation [Q-TRUST-ANCHOR](/consultation/#q-trust-anchor).

| Role | Responsibility | Phase 1 Holder |
|------|---------------|----------------|
| Trust Anchor operator | Signs Entity Statements and Trust Marks; operates federation endpoints | The Phase 1 operator |
| Trust Mark issuer (`pdtf-verified-issuer`) | Decides which adapters/issuers are accredited | The Phase 1 operator |
| Trust Mark issuer (`account-provider`) | Accredits account providers | The Phase 1 operator |
| Trust Mark issuer (`orchestrator`, proposed) | Accredits orchestrators ([00 §6.6.2](/specs/00-architecture-overview/)) | The Phase 1 operator |
| Trust Mark issuer (`repository`, proposed) | Accredits repositories ([03 §6.5](/specs/03-did-methods/)) | The Phase 1 operator |
| Trust Mark issuer (`regulated-conveyancer`) | Issues conveyancer trust marks | The Phase 1 operator (interim). Issuance by the regulators (SRA, CLC) is a possible target, not an arrangement either has agreed |

### 10.2 Accreditation Process

1. Entity applies to the Trust Anchor operator
2. Trust Anchor verifies the entity against the published criteria of each Trust Mark it applies for (§10.5). Regulatory registration for a conveyancer is an example of such a criterion, not the criteria themselves
3. Trust Anchor issues a Subordinate Entity Statement and the appropriate Trust Marks, or refuses and records why (§10.5)
4. Entity publishes its Entity Configuration referencing the Trust Anchor via `authority_hints`

### 10.3 Emergency Revocation

If an issuer is compromised, the Trust Anchor:

1. Marks the Trust Mark as revoked via the `federation_trust_mark_status_endpoint`
2. Stops serving the Subordinate Entity Statement (or serves one with `exp` in the past)
3. Publishes an incident note

Verifiers polling the status endpoint (recommended every hour for high-impact trust marks) pick up the revocation within that interval.

### 10.4 Phase 2+

As PDTF 2.0 adoption grows, a multi-stakeholder property-sector governance body should operate the Trust Anchor (or become a higher-level Trust Anchor above the Phase 1 operator). Multiple Trust Mark issuers will emerge (e.g. SRA issues `regulated-conveyancer` directly). No schema changes are required — this is native OpenID Federation topology.


### 10.5 Criteria, Refusal and Review

:::note[Proposed: what admission must publish and record]
This section states what must be published and recorded for admission to the federation to be objective and open to challenge. It does not decide who operates the Trust Anchor, who issues each Trust Mark, or who hears a review: those are held open by consultation [Q-TRUST-ANCHOR](/consultation/#q-trust-anchor).
:::

**Published criteria.** Each Trust Mark type has a published policy, at the URL in its `ref` claim (§5). The policy MUST state:

- the eligibility criteria, each testable against evidence the applicant can supply;
- the evidence required for each criterion;
- the conformance level the applicant must pass ([15](/specs/15-conformance-testing/));
- the time within which a decision is made;
- the grounds on which the mark is suspended or withdrawn;
- the route for review of a refusal or withdrawal.

A Trust Mark is granted on the published criteria and on nothing else. A policy change is published before it takes effect, with its effective date, and a mark already held is assessed against the new criteria only from that date.

**Decision record.** Every grant, refusal, suspension and withdrawal is recorded with the criteria applied. A refusal, suspension or withdrawal also records the criterion not met and the evidence relied on, and the applicant receives that record. The issuer of the mark publishes the number of applications, grants, refusals and withdrawals for each mark type and period, without naming applicants. Emergency revocation (§10.3) is recorded in the same way once the incident allows.

**Review.** An applicant that is refused, or whose mark is suspended or withdrawn, may ask for a review against the published criteria. The review is carried out by someone other than the person who made the decision, and its outcome is recorded in the same way. Whether a further appeal lies to a body independent of the Trust Anchor operator, and what powers it has, are governance questions this specification does not answer.

---

## 11. Migration Path

> **Decision D24:** 3-phase evolution: platform proxies → separately hosted adapters → root issuers.

### 11.1 Phase 1 → Phase 2: Adapter Independence

1. New adapter publishes Entity Configuration at its own domain
2. Trust Anchor issues new Subordinate Entity Statement + Trust Mark
3. Old adapter's Trust Mark lifetime is not renewed; status endpoint eventually returns `revoked`
4. During overlap both adapters are live

### 11.2 Phase 2 → Phase 3: Root Issuer Activation

When a primary source (e.g. HMLR) begins issuing PDTF-compliant VCs directly:

1. HMLR publishes its own Entity Configuration, optionally as a subordinate of the PDTF Trust Anchor, or as its own Trust Anchor that PDTF verifiers pin alongside `https://propdata.org.uk`
2. The Trust Anchor issues a `pdtf-verified-issuer` Trust Mark to HMLR with `trust_level: root_issuer`
3. The corresponding proxy's Trust Mark is allowed to expire / marked revoked
4. Verifiers begin preferring the root issuer's credentials

### 11.3 Backward Compatibility

Existing VCs issued by deprecated proxies remain cryptographically valid — signatures don't change. Trust Mark status affects **new verification decisions**, not historical ones.

---

## 12. Security Considerations

### 12.1 Trust Anchor Key Compromise

**Threat:** An attacker obtains the Trust Anchor's signing key and mints fraudulent Entity Statements or Trust Marks.

**Mitigations:**
- HSM-held root keys with break-glass procedures
- Annual key rotation with overlap period
- Monitoring for unexpected signing events
- Reference implementations pin key IDs as well as raw keys

### 12.2 `did:web` DNS Attacks

**Threat:** An attacker compromises DNS for a subordinate domain and serves a malicious DID document / Entity Configuration.

**Mitigations:**
- DNSSEC on all `did:web` domains used in the federation
- The Subordinate Entity Statement pins the JWKS — verifiers MUST use the Trust Anchor's pinned keys, not the DNS-delivered ones, as authoritative
- Certificate Transparency monitoring for federation domains

### 12.3 Stale Cache Exploitation

**Threat:** Attacker targets the window between a Trust Mark being revoked and verifier caches refreshing.

**Mitigations:**
- Short-lived Trust Marks (days, not years)
- Active `trust_mark_status_endpoint` polling for high-impact marks
- VC-level revocation (status lists, [14 §1](/specs/14-credential-revocation/)) operates on minutes, independent of federation caches

### 12.4 Enumeration and Privacy

The federation endpoints are public. They reveal which organisations participate in PDTF 2.0 and what they are authorised for. This is intentional — transparency is a feature of the trust model. No personal data is exposed. A person's DID is hosted under their account provider's domain, and the provider's Trust Mark publishes only the prefix (`delegation.hosted_dids`, §5.4), so the federation reveals the account *provider* but not individual users.

---

## 13. Open Questions

| # | Question | Status |
|---|----------|--------|
| Q1 | Should `pdtf-verified-issuer` Trust Marks support multiple `authorised_paths` arrays (to distinguish paths by trust level)? | Open |
| Q2 | Should the Trust Anchor also publish a signed aggregate list for verifiers that want to pre-load the whole federation? | Open |
| Q3 | How should "multi-path" credentials be handled when some paths are covered and some are not? | Leaning: ALL paths must be covered |
| Q4 | Separate Trust Anchor for test/staging, or a `test` marker on trust marks? | Open |
| Q5 | Should the federation publish a separate `proxy_for` trust mark for proxies of non-root data? | Open |
| Q6 | When a credential is built to another grounded schema ([02 §15.1](/specs/02-vc-data-model/)), `authorised_paths` is applied to the PDTF paths its fields translate to ([07 §3.5](/specs/07-state-assembly/)). Should Trust Marks instead, or also, authorise grounded terms, so that authorisation does not depend on a translation to PDTF paths? | Open (consultation Q-GROUNDING) |
| Q7 | How does a verifier establish trust in issuers of credentials in other formats that sit outside this federation, such as a mobile driving licence issued under an ISO/IEC 18013-5 trust list ([02 §15.2](/specs/02-vc-data-model/))? Does the Trust Anchor publish which external trust frameworks it recognises, and for which purposes? | Open (consultation Q-OTHER-FORMATS) |

---

## 14. Implementation Notes

### 14.1 Reference Implementation

Federation trust resolution lives in the `@pdtf/core` package:

```
property-data-standards-co/core
├── src/
│   ├── federation/
│   │   ├── fetch.ts              # Entity Configuration + Statement fetching
│   │   ├── cache.ts              # Federation metadata cache
│   │   ├── resolve.ts            # Trust chain resolution
│   │   ├── trustMark.ts          # Trust Mark JWT verification
│   │   ├── pathMatch.ts          # Entity:path matching
│   │   └── types.ts
│   └── ...
```

### 14.2 Integration with VC Validator

```typescript
import { verifyCredential } from '@pdtf/vc-validator';

const result = await verifyCredential(credential, {
  trustAnchor: 'https://propdata.org.uk',
  trustAnchorKeys: pinnedJwks,
  federationCache: cache,
  trustFailMode: 'closed',
});

// result.federation contains TrustResolutionResult
// result.signature contains cryptographic verification result
// result.revocation contains revocation check result
// result.valid is the composite boolean
```

### 14.3 Architecture Decision References

| Decision | Summary | Status |
|----------|---------|--------|
| **D8** | Trust infrastructure is OpenID Federation with the PDTF Trust Anchor at `https://propdata.org.uk` (interim operator; governance held open, consultation Q-TRUST-ANCHOR) | ✅ Confirmed (supersedes earlier GitHub-TIR decision) |
| **D20** | Authorisation expressed as entity:path combinations inside the Trust Mark `delegation` claim | ✅ Confirmed |
| **D21** | Account providers carry an `account-provider` Trust Mark; hosted user and organisation DIDs traced via `delegation.hosted_dids` and the DID document's `controller` (§5.4) | ✅ Confirmed (mechanism revised in v0.5) |
| **D24** | 3-phase evolution: platform proxies → independently hosted adapters → primary-source root issuers | ✅ Confirmed |

---

## Appendix A: Entity:Path Quick Reference

| Entity:Path | Description | Typical Issuer |
|-------------|-------------|----------------|
| `Title:/titleNumber` | Title number | HMLR (via proxy) |
| `Title:/titleExtents` | Boundary geometry (GeoJSON) | HMLR (via proxy) |
| `Title:/registerExtract/*` | Full register extract | HMLR (via proxy) |
| `Title:/ownership/*` | Ownership assertions | HMLR (via proxy) |
| `Property:/energyEfficiency/certificate` | EPC certificate | MHCLG (via proxy) |
| `Property:/environmentalIssues/flooding/*` | Flood risk data | EA (via proxy) |
| `Property:/councilTax/*` | Council tax band + valuation | VOA (via proxy) |
| `SellerCapacity:/status` | SellerCapacity claim status | Account provider |
| `Representation:/role` | Representation role | Account provider |

---

## Appendix B: Glossary

| Term | Definition |
|------|-----------|
| **Trust Anchor** | The root entity of the federation; signs Entity Statements and Trust Marks |
| **Entity Configuration** | A self-signed JWT an entity publishes at `.well-known/openid-federation` describing itself |
| **Subordinate Entity Statement** | A JWT signed by a superior entity describing a subordinate |
| **Trust Mark** | A signed JWT asserting a subject meets a named policy |
| **`delegation` claim** | PDTF extension to the Trust Mark carrying `trust_level`, `authorised_paths`, `proxy_for` |
| **Trust Chain** | The sequence of Entity Statements from leaf issuer back to the Trust Anchor |
| **Entity:path** | `Entity:/json/pointer/path` — a location in the PDTF entity graph |
| **Root issuer** | Primary authoritative data source (e.g. HMLR) |
| **Trusted proxy** | Authorised intermediary that repackages source data as VCs |
| **Account provider** | Platform that issues user/org DIDs with identity verification |
| **Assertion** | Credential-level trust level for a person's own statement, issued under the person's DID, §8.4 |

---
