---
title: "04 OpenID Federation Trust Architecture"
description: "PDTF 2.0 specification document."
---


**Version:** 0.15 (Draft)
**Date:** 2 January 2027
**Author:** Ed Molyneux
**Status:** Draft
**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

**Changes in v0.15:** Five points that two readers building a verifier from the text alone could not settle are now stated: how evidence names the source an entry is for (§6.1, `sources`), the form of a Trust Mark type (§5), the configuration address of an entity with a path (§4), which key signs an entity's configuration (§7.2), and how Trust Mark status is asked for and when it must be (§5.3). Every source issues under a named instrument, and authority by entity and path is withdrawn (§6, D20, D39 in [19](/specs/19-instruments/)). What an instrument declares and when something is one move to [19 §4, §5](/specs/19-instruments/). Trust Marks follow the final OpenID Federation 1.0: the type is `trust_mark_type`, the JWT types are stated, and the PDTF claim is renamed `pdtf_authority`, because the standard already defines `delegation` for something else (§5). §7.2 (new) says how an issuer's DID maps to its federation entity and which key must have signed. §6.5 covers a person's own details.

**Changes in v0.14:** §4 says that `openid_credential_issuer` metadata is needed only by an issuer that issues into wallets ([11 §10](/specs/11-api-design/)).

**Changes in v0.13:** §6 is rewritten: an issuer is authorised for named **instruments** ([02 §4.4](/specs/02-vc-data-model/)), each with its own trust level and source, in place of entity types and paths. This follows from who issues what: a source issues a certificate, a register entry or a search, not a set of paths. §6.2 states what each instrument declares about how it is issued, and §6.3 when something should be an instrument. Authorisation by path stays only for a source with no instrument yet (§6.6). D36 replaces D20. §13 Q1 is resolved, Q3 and Q6 are narrowed, and Q8 and Q9 are new. §8.2 proposes the evidence for an intermediary that reads a document, and the leasehold pack is in Appendix A as an instrument in review.

**Changes in v0.12:** §6.5 says what may be read from a seller's form response before their capacity credential exists: the capacity they declare, as unproven, and nothing else.

**Changes in v0.11:** New §6.6 (provisional, consultation Q-GROUNDING): a Trust Mark can authorise an issuer for named instruments ([02 §4.4](/specs/02-vc-data-model/)). §6.5 covers a form that also asks about the sale and the seller's own capacity. §13 Q6 notes the position.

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
6. [Authority to Issue](#6-authority-to-issue)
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

PDTF 2.0 answers this question using **[OpenID Federation 1.0](https://openid.net/specs/openid-federation-1_0.html)**. A federation Trust Anchor publishes signed Entity Statements about subordinate entities, and issues signed **Trust Marks** that carry a PDTF-specific `pdtf_authority` claim naming the instruments an issuer is authorised to issue: which certificates, register entries, searches or reports, at what trust level and on whose behalf.

Verifiers establish trust by:

- Resolving the issuer's Entity Configuration (at `.well-known/openid-federation`)
- Walking the `authority_hints` chain to a recognised Trust Anchor
- Verifying the Trust Anchor's signed Entity Statement about the issuer
- Verifying the Trust Mark JWT(s) the issuer presents
- Checking that the `pdtf_authority` claim names the instrument the VC responds to (§6.1)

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

Everything is an OpenID Federation standard construct where one exists: Entity Configuration, Subordinate Entity Statements, Trust Marks, Trust Chain resolution. PDTF's only extension is a single claim (`pdtf_authority`) inside the Trust Mark.

### 2.2 Signed All The Way Down

Every level of the trust chain is a signed JWT. A verifier never has to "trust GitHub" or any HTTP endpoint as a source of authority — it only has to trust the Trust Anchor's public key (pinned out-of-band).

### 2.3 Authority Follows the Instrument

Trust is not binary. An issuer trusted for energy performance certificates is not thereby trusted for title registers. The Trust Mark says which **instruments** its holder may issue ([02 §4.4](/specs/02-vc-data-model/)): the certificates, register entries, searches, reports and forms that sources and professionals already produce.

An instrument is the unit because it is what an issuer answers for. A search provider does not vouch for a path in a schema. It vouches for a search, made on a date, that asked a known set of questions. Naming the search in the Trust Mark says what the issuer is accredited for in terms the issuer, its insurer and the person relying on it all recognise.

> **Decision D36:** Authority to issue data about assets is expressed as named instruments, each with its trust level and source, and not as issuer-level trust. It replaces **D20**, which expressed it as entity:path combinations.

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

The address of an Entity Configuration is the entity identifier, without any trailing `/`, followed by `/.well-known/openid-federation`. Where the identifier has a path, the path comes first: the configuration of `https://adapters.propdata.org.uk/hmlr` is at `https://adapters.propdata.org.uk/hmlr/.well-known/openid-federation`, not at the root of the host.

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
      "trust_mark_type": "https://propdata.org.uk/trust-marks/pdtf-verified-issuer",
      "trust_mark": "eyJhbGciOiJFZERTQSIs..."
    }
  ]
}
```

The `openid_credential_issuer` metadata is needed only by an issuer that also issues into wallets with OpenID4VCI ([11 §10](/specs/11-api-design/)). An adapter that only takes orders leaves it out.

### 4.2 Subordinate Entity Statement (issued by Trust Anchor)

A verifier asks the Trust Anchor's fetch endpoint for its statement about the entity, with the entity identifier percent-encoded in `sub`:

```
GET https://propdata.org.uk/federation/fetch?sub=https%3A%2F%2Fadapters.propdata.org.uk%2Fhmlr
```

The Trust Anchor returns a signed JWT:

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
The table below is the single PDTF trust mark catalogue. 00 §6.2 and the documentation site defer to it. It is provisional pending consultation [Q-TRUST-MARKS](/consultation/#q-trust-marks), which asks how granular trust must be. The working assumption is that authority over kinds of data is expressed by the instruments named in `pdtf_authority.authorised_instruments` (§6) inside one `pdtf-verified-issuer` mark, not by a mark per category. Earlier drafts listed per-category marks such as `title-data-provider`, `property-data-provider`, `search-provider`, `energy-data-provider` and `environmental-data-provider`. Those marks are withdrawn.
:::

PDTF defines the following trust marks:

| Trust Mark type | Meaning | Typical Subject |
|---------------|---------|-----------------|
| `https://propdata.org.uk/trust-marks/pdtf-verified-issuer` | Authorised to issue responses to the instruments it names | Adapters, search and report providers, root issuers |
| `https://propdata.org.uk/trust-marks/account-provider` | Authorised to issue user/organisation DIDs on behalf of people | Platforms that manage accounts for people and firms, wallet providers |
| `https://propdata.org.uk/trust-marks/regulated-conveyancer` | SRA/CLC regulated conveyancing firm | Conveyancer organisations |
| `https://propdata.org.uk/trust-marks/orchestrator` | *Proposed.* Authorised to host Transaction DIDs and to issue Transaction and TransactionRole credentials ([00 §6.6](/specs/00-architecture-overview/)) | Conveyancing and agency platforms, transaction management services |
| `https://propdata.org.uk/trust-marks/repository` | *Proposed.* Holds credentials about subjects for others, and answers subject queries ([03 §6.5](/specs/03-did-methods/)) | Account providers, orchestrators, custodians of the enduring record |

**The form of a type.** A Trust Mark type is `{Trust Anchor}/trust-marks/{name}`, where `{Trust Anchor}` is the entity identifier of the Trust Anchor whose catalogue defines it. The table gives the types under `https://propdata.org.uk`. A test Trust Anchor, or a successor (§3), defines the same names under its own identifier, and a verifier MUST form the types it accepts from the Trust Anchor it has pinned. A mark of a type under another Trust Anchor is not accepted, so a mark granted for testing is worth nothing outside the test.

The last two rows follow the ecosystem roles of [00 §6.6](/specs/00-architecture-overview/). A role needs a Trust Mark only where it issues for others or hosts for others; a relying party or a holder needs none.

### 5.1 `pdtf-verified-issuer` Structure

```json
{
  "iss": "https://propdata.org.uk",
  "sub": "https://adapters.propdata.org.uk/hmlr",
  "trust_mark_type": "https://propdata.org.uk/trust-marks/pdtf-verified-issuer",
  "iat": 1776038400,
  "exp": 1776643200,
  "ref": "https://propdata.org.uk/trust-marks/pdtf-verified-issuer/policy",
  "pdtf_authority": {
    "authorised_instruments": [
      {
        "instrument": "https://trust.propdata.org.uk/schemas/instruments/titleRegister.json",
        "trust_level": "trusted_proxy",
        "proxy_for": "https://hmlr.gov.uk",
        "sources": ["landregistry.data.gov.uk"]
      }
    ]
  }
}
```

The `pdtf_authority` claim is the one PDTF extension, and §6 defines it. Everything else is as [OpenID Federation 1.0](https://openid.net/specs/openid-federation-1_0.html) defines it. Earlier drafts called the claim `delegation`. The standard uses that name for a signed JWT by which the owner of a Trust Mark type lets another entity issue it, so a PDTF verifier MUST NOT read PDTF authority from a claim of that name.

**JWT types.** Each signed object states its type in the `typ` header, and a `kid` naming the key that signed it. An Entity Configuration and a Subordinate Entity Statement carry `entity-statement+jwt`; a Trust Mark carries `trust-mark+jwt`. A verifier MUST reject an object whose `typ` is absent or is not the one expected, so that one kind of statement cannot be passed off as another.

### 5.2 `account-provider` Structure

```json
{
  "iss": "https://propdata.org.uk",
  "sub": "https://platform.example.com",
  "trust_mark_type": "https://propdata.org.uk/trust-marks/account-provider",
  "iat": 1776038400,
  "exp": 1776643200,
  "pdtf_authority": {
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

Each Trust Mark carries `iat` and `exp`. The Trust Anchor SHOULD set short lifetimes (days, not years) for high-impact Trust Marks; the examples in §5.1–5.2 use seven days and are re-issued before expiry.

Expiry alone is too slow for a compromised issuer, so a verifier MUST also check the status of the Trust Mark it relies on, and MUST ask again once the answer it holds is older than the lifetime in §9.1. The request and the answer are those of OpenID Federation 1.0 §8.4. The verifier sends the mark itself to the `federation_trust_mark_status_endpoint` in the Entity Configuration of the entity that issued the mark:

```
POST /federation/trust_mark_status HTTP/1.1
Host: propdata.org.uk
Content-Type: application/x-www-form-urlencoded

trust_mark=eyJhbGciOiJFZERTQSIs...
```

The answer is a JWT of type `trust-mark-status-response+jwt`, signed with a federation key of the mark's issuer:

```json
{
  "iss": "https://propdata.org.uk",
  "iat": 1776042000,
  "trust_mark": "eyJhbGciOiJFZERTQSIs...",
  "status": "active"
}
```

The standard defines four values: `active`, `expired`, `revoked` and `invalid`. A verifier MUST check the answer's signature, its `typ`, and that its `iss` and `trust_mark` are the mark's issuer and the mark it asked about. It accepts the mark only when the status is `active`. Any other value means the mark is not valid. No answer is a failed fetch, and §9.2 applies.

### 5.4 Hosted DIDs

An account provider hosts the DIDs of the people and organisations it onboards under its own domain, and holds their keys ([02 §3.2.1](/specs/02-vc-data-model/), [03 §4.1–4.2](/specs/03-did-methods/)). Its `account-provider` Trust Mark declares where, in `pdtf_authority.hosted_dids`: a list of `did:web` prefixes, each of which MUST be the provider's own `did:web` followed by one or more path segments.

A verifier treats a DID as hosted by a trust-marked account provider when all of the following hold:

1. The DID begins with one of the provider's `hosted_dids` prefixes, followed by `:` and a single further segment.
2. The resolved DID document names the provider's DID as `controller`.
3. The provider's `account-provider` Trust Mark is valid and not revoked (§5.3).

Both the prefix and the `controller` are needed. The prefix alone shows only where the document is served; the `controller` alone is a claim any document could make. Together they show that a trust-marked provider publishes the document and accepts custody of the key.

This replaces the managed-organisations document of earlier drafts, a signed list of provider-managed `did:key` identifiers. A prefix does not grow with the number of accounts, does not have to be fetched and cached separately, and does not publish a list of the provider's customers.

A DID that is not hosted, such as a self-custody `did:key` or a firm's own `did:web`, is not thereby untrusted. A person's DID is tied to the transaction by the relationship credential naming it (§6.5), and a firm's by its own Trust Mark.

---

## 6. Authority to Issue

:::caution[Working assumption: provisional, consultation Q-TRUST-MARKS and Q-GROUNDING]
This is the single statement of how an issuer's authority is expressed. [02 §4.4](/specs/02-vc-data-model/), [07 §3.3](/specs/07-state-assembly/) and [16 §9](/specs/16-framework-ontology/) defer to it. It answers how granular a Trust Mark is ([Q-TRUST-MARKS](/consultation/#q-trust-marks)), and rests on responses to instruments being how such data is carried ([Q-GROUNDING](/consultation/#q-grounding)).
:::

Authority to issue comes in four forms, and each credential falls under exactly one.

| What is issued | Authority | Stated in |
|---|---|---|
| A response to an instrument, by a source, a proxy for one, or a professional | A Trust Mark naming the instrument | §6.1 |
| A person's own statement, such as an answered property information form | The relationship that person holds in the sale | §6.5 |
| Answers compiled from several sources, such as a material information summary | The relationship the compiler holds in the sale | §6.2 |
| A relationship, such as a seller's capacity or an instruction to act | The issuer rule of that credential type | [16 §9](/specs/16-framework-ontology/) |

There is no other route. A source that no instrument describes publishes one, or its proxy does ([19 §7](/specs/19-instruments/)), and is then accredited for it (§6.6).

### 6.1 Authorisation by Instrument

The `pdtf_authority` claim of a `pdtf-verified-issuer` Trust Mark carries `authorised_instruments`, a list with one entry for each instrument the holder may issue:

| Field | Required | Meaning |
|---|---|---|
| `instrument` | Required | The identifier of one edition of one instrument |
| `trust_level` | Required | `root_issuer` or `trusted_proxy` (§8), for this instrument |
| `proxy_for` | Where `trust_level` is `trusted_proxy`, and only there | The entity identifier of the source whose record is reproduced |
| `sources` | Optional, and only beside `proxy_for` | The hostnames at which that source's record is read, as evidence gives them in `source`. Left out, the only one is the host of `proxy_for` |

The level and the source belong to the entry and not to the issuer, because one organisation can stand in different places for different instruments. A search provider may write its own environmental report and also fetch energy performance certificates from a public register:

```json
{
  "pdtf_authority": {
    "authorised_instruments": [
      {
        "instrument": "https://trust.propdata.org.uk/schemas/instruments/environmentalReport.json",
        "trust_level": "root_issuer"
      },
      {
        "instrument": "https://trust.propdata.org.uk/schemas/instruments/energyPerformanceCertificate.json",
        "trust_level": "trusted_proxy",
        "proxy_for": "https://www.gov.uk/government/organisations/ministry-of-housing-communities-local-government",
        "sources": ["get-energy-performance-data.communities.gov.uk"]
      }
    ]
  }
}
```

A verifier finds a credential's instrument from its `credentialSchema`: it is the instrument whose response schema that names. The rules are:

1. An issuer listed for an instrument is authorised for every answer to it, and for the facts those answers state, whichever entity each is about.
2. A response to an instrument the issuer is not listed for is excluded from composition as a whole. No part of it is accepted because the issuer is trusted for something similar.
3. Identifiers match exactly. There are no wildcards, so a new edition needs its own entry. An issuer accredited for one edition has not been shown to answer the questions of the next.
4. An entry gives no authority over anything else: not over another instrument that states the same facts, and not over a path in an entity schema (§6.6).
5. A mark MUST NOT hold two entries for one instrument at the same trust level and for the same source.
6. Evidence names the source an entry is for when its `source` equals, without regard to case, one of the entry's `sources`, or the host of `proxy_for` where the entry has none. A subdomain does not match its parent. The list is needed because a register is often served from a host other than its owner's, and the owner's identifier may be a page on a shared site.
7. A person's response to a form is an assertion, and is authorised under §6.5, not by this list.

```
function authorisationFor(credential, trustMark):
    instrument = instrumentOf(credential.credentialSchema)
    for each entry in trustMark.pdtf_authority.authorised_instruments:
        if entry.instrument != instrument: continue
        if entry.trust_level == "trusted_proxy"
           and not evidenceNamesSource(credential, entry): continue
        return entry        // its trust_level is the credential's level
    return none             // excluded whole
```

`evidenceNamesSource` is true when the credential's evidence holds the record §8.2 requires and its `source` matches the entry under rule 6.

### 6.2 What an Instrument Declares

An instrument says how it is issued as well as what it asks. Its **issuance profile** names one of four routes (source, professional, party or compiled), the source, the relationship or evidence required, and the suggested terms of use. The profile is set out in [19 §5](/specs/19-instruments/). Its consequences for authority are these.

The profile states the default. A Trust Mark's policy (§10.5) MAY ask for more evidence than the profile and never for less.

A **compiled** response is authorised by relationship. Its issuer, a person or a firm, MUST have held a relationship the profile names when it issued the response, such as an estate agent's Representation of the seller. Its level is `assertion` (§8.4). It is not a source for the facts in it. Each answer is only as strong as its own evidence, and where the credential for the underlying fact is available a reader SHOULD use that. A composer MUST NOT raise a fact taken from a compiled response above that level because of what the answer says about its source.

### 6.3 When Something Should Be an Instrument

The tests are in [19 §4](/specs/19-instruments/). The first is the one this sub-spec rests on: one kind of issuer can answer all of it. An instrument that fails it cannot be the unit of trust, because nobody can be accredited for the whole.

### 6.4 Several Issuers for One Instrument

Several issuers may be authorised for the same instrument, for example competing search providers, or two proxies for one register. The federation does not enforce exclusivity. Two different instruments may also state the same fact, as a form and a register do. State assembly ([Sub-spec 07](/specs/07-state-assembly/)) works on the facts, whichever instrument each came from. How a conflict between them is resolved is not prescribed; the reference composer's default is stated in [07 §7](/specs/07-state-assembly/).

### 6.5 Authorisation of an Assertion

This is the single statement of how a credential at the `assertion` level (§8.4) is authorised. Other sub-specs ([02 §3.2.1](/specs/02-vc-data-model/), [07 §3.3](/specs/07-state-assembly/), [13 §3.1](/specs/13-reference-implementations/), [16 §9](/specs/16-framework-ontology/)) defer to it.

An assertion is not authorised by a Trust Mark. Its issuer is a person, who holds none; the account provider that hosts the person's DID holds an `account-provider` Trust Mark, which names no instrument; and the statement is the person's, not the provider's. It is authorised instead by the **relationship** of the person who made the statement. A verifier accepts an assertion-level credential when all of the following hold:

1. The issuer is the person's own DID ([02 §3.2.1](/specs/02-vc-data-model/)). Where that DID is hosted, it is hosted by a provider holding a valid `account-provider` Trust Mark (§5.4). A self-custody `did:key` is accepted on the strength of condition 3 alone.
2. The credential is signed with a key listed under `assertionMethod` in that DID's document.
3. When the credential was issued, that person held a relationship credential entitling them to make statements about the credential's subject:
   - a seller holding a SellerCapacity on a Transaction, about the Property and Titles of that Transaction, such as the answers to the property information forms ([02 §3.4](/specs/02-vc-data-model/)). Where the statement is a response to a form ([02 §4.4](/specs/02-vc-data-model/)), its answers may also be about that Transaction and the seller's own SellerCapacity, but about no other entity;
   - a buyer on an Offer, about their own circumstances on that Offer ([02 §3.7a](/specs/02-vc-data-model/));
   - a giftor, about their own Gift ([02 §3.6](/specs/02-vc-data-model/));
   - any of these people, about their own personal details ([02 §3.10](/specs/02-vc-data-model/)).
4. That relationship credential is itself valid under its own issuer rule ([16 §9](/specs/16-framework-ontology/)).

**Before the capacity credential exists** (provisional, consultation Q-GROUNDING). A response to a form that meets conditions 1 and 2, from a person on the Transaction's roster who holds no SellerCapacity on it, fails condition 3 and is not accepted. One thing may still be read from it: the capacity in which that person says they sell, as an unproven declaration ([02 §4.4](/specs/02-vc-data-model/) rule 3, [07 §3.6](/specs/07-state-assembly/) rule 8). A declared capacity never satisfies condition 3, because a statement cannot be the authority for itself. For the other answers to be accepted, the person issues the response again once they hold the credential.

Where the statement is a response to an instrument, that instrument's issuance profile (§6.2) MUST have the party or the compiled route, and MUST name a relationship the person holds. Nobody answers a register's instrument from their own knowledge.

No further list limits what a seller may state. A seller's statement on a path that an authorised issuer also populates is recorded, attributed to the seller, and at the `assertion` level. Under the reference composer's default it gives way to the higher trust level ([07 §7.2](/specs/07-state-assembly/)). A relationship that ends later does not withdraw a statement made while it held: the statement remains an attributable record of what the person said at the time.

### 6.6 No Authority by Path

Authority is never expressed as a path in an entity schema. Earlier drafts let a Trust Mark list `authorised_paths`, first for every issuer and then only for a source with no instrument. That route is withdrawn: a verifier MUST ignore `authorised_paths` where it meets it, and MUST exclude a `PropertyCredential`, `TitleCredential` or `PersonCredential` that answers no instrument ([19 §2.1](/specs/19-instruments/), D39).

**What this costs.** Every source needs a published instrument before it can issue, which is work that a list of paths does not ask for. A new edition of a form needs every issuer's Trust Mark renewed, where a path would have carried on matching. And an issuer that can answer only part of an instrument cannot be authorised for that part: either the instrument fails the tests of [19 §4](/specs/19-instruments/), or it answers "Not known" to the rest. Whether a mark should be able to name sections is open ([19 §11 Q5](/specs/19-instruments/)).

---

## 7. Trust Resolution

When a verifier receives a VC, trust resolution proceeds as follows:

```
┌────────────────────────────────────────────┐
│ 1. Parse VC; extract issuer identifier    │
│    (DID or HTTPS URL) and instrument      │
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
│    Check its status is active (§5.3).      │
└───────────────┬────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────────┐
│ 6. Check the named instruments           │
│    Find the entry for the VC's instrument  │
│    (§6.1). Its trust level is the VC's.    │
│    None: excluded whole.                   │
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
  /** Whether the issuer is authorised for what this credential carries */
  trusted: boolean;

  /** The issuer's federation entity identifier */
  issuer: string;

  /** Trust chain: [leaf, ..., trust anchor] */
  trustChain: string[];

  /** The authorised_instruments entry that covers this credential (§6.1),
   *  or null where none does, or where no Trust Mark is needed (§6.5) */
  authorisation: {
    instrument: string;
    trustLevel: "root_issuer" | "trusted_proxy";
    proxyFor?: string;
    sources?: string[];
  } | null;

  /** Trust level from that entry, or from the pdtf_authority claim (§8.1–8.3). Federation
   *  resolution never returns "assertion": that level is assigned per
   *  credential from its evidence (§8.4). */
  trustLevel: "root_issuer" | "trusted_proxy" | "account_provider" | null;

  /** Non-fatal warnings */
  warnings: string[];
}
```

### 7.2 Which Entity, and Which Key

A credential names its issuer by DID, and the federation names its members by URL. A verifier joins the two as follows.

1. **From DID to entity.** A `did:web` identifier maps to the entity identifier made by replacing each `:` after the method with `/` and adding `https://`: `did:web:adapters.propdata.org.uk:hmlr` is `https://adapters.propdata.org.uk/hmlr`, and `did:web:propdata.org.uk` is `https://propdata.org.uk`. An encoded port (`%3A`) is decoded first.
2. **The key.** The key that signed the credential MUST be in the `jwks` of the Subordinate Entity Statement about that entity. A key found only in the DID document, or only in the entity's own configuration, is not enough: both are served from the issuer's domain, and whoever controls the domain controls both (§12.2). What is compared is the public key itself, not its `kid`: a `kid` is a label, and anyone can give a new key an old label. The DID document writes the key as multibase and the federation as a JWK, so the verifier decodes both and compares the key bytes.
3. **The entity's own configuration.** An Entity Configuration MUST be signed by a key in the `jwks` of its superior's Subordinate Entity Statement, compared in the same way. The Trust Anchor has no superior, and its configuration is checked against the pinned key. A verifier rejects a configuration signed by any other key, with whatever Trust Marks it carries.
4. **The Trust Mark.** Its `sub` MUST be the entity found by rule 1. It MUST be signed by a federation key of its issuer, established by that issuer's own trust chain under rule 3, and the issuer MUST be listed for the type in the Trust Anchor's `trust_mark_issuers`.
5. **People and hosted organisations** have no federation entity. Their DIDs are traced to an account provider under §5.4, and rules 1, 3 and 4 apply to the provider. The hosted DID's own key is the one in its DID document.

---

## 8. Trust Levels

This section is the canonical PDTF trust-level taxonomy. Sub-spec 07 §7.2, 00 and the documentation site use these identifiers and defer to it. There are **four** trust levels:

- **Three issuer levels**, recorded in the federation on the issuer's Trust Mark: `root_issuer` and `trusted_proxy`, for each instrument the mark names (§6.1), and `account_provider`, for the mark as a whole.
- **One credential level**, `assertion`. The federation does not record it. It applies to a credential whose evidence is a person's own statement (§8.4).

The federation therefore records the level at which each issuer stands **for each instrument**. A verifier reads the level of an individual **credential** from the entry for its instrument, together with the credential's `evidence`. One issuer's credentials can be at different levels.

### 8.1 `root_issuer`

The primary authoritative source for the data. Issues VCs directly from its own canonical dataset. Examples: HM Land Registry (title data), MHCLG EPC Register, Valuation Office Agency. A professional is the root issuer of their own work, such as a surveyor of their survey: the level says that the content is theirs, not that it is a public record. `proxy_for` is omitted.

### 8.2 `trusted_proxy`

An authorised intermediary that fetches data from a primary source's API and repackages it as signed VCs. `proxy_for` is REQUIRED and references the root issuer's entity identifier. The VC's `evidence` MUST include an `ElectronicRecord` for the source call it was built from, carrying the source's hostname in `source` (matched as §6.1 rule 6 says) and the time of the call in `retrievedAt`, and SHOULD carry `apiEndpoint` and `requestId` ([02 §6.4](/specs/02-vc-data-model/)), so that each claim can be traced back to the primary source.

**Proposed (§13 Q8):** where the intermediary reads a document that the source produced, and calls no service of the source's, a `DocumentExtraction` takes the place of the `ElectronicRecord`. It MUST name whoever produced the document as `documentIssuer` and MUST carry the digest of the document read. A managing agent's completed leasehold pack is the usual case. Such an entry names a kind of source and no host, so §6.1 rule 6 does not apply to it: `documentIssuer` names the source. The answers are the source's; the intermediary vouches for the reading. Words that do not fit an answer are kept as [02 §6.4.2](/specs/02-vc-data-model/) sets out.

### 8.3 `account_provider`

A platform that issues user or organisation DIDs and is responsible for identity verification at onboarding. Uses the separate `account-provider` trust mark (not `pdtf-verified-issuer`). Carries `pdtf_authority.identity_verification` and, where it hosts DIDs, `pdtf_authority.hosted_dids` (§5.4). Under the working assumption in [02 §3.2.1](/specs/02-vc-data-model/), an account provider hosts its users' DIDs and holds their keys, and signs their assertions under their DIDs, not its own. Those credentials carry the `assertion` level (§8.4), not `account_provider`. An account provider also issues `IdentityBindingCredential`s ([02 §3.9](/specs/02-vc-data-model/)), binding a user's DID to an identity credential in another format on the basis of a check it procured. Those carry the `account_provider` level, and the checks they rest on are among those listed in `pdtf_authority.identity_verification`.

### 8.4 `assertion`

A person stating something as true, recorded against their verified identity. The TA6 / BASPI answers are the canonical case: whether the boiler has been serviced, whether there has been a boundary dispute. No registry holds these facts. Only the person can state them, and they carry liability for what they say.

- **How it is identified.** A credential is at the `assertion` level when its issuer is a person's DID ([02 §3.2.1](/specs/02-vc-data-model/)): one hosted by an account provider (§5.4), whose key the provider holds, or a `did:key` the person holds in their own wallet. The one other case is a response to an instrument on the compiled route, which a firm may issue under its own DID (§6.2). A person's DID never holds a Trust Mark of its own, so federation trust resolution cannot place it at any other level.
- **How it is authorised.** By the person's relationship to the subject, not by a Trust Mark (§6.5).
- **What it means.** It is a signed, attributable statement, not independent confirmation. Verifiers MUST NOT treat it as registry data.
- **Why it is a level.** It is traceable to an identified individual and the liability that attaches to them. A physically signed form is not.
- **Not a federation level.** It never appears as a `trust_level` in a Trust Mark, and federation trust resolution never returns it (§7.1).

### 8.5 Comparison

| Aspect | root_issuer | trusted_proxy | account_provider | assertion |
|--------|-------------|---------------|------------------|-----------|
| Applies to | Issuer, for an instrument | Issuer, for an instrument | Issuer | Credential |
| Recorded in | `authorised_instruments[]` | `authorised_instruments[]` | `pdtf_authority.trust_level` | Issuer is a person's DID |
| Data source | Own canonical dataset or own work | Primary source API | User onboarding / identity verification | The person's own statement |
| VC content | Authoritative assertion | Faithful reproduction | Identity binding | Attributable statement |
| `proxy_for` required | No | Yes | No | — |
| Trust Mark type | `pdtf-verified-issuer` | `pdtf-verified-issuer` | `account-provider` | — (issuer holds `account-provider`) |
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
| Trust Mark JWT | `(iss, sub, trust_mark_type)` | `exp - iat` |
| Trust Mark status | the Trust Mark JWT | 1 hour at most (§5.3) |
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

Verifiers check status under §5.3, and so pick up the revocation within the hour that §9.1 allows a cached answer.

### 10.4 Phase 2+

As PDTF 2.0 adoption grows, a multi-stakeholder property-sector governance body should operate the Trust Anchor (or become a higher-level Trust Anchor above the Phase 1 operator). Multiple Trust Mark issuers will emerge (e.g. SRA issues `regulated-conveyancer` directly). No schema changes are required — this is native OpenID Federation topology.


### 10.5 Criteria, Refusal and Review

:::note[Proposed: what admission must publish and record]
This section states what must be published and recorded for admission to the federation to be objective and open to challenge. It does not decide who operates the Trust Anchor, who issues each Trust Mark, or who hears a review: those are held open by consultation [Q-TRUST-ANCHOR](/consultation/#q-trust-anchor).
:::

**Published criteria.** Each Trust Mark type has a published policy, at the URL in its `ref` claim (§5). The policy MUST state:

- the eligibility criteria, each testable against evidence the applicant can supply, and for `pdtf-verified-issuer` stated for each instrument, starting from its issuance profile (§6.2);
- the evidence required for each criterion;
- the conformance role the applicant must pass ([15](/specs/15-conformance-testing/));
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
2. The Trust Anchor issues a `pdtf-verified-issuer` Trust Mark to HMLR naming the title register instrument at `root_issuer`
3. The corresponding entry is dropped from the proxy's next Trust Mark, or the mark is revoked if it holds nothing else
4. Verifiers begin preferring the root issuer's credentials. The instrument does not change, so nothing that reads it does either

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
- The Subordinate Entity Statement pins the JWKS — verifiers use the Trust Anchor's pinned keys, not the DNS-delivered ones (§7.2)
- Certificate Transparency monitoring for federation domains

### 12.3 Stale Cache Exploitation

**Threat:** Attacker targets the window between a Trust Mark being revoked and verifier caches refreshing.

**Mitigations:**
- Short-lived Trust Marks (days, not years)
- The status check of §5.3, on every mark relied on, repeated at least hourly
- VC-level revocation (status lists, [14 §1](/specs/14-credential-revocation/)) operates on minutes, independent of federation caches

### 12.4 Enumeration and Privacy

The federation endpoints are public. They reveal which organisations participate in PDTF 2.0 and what they are authorised for. This is intentional — transparency is a feature of the trust model. No personal data is exposed. A person's DID is hosted under their account provider's domain, and the provider's Trust Mark publishes only the prefix (`pdtf_authority.hosted_dids`, §5.4), so the federation reveals the account *provider* but not individual users.

---

## 13. Open Questions

| # | Question | Status |
|---|----------|--------|
| Q1 | Should `pdtf-verified-issuer` Trust Marks distinguish what an issuer may issue by trust level? | Resolved: each instrument entry has its own level and source (§6.1) |
| Q2 | Should the Trust Anchor also publish a signed aggregate list for verifiers that want to pre-load the whole federation? | Open |
| Q3 | How should a credential be handled when its issuer is authorised for part of it? | Resolved: it does not arise. A response to an instrument is accepted or excluded whole (§6.1) |
| Q4 | Separate Trust Anchor for test/staging, or a `test` marker on trust marks? | Open |
| Q5 | Should the federation publish a separate `proxy_for` trust mark for proxies of non-root data? | Open |
| Q6 | How is an issuer authorised to issue data in another organisation's form or schema? | Resolved: by instrument (§6.1). The owner publishes it as an instrument ([19 §7](/specs/19-instruments/)), and nothing depends on a translation to PDTF paths (working assumption, consultation Q-GROUNDING) |
| Q7 | How does a verifier establish trust in issuers of credentials in other formats that sit outside this federation, such as a mobile driving licence issued under an ISO/IEC 18013-5 trust list ([02 §15.2](/specs/02-vc-data-model/))? Does the Trust Anchor publish which external trust frameworks it recognises, and for which purposes? | Open (consultation Q-OTHER-FORMATS) |
| Q8 | Some proxies read documents that many sources produce, such as managing agents' packs or lenders' offers. No Trust Mark can list every source by identifier. May `proxy_for` name a kind of source? | Proposed: yes. The entry names the kind, and each credential's evidence names the actual source and carries a digest of the document it was read from ([02 §6.4](/specs/02-vc-data-model/)). Whether reading a document deserves the same level as calling a register is open |
| Q9 | Who decides that something is an instrument, and who publishes its next edition when its owner takes no part? | Moved to [19 §11 Q1](/specs/19-instruments/) |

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
│   │   ├── authorise.ts          # Instrument authorisation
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
| **D20** | Authorisation expressed as entity:path combinations inside the Trust Mark `pdtf_authority` claim | Superseded by D36, and withdrawn (§6.6) |
| **D36** | Authorisation expressed as named instruments inside the Trust Mark `pdtf_authority` claim, each with its trust level and source | Working assumption (consultation Q-TRUST-MARKS, Q-GROUNDING) |
| **D21** | Account providers carry an `account-provider` Trust Mark; hosted user and organisation DIDs traced via `pdtf_authority.hosted_dids` and the DID document's `controller` (§5.4) | ✅ Confirmed (mechanism revised in v0.5) |
| **D24** | 3-phase evolution: platform proxies → independently hosted adapters → primary-source root issuers | ✅ Confirmed |

---

## Appendix A: Who Issues What

The table of instruments, their routes and typical issuers is in [19 Appendix A](/specs/19-instruments/).

---

## Appendix B: Glossary

| Term | Definition |
|------|-----------|
| **Trust Anchor** | The root entity of the federation; signs Entity Statements and Trust Marks |
| **Entity Configuration** | A self-signed JWT an entity publishes at `.well-known/openid-federation` describing itself |
| **Subordinate Entity Statement** | A JWT signed by a superior entity describing a subordinate |
| **Trust Mark** | A signed JWT asserting a subject meets a named policy |
| **`pdtf_authority` claim** | PDTF extension to the Trust Mark carrying `authorised_instruments`, or an account provider's `identity_verification` and `hosted_dids` |
| **Instrument** | One edition of a form, or one kind of certificate, register entry, search or report ([02 §4.4](/specs/02-vc-data-model/)). The unit an issuer is authorised for |
| **Issuance profile** | An instrument's statement of who issues it, by which route and on what evidence (§6.2) |
| **Trust Chain** | The sequence of Entity Statements from leaf issuer back to the Trust Anchor |
| **Entity:path** | `Entity:/json/pointer/path` — a location in the PDTF entity graph. Never used for authorisation (§6.6) |
| **Root issuer** | Primary authoritative data source (e.g. HMLR) |
| **Trusted proxy** | Authorised intermediary that repackages source data as VCs |
| **Account provider** | Platform that issues user/org DIDs with identity verification |
| **Assertion** | Credential-level trust level for a person's own statement, issued under the person's DID, §8.4 |

---
