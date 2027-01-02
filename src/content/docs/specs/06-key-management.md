---
title: "06 Key Management"
description: "PDTF 2.0 specification document."
---


**Version:** 0.12 (Draft)
**Date:** 2 January 2027
**Author:** Ed Molyneux
**Status:** Draft
**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

**Changes in v0.12:** §8 and §9 signed a further SHA-256 of the two joined hashes, which `eddsa-jcs-2022` does not do; the message is the 64 joined bytes. §9.2 finds the issuer's trust through the federation, not a registry. The Trust Mark claim is `pdtf_authority` ([04 §5.1](/specs/04-openid-federation/)), and the §8.3 example is a response to the title register instrument ([19 §2](/specs/19-instruments/)).

**Changes in v0.11:** §3.2 separates signing a user's statements, which needs their action each time, from authenticating to read for them, which a standing permission can cover ([11 §4.8](/specs/11-api-design/), D42).

**Changes in v0.10:** Adapter Trust Marks name instruments in place of paths ([04 §6](/specs/04-openid-federation/)).

**Changes in v0.9:** Keys follow the ecosystem roles of [00 §6.6](/specs/00-architecture-overview/). The single platform key becomes one key per role entity (orchestrator, account provider, repository), and the Trust Anchor key is listed as a category of its own (§3.3). §3.3, §4.5, §12.3 to §12.5 said the platform key signs Entity Statements and Trust Marks, against §5.1 and §7.3, which give that to the Trust Anchor key; the Trust Anchor key now signs them throughout. A user's key is held and used by their account provider (§3.2, §10).

**Changes in v0.8:** Consultation questions are cited by identifier (for example Q-CREDENTIAL-FORMAT) rather than by number.

**Changes in v0.7:** Vendor-neutral. The reference deployment's provider-specific detail (product names, CLI commands, project layout, costs) moves to `impl/`, and §4 states the requirements on a key management service, including non-exportable keys and an audit record of every signing call. §3.4 defers to 14 §4 on who signs a status list, including a provider signing for the DIDs it hosts.

**Changes in v0.6:** User keys sign the user's own statements under a `did:web` the account provider hosts, as well as presentations (§3.2, §5, §6.2), and rotate in place (§7.2); `did:key` remains for a user holding their own key. Q3 is answered by the working assumption in 02 §3.2.1.

**Changes in v0.5:** The §8.3 example carries evidence and `termsOfUse`, now required (02 §6.1, §7.1).

**Changes in v0.4:** §1.1 separates the vendor-neutral key-management requirements from the reference deployment that §4 onwards describes. The Trust Anchor key is separate from the platform key (§5, §7.3, §7.4). User keys sign presentations, not form credentials. Data Integrity is described as an optional addition to `vc+jwt`.

**Changes in v0.3:** The TitleCredential example in §8.3 used `issuanceDate`, from version 1.1 of the W3C data model; it now uses `validFrom` and carries `id` and `credentialSchema`. No normative change.

---

## 1. Purpose

This specification defines how cryptographic keys are generated, stored, rotated, and managed across the PDTF 2.0 ecosystem. Every Verifiable Credential in PDTF 2.0 is cryptographically signed — the entire trust model depends on the integrity of the signing infrastructure. This document is the authoritative reference for:

- **Key algorithm selection** and rationale
- **Key categories** — what keys exist and what they sign
- **Key storage** — key management service requirements: protection levels, separation by trust boundary, access control and audit
- **Key lifecycle** — generation, rotation, compromise response, and eventual decommissioning
- **Signing and verification operations** — how VCs are signed and how signatures are verified
- **Future wallet binding** — migration path from custodial to self-sovereign key management

### 1.1 Scope

**Vendor neutrality.** The requirements in this sub-spec are that signing keys are generated and held in an HSM-backed key management service, are never exported, are used only through access control scoped to each signing identity, and that every signing operation is audit-logged. Any service that meets them conforms. This document names no provider. Where it shows boundaries, key groups, names or service identities (§4 onwards), they illustrate the requirements; the layout, tooling and configuration of any particular deployment are left to implementers.

This spec covers key management for **credential signing and verification only**. It does not cover:

- TLS certificates for transport security
- Sign-in tokens or session management
- API keys for adapter or MCP server authentication
- Encryption keys (X25519 key agreement for VC envelope encryption) — deferred to Sub-spec 12. In Phase 1 one operator holds every role ([00 §6.5](/specs/00-architecture-overview/)) and VC encryption is not required. When multi-platform sync is introduced, X25519 key lifecycle management will be specified alongside the encryption model.

### 1.2 Relationship to Other Sub-specs

| Sub-spec | Relationship |
|----------|-------------|
| [01 — Entity Graph](/specs/01-entity-graph/) | Entities that hold DIDs backed by keys defined here |
| 03 — DID Methods | DID documents reference `verificationMethod` entries whose keys are managed here |
| 02 — VC Data Model | Credentials signed using the operations defined here |
| 04 — OpenID Federation | Trust Marks reference issuer DIDs whose keys are managed here |
| 14 — Credential Revocation | Status lists signed with keys managed here |

### 1.3 Key Decisions

| ID | Decision | Date | Status |
|----|----------|------|--------|
| D14 | Digital ID wallet binding at onboarding (future, custodial for now) | 2026-03-23 | ✅ Confirmed |
| D16 | Ed25519 key algorithm | 2026-03-23 | ✅ Confirmed |
| D25 | Adapters safe to open-source — key material in a KMS, not in code | 2026-03-23 | ✅ Confirmed |

---

## 2. Key Algorithm

### 2.1 Selection: Ed25519 (EdDSA)

All cryptographic keys in PDTF 2.0 use **Ed25519** — the Edwards-curve Digital Signature Algorithm over Curve25519.

### 2.2 Rationale

| Property | Ed25519 | ECDSA (P-256) | RSA-2048 |
|----------|---------|---------------|----------|
| **Signature size** | 64 bytes | 64 bytes | 256 bytes |
| **Public key size** | 32 bytes | 33 bytes (compressed) | 256 bytes |
| **Sign speed** | ~60,000/sec | ~20,000/sec | ~1,000/sec |
| **Verify speed** | ~20,000/sec | ~7,000/sec | ~40,000/sec |
| **Deterministic** | ✅ Yes | ❌ No (nonce-dependent) | ❌ No (PKCS#1 v1.5 is, PSS isn't) |
| **VC ecosystem support** | ✅ Primary | ✅ Good | ⚠️ Legacy |
| **did:key support** | ✅ Native (z6Mk prefix) | ✅ Supported (zDn prefix) | ⚠️ Awkward |
| **Managed KMS support** | ✅ Offered by major managed services | ✅ Universal | ✅ Universal |

**Why Ed25519 wins for PDTF 2.0:**

1. **Deterministic signing.** Given the same message and key, Ed25519 always produces the same signature. No nonce generation means no nonce reuse vulnerabilities — a class of attack that has broken ECDSA implementations in the wild (Sony PS3 breach, 2010).

2. **Small and fast.** A 32-byte public key and 64-byte signature are ideal for credentials that may be stored, transmitted, and verified at scale. Property transactions generate dozens of VCs; compact signatures reduce storage and bandwidth.

3. **VC ecosystem alignment.** The W3C Verifiable Credentials ecosystem has converged on Ed25519 as the primary algorithm. The `eddsa-jcs-2022` cryptosuite (used by PDTF 2.0) is defined specifically for EdDSA signatures with JSON Canonicalization Scheme.

4. **did:key native support.** The `did:key` method encodes the public key directly in the identifier. Ed25519 has the cleanest encoding: `z6Mk` prefix, compact base58btc representation, self-resolving without network access.

5. **No side-channel footprint.** Ed25519's constant-time operations make it resistant to timing attacks — important when signing happens in shared cloud infrastructure.

### 2.3 Cryptosuite: eddsa-jcs-2022

:::note[Data Integrity: an optional addition]
The securing mechanism is stated once, in [02 §2.4](/specs/02-vc-data-model/): an enveloping JOSE signature (`vc+jwt`), provisional pending consultation [Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format). Issuers MUST issue `vc+jwt`. This cryptosuite belongs to Data Integrity, which MAY be added alongside it ([02 §9.1](/specs/02-vc-data-model/)) and is the form the current reference libraries implement. Under `vc+jwt` the same Ed25519 keys sign the JWS with `alg: EdDSA`, and everything in this sub-spec about key custody, rotation and KMS applies unchanged.
:::

In the Data Integrity representation, PDTF 2.0 uses the **`eddsa-jcs-2022`** cryptosuite as defined in the [W3C Data Integrity EdDSA Cryptosuites specification](https://www.w3.org/TR/vc-di-eddsa/).

Key properties:

- **Canonicalization:** JSON Canonicalization Scheme (JCS, RFC 8785)
- **Hash function:** SHA-256
- **Signature algorithm:** Ed25519 (EdDSA over Curve25519)
- **Proof type:** `DataIntegrityProof`
- **Multibase encoding:** base58btc for signature values

This cryptosuite was chosen over `eddsa-rdfc-2022` (which uses RDF Dataset Canonicalization) because PDTF credentials are JSON-LD but do not require RDF round-tripping. JCS is simpler, faster, and has fewer implementation pitfalls than RDFC.

### 2.4 Algorithm Constants

```
Algorithm:           Ed25519
Curve:               Curve25519 (Twisted Edwards)
Key size:            256 bits (32 bytes)
Signature size:      512 bits (64 bytes)
Hash (for proof):    SHA-256
Multicodec prefix:   0xed01 (Ed25519 public key)
Multibase encoding:  base58btc (prefix 'z')
did:key prefix:      z6Mk...
Cryptosuite:         eddsa-jcs-2022
Proof type:          DataIntegrityProof
```

---

## 3. Key Categories

PDTF 2.0 uses four categories of cryptographic key, each serving a distinct trust function.

### 3.1 Adapter Keys

| Property | Value |
|----------|-------|
| **Purpose** | Sign VCs issued by trusted proxy adapters |
| **DID method** | `did:web` (per-adapter domain) |
| **Cardinality** | One key per adapter |
| **Storage** | KMS (HSM-backed) |
| **Rotation** | Key version rotation in KMS; DID document updated |
| **Example** | `did:web:adapters.propdata.org.uk:hmlr` signs Title credentials |

Adapter keys are the workhorses of the system. Each trusted proxy adapter — HMLR, EPC, EA Flood, Local Authority searches — has its own signing key. When an adapter fetches data from a primary source and wraps it in a VC, it signs with its adapter key.

**Why one key per adapter:**
- **Blast radius containment.** If a key is compromised, only one adapter's credentials are affected.
- **Independent rotation.** Each adapter can rotate keys on its own schedule.
- **Federation granularity.** Trust Mark `pdtf_authority.authorised_instruments` names the instruments each issuer DID may issue. One DID per adapter means fine-grained trust delegation.

### 3.2 User Keys

| Property | Value |
|----------|-------|
| **Purpose** | The user's signing key: signs credentials recording the user's own statements, under the user's DID ([02 §3.2.1](/specs/02-vc-data-model/)); holder-binding (`cnf`) key; signs the user's presentations (`vp+jwt`, [02 §9](/specs/02-vc-data-model/)) |
| **DID method** | `did:web` hosted by the account provider, e.g. `did:web:platform.example.com:people:{opaque-id}`; `did:key` only for a user holding their own key in a wallet (§10) |
| **Cardinality** | One key per user, and a second for authentication only where the user has given a standing permission to read |
| **Storage** | KMS (software-protected, custodial) |
| **Rotation** | In place, by updating the hosted DID document (§7.1); a self-custody `did:key` needs a new DID (§7.2) |
| **Example** | `did:web:platform.example.com:people:4f7a2c91` for a seller, buyer, or conveyancer |

User keys establish individual identity in the PDTF ecosystem. Each person (seller, buyer, conveyancer, estate agent) gets a key pair at onboarding, and their account provider publishes a DID document for them under its own domain, listing the key and naming the provider as `controller` ([03 §4.1](/specs/03-did-methods/)). That DID is their identity across all credentials, and it survives a change of key. Organisations onboarded by a provider are handled the same way, under an `orgs` path ([03 §4.2.1](/specs/03-did-methods/)).

**Who issues a user's assertions.** Under the working assumption stated in [02 §3.2.1](/specs/02-vc-data-model/) (provisional, consultation Q-CONSUMER-WALLET), the user is the issuer, under their hosted DID, and their account provider signs with the user's KMS key when the user makes a statement. The same key is the holder key, and proves possession at presentation. The account provider MUST sign under a user's key only in response to that user's action in an authenticated session, and SHOULD log each signing operation against the session that caused it.

**Reading for a user who is away.** The one exception is a signature that only authenticates a request to read, made under the standing permission of [11 §4.8](/specs/11-api-design/). A provider that offers it SHOULD hold a second key for the user, listed in their DID document under `authentication` and not under `assertionMethod`. A signature made with it then cannot be taken for a statement by the user.

**Current model: custodial.**
The account provider generates and holds user keys in its KMS. Users don't directly interact with their key material. This is a pragmatic choice — most property professionals don't have digital wallets, and the onboarding friction of self-sovereign keys would be a barrier to adoption.

**Future model: wallet-bound.**
When digital identity wallets mature (see §10), users will hold their own keys. The custodial model is designed to be replaceable without breaking the credential format.

### 3.3 Trust Anchor and Role Entity Keys

**Trust Anchor key.**

| Property | Value |
|----------|-------|
| **Purpose** | The federation root ([04 §3](/specs/04-openid-federation/)) |
| **Identifier** | The Trust Anchor's entity identifier, `https://propdata.org.uk`, with its keys in the Entity Configuration's JWKS |
| **Cardinality** | One key |
| **Storage** | KMS (HSM-backed) |
| **Rotation** | Key version rotation; Entity Statements and Trust Marks re-signed (§7.3) |
| **Signs** | Entity Statements, subordinate statements and Trust Marks, and nothing else |

The Trust Anchor key is the **root of trust** for the federation. Compromise of it would undermine every Entity Statement and Trust Mark it has signed. It has the highest security requirements, and it is kept separate from every key used in any other role ([00 §7.4](/specs/00-architecture-overview/)), so that the Trust Anchor and the other roles can be operated by different parties.

**Role entity keys.** Each role an organisation holds is held by a federation entity of its own ([00 §6.6](/specs/00-architecture-overview/)), and each entity has its own key.

| Property | Value |
|----------|-------|
| **Purpose** | The identity of one role entity: an orchestrator, an account provider or a repository |
| **DID method** | `did:web`, under the entity's domain, e.g. `did:web:orchestrator.example.com` |
| **Cardinality** | One key per role entity |
| **Storage** | KMS (HSM-backed) |
| **Rotation** | Key version rotation; DID document updated |
| **Signs** | What that role issues: for an orchestrator, Transaction DID documents and Transaction and TransactionRole credentials; for an account provider, IdentityBinding and SellerCapacity credentials and DID rotation attestations; for any entity, its own Entity Configuration and status lists |

Compromise of a role entity key forges what that role issues, and nothing that another role issues. It is handled like an adapter key compromise (§12.4).

### 3.4 Status List Signing

| Property | Value |
|----------|-------|
| **Purpose** | Sign status lists for revocation: Bitstring Status List credentials, secured as `vc+jwt` ([14 §4](/specs/14-credential-revocation/)) |
| **DID method** | The credential issuer's DID, or, for a DID an account provider hosts, the provider's own DID ([14 §4](/specs/14-credential-revocation/)) |
| **Key** | The signing DID's current key: the issuer's adapter or role entity key, or the provider's key for hosted DIDs |
| **Storage** | KMS (same key, no separate provisioning) |
| **Rotation** | Follows the signing key's rotation |

Status list credentials are themselves VCs, and must be signed. Who signs them is stated once, in [14 §4](/specs/14-credential-revocation/): the issuing DID with a key currently in its DID document, or, for a DID an account provider hosts, the provider under its own DID as that DID's `controller`. No separate status-list signing key is provisioned. The party that can issue a credential, or controls the DID that issues it, is the party that can revoke it.

**Exception:** If a separate revocation authority is introduced in the future (e.g., a regulatory body that can revoke credentials it didn't issue), it would need its own signing key and Subordinate Entity Statement in the federation. This would be a new issuer with its own key, not a separate "status list key."

### 3.5 Category Summary

```
┌─────────────────────────────────────────────────────────────────────┐
│                      PDTF 2.0 Key Categories                       │
├──────────────────┬──────────────┬───────────┬──────────────────────┤
│ Category         │ DID Method   │ Storage   │ Signs                │
├──────────────────┼──────────────┼───────────┼──────────────────────┤
│ Adapter Keys     │ did:web      │ KMS (HSM) │ Source-derived VCs   │
│ User Keys        │ did:web      │ KMS (SW)  │ User's own VCs, VPs  │
│ Role Entity Keys │ did:web      │ KMS (HSM) │ Own VCs, DID docs    │
│ Trust Anchor Key │ (federation) │ KMS (HSM) │ Statements, marks    │
│ Status List      │ (same key as │ (same as  │ Bitstring Status     │
│ (not separate)   │  issuer)     │  issuer)  │ List VCs             │
└──────────────────┴──────────────┴───────────┴──────────────────────┘
```

---

## 4. Key Management Service Requirements

All key material in PDTF 2.0 is held in an **HSM-backed key management service (KMS)**. No private keys exist in application code, environment variables, configuration files, or any other location. This is a foundational security decision (D25). Any service that meets the requirements in this section conforms (§1.1); the choice of service, and its configuration, are left to implementers.

### 4.1 Why a Managed HSM-Backed KMS

1. **No key export.** Private keys MUST be generated inside the KMS and MUST NOT be exportable from it. Signing operations happen inside the KMS boundary. Application code sends a message and receives a signature — it never touches key material.

2. **HSM protection.** Critical keys (adapter, role entity, Trust Anchor) use HSM-backed protection — keys held in hardware security modules validated to FIPS 140-2 Level 3 or higher (§4.6).

3. **Per-key access control.** The service's identity and access management controls which service identities can sign with which keys. This is auditable, enforceable, and does not require custom access control code (§4.5).

4. **Audit logging.** The KMS records every signing operation in an audit log. If a key is misused, there is a complete trail (§12.2).

5. **Key versioning.** The KMS manages key versions natively. Old versions are retained for verification of previously-signed credentials.

### 4.2 Separation by Trust Boundary

Adapter, role entity, Trust Anchor and user keys are held in separate administrative boundaries of the KMS — projects, accounts or tenancies, in whatever form the service offers them:

```
KMS
│
├── Boundary: adapters
│   │
│   ├── Key group: hmlr-adapter
│   │   └── Key: hmlr-proxy-signing-key (Ed25519, HSM)
│   │
│   ├── Key group: epc-adapter
│   │   └── Key: epc-proxy-signing-key (Ed25519, HSM)
│   │
│   ├── Key group: ea-flood-adapter
│   │   └── Key: ea-flood-proxy-signing-key (Ed25519, HSM)
│   │
│   ├── Key group: local-auth-adapter
│   │   └── Key: local-auth-proxy-signing-key (Ed25519, HSM)
│   │
│   └── Key group: os-adapter
│       └── Key: os-proxy-signing-key (Ed25519, HSM)
│
├── Boundary: trust-anchor
│   │
│   └── Key group: trust-anchor
│       └── Key: pdtf-trust-anchor-signing-key (Ed25519, HSM)
│
├── Boundary: role-entities
│   │
│   ├── Key group: orchestrator
│   │   └── Key: orchestrator-signing-key (Ed25519, HSM)
│   │
│   ├── Key group: account-provider
│   │   └── Key: account-provider-signing-key (Ed25519, HSM)
│   │
│   └── Key group: repository
│       └── Key: repository-signing-key (Ed25519, HSM)
│       # Status list VCs for a role entity's credentials are signed
│       # with that entity's key (no separate status list key)
│
└── Boundary: users
    │
    └── Key group: user-keys
        ├── Key: user-{user-id-1}-key (Ed25519, SOFTWARE)
        ├── Key: user-{user-id-2}-key (Ed25519, SOFTWARE)
        └── ... (one per user)
```

**Why separate boundaries:**

- **Blast radius.** A compromised service identity in the adapters boundary cannot sign with a role entity key, the Trust Anchor key or user keys.
- **Access-control boundaries.** The administrative boundary is the strongest access-control boundary most services offer. Service identities are scoped to one boundary.
- **Cost separation.** User key operations (high volume, software-protected) have different cost profiles from adapter keys (lower volume, HSM-protected).
- **Compliance.** Separation simplifies audit: "show me all signing operations for user keys" is a query over one boundary.

### 4.3 Key Grouping

Each adapter gets its own key group, in whatever form the service offers one. This provides:

- **Namespace isolation.** Key names are unique within a group, but groups are independent.
- **Rotation independence.** Rotating one adapter's key doesn't affect others.
- **Access-control granularity.** Permissions can be granted at the group level — the service identity for the HMLR adapter has access only to the `hmlr-adapter` group.

User keys share a single key group (`user-keys`) because:

- There may be thousands of user keys. One group per user would be impractical.
- Access for user signing is controlled at the application layer (the credential service checks whether the requesting user owns the key before signing).
- All user keys have the same protection level and rotation policy.

### 4.4 Key Naming Conventions

```
Pattern:  {function}-{qualifier}-signing-key
Examples:
  hmlr-proxy-signing-key
  epc-proxy-signing-key
  ea-flood-proxy-signing-key
  orchestrator-signing-key
  pdtf-trust-anchor-signing-key
  user-{user-id}-key
```

Key versions are numbered by the KMS (e.g., `1`, `2`, `3`). The primary version is always the latest enabled version.

### 4.5 Access Control

| Service identity | Boundary | Permission | Keys |
|------------------|----------|------------|------|
| `hmlr-adapter` | adapters | Sign | `hmlr-proxy-signing-key` only |
| `epc-adapter` | adapters | Sign | `epc-proxy-signing-key` only |
| `credential-service` | users | Sign | All keys in `user-keys` group |
| `credential-service` | users | Read public key | All keys in `user-keys` group |
| `orchestrator-service` | role-entities | Sign | `orchestrator-signing-key` (Transaction DID documents, Transaction and TransactionRole credentials, their status lists) |
| `account-provider-service` | role-entities | Sign | `account-provider-signing-key` |
| `federation-service` | trust-anchor | Sign | `pdtf-trust-anchor-signing-key` (Entity Statements and Trust Marks only) |
| `did-resolver` | adapters | Read public key | All adapter keys (read-only) |

**Principle of least privilege:** Each service identity can only sign with the keys it needs. The DID resolver can read public keys but cannot sign. Adapter service identities are isolated to their own key group. No application identity holds key administration or destruction permissions.

### 4.6 HSM vs Software Protection Levels

| Protection Level | Use Case | PDTF Usage |
|-----------------|----------|------------|
| **SOFTWARE** | Development, high-volume low-value | User keys |
| **HSM** | Production, high-value | Adapter keys, role entity keys, Trust Anchor key |

**Adapter, role entity and Trust Anchor keys use HSM protection.** These are high-value targets — a compromised adapter key could forge credentials for an entire data source. The cost premium per key is small against the security gain.

**User keys use SOFTWARE protection.** With potentially thousands of users, HSM protection for every user key is a material cost. Software-protected keys are still held in the KMS (not exportable, access-controlled, audit-logged) — they just don't use dedicated HSM hardware. This is an acceptable trade-off because:

- User keys sign one person's own statements, which verifiers treat at the `assertion` level, and presentations; they never sign source data (02 §3.2.1)
- Individual key compromise affects one user, not an entire data source
- The migration to wallet-based keys (§10) will eventually move user keys out of the KMS entirely

### 4.7 Regional Considerations

Keys are held in a **UK region**.

**UK data sovereignty:** While key material isn't "data" in the GDPR sense, keeping signing infrastructure in the UK aligns with:

- Customer expectations for a UK property platform
- Potential future regulation on digital identity infrastructure
- Latency — signing operations are faster when the KMS is co-located with the application

**Disaster recovery:** A standby key can be held in a second region. See §11 for details.

---

## 5. Key Hierarchy

### 5.1 Full Hierarchy Diagram

```
KMS
│
├── Adapter Keys (did:web, per-adapter)
│   │
│   ├── hmlr-proxy-key
│   │   ├── DID: did:web:adapters.propdata.org.uk:hmlr
│   │   ├── Signs: Title VCs, register extract VCs
│   │   └── Trust Mark instrument: title register
│   │
│   ├── epc-proxy-key
│   │   ├── DID: did:web:adapters.propdata.org.uk:epc
│   │   ├── Signs: Property.energyPerformance VCs
│   │   └── Trust Mark instrument: energy performance certificate
│   │
│   ├── ea-flood-proxy-key
│   │   ├── DID: did:web:adapters.propdata.org.uk:ea-flood
│   │   ├── Signs: Property.environmental.flooding VCs
│   │   └── Trust Mark instrument: environmental report
│   │
│   ├── local-auth-proxy-key
│   │   ├── DID: did:web:adapters.propdata.org.uk:llc
│   │   ├── Signs: Local authority search VCs
│   │   └── Trust Mark instrument: local land charges
│   │
│   └── os-proxy-key
│       ├── DID: did:web:adapters.propdata.org.uk:os
│       ├── Signs: Property.address VCs (OS Places)
│       └── Trust Mark instrument: to be written
│
├── User Keys (hosted did:web, per-user)
│   │
│   ├── user-{user-id-1}-key
│   │   ├── DID: did:web:platform.example.com:people:4f7a2c91
│   │   └── Signs: the user's own credentials, such as form data, and presentations (02 §3.2.1)
│   │
│   ├── user-{user-id-2}-key
│   │   ├── DID: did:web:platform.example.com:people:9b3e6d20
│   │   └── Signs: the user's own credentials, such as form data, and presentations (02 §3.2.1)
│   │
│   └── ... (one per onboarded user)
│
├── Trust Anchor Key
│   │
│   └── trust-anchor-key
│       ├── Entity: https://propdata.org.uk (federation Trust Anchor)
│       ├── Signs: Trust Anchor Entity Statements, subordinate statements, Trust Marks
│       └── Role: federation root — kept separate from every role entity's key
│
└── Role Entity Keys (one per role entity, 00 §6.6)
    │
    ├── orchestrator-signing-key
    │   ├── DID: did:web:orchestrator.example.com
    │   └── Signs: Transaction DID documents, Transaction and TransactionRole credentials
    │
    └── account-provider-signing-key
        ├── DID: did:web:platform.example.com
        └── Signs: IdentityBinding and SellerCapacity credentials, DID rotation attestations
```

### 5.2 Trust Chain

The key hierarchy establishes a trust chain:

```
Trust Anchor Key (https://propdata.org.uk)
    │
    ├── Signs Trust Marks ──→ Adapter DIDs receive pdtf-verified-issuer Trust Marks
    │                  for named instruments
    │
    ├── Adapter Keys (did:web:adapters.propdata.org.uk:{adapter})
    │   └── Sign source-derived VCs ──→ Verifiable by resolving
    │       adapter DID + verifying its Trust Mark via federation resolution
    │
    └── User Keys (did:web:{provider}:people:{id})
        └── Sign the user's own VCs and VPs ─────→ Verifiable by resolving
            the user's DID; the document's controller and the provider's
            hosted_dids prefix tie it to the provider's account-provider
            Trust Mark (02 §3.2.1, 04 §5.4)
```

**Note:** This is not a certificate chain in the X.509 sense. There's no chain-of-signatures from the Trust Anchor key down to adapter keys. Instead, trust is established by the OpenID Federation: the Trust Anchor signs Subordinate Entity Statements and Trust Marks that declare which adapter DIDs are trusted for which credential types. Verification resolves the federation trust chain.

---

## 6. Key Generation

### 6.1 Adapter Key Generation

Adapter keys are generated when a new trusted proxy adapter is provisioned.

**Process:**

```
1. Create a key group for the adapter in the adapters boundary,
   in the UK region

2. Create an Ed25519 signing key in that group
   → Purpose: asymmetric signing
   → Protection level: HSM
   → Non-exportable

3. Retrieve the public key (the private key never leaves the KMS)

4. Generate DID document from public key
   → Extract raw 32-byte Ed25519 public key
   → Construct did:web:adapters.propdata.org.uk:{adapter} DID document
   → Publish DID document at https://adapters.propdata.org.uk/{adapter}/did.json

5. Issue a `pdtf-verified-issuer` Trust Mark and Subordinate Entity Statement for the adapter DID
   → Populate `pdtf_authority.authorised_instruments` with the adapter's instruments, each with its trust level and source
   → Sign with the Trust Anchor key
```

### 6.2 User Key Generation

User keys are generated during onboarding — when a person first joins a PDTF transaction.

**Process:**

```
1. User completes onboarding (identity verification, account creation)

2. Credential service creates a key in the KMS
   → Group: user-keys, in the users boundary
   → Name: user-{user-id}-key
   → Algorithm: Ed25519, asymmetric signing
   → Protection level: SOFTWARE
   → Non-exportable

3. Retrieve the public key

4. Allocate an opaque identifier and publish the DID document
   https://platform.example.com/people/{opaque-id}/did.json
   (controller: did:web:platform.example.com; the key as #key-1)

5. Store DID ↔ KMS key mapping
   users/{user-id}/did → "did:web:platform.example.com:people:{opaque-id}"
   users/{user-id}/kmsKeyRef → reference to the key version in the KMS
```

### 6.3 Ed25519 → did:key Derivation

The `did:key` method encodes the public key directly in the identifier. Here's the derivation:

```
Input:  Raw Ed25519 public key (32 bytes)
        Example: 0x8a7f...2b4c (32 bytes)

Step 1: Prepend multicodec prefix for Ed25519 public key
        Prefix: 0xed01 (varint-encoded)
        Result: 0xed01 || public_key (34 bytes)

Step 2: Encode as multibase (base58btc)
        Encoding: base58btc with 'z' prefix
        Result: "z6MkhR7dwAfmApGgfkMbZGaQmR5MoDxjTQR3TVRii5YDE4We"

Step 3: Construct did:key
        Result: "did:key:z6MkhR7dwAfmApGgfkMbZGaQmR5MoDxjTQR3TVRii5YDE4We"
```

**Pseudocode:**

```typescript
import { base58btc } from 'multiformats/bases/base58';

function publicKeyToDidKey(publicKey: Uint8Array): string {
  // Ed25519 multicodec prefix: 0xed 0x01
  const ED25519_CODEC = new Uint8Array([0xed, 0x01]);

  // Prepend codec prefix to public key
  const multicodecKey = new Uint8Array(2 + publicKey.length);
  multicodecKey.set(ED25519_CODEC);
  multicodecKey.set(publicKey, 2);

  // Encode as multibase base58btc (prefix 'z')
  const multibaseEncoded = base58btc.encode(multicodecKey);
  // base58btc.encode already includes the 'z' prefix

  return `did:key:${multibaseEncoded}`;
}

// Example:
// publicKey = <32 bytes from KMS>
// did:key:z6MkhR7dwAfmApGgfkMbZGaQmR5MoDxjTQR3TVRii5YDE4We
```

**Why the `z6Mk` prefix pattern:**

- `z` = multibase prefix for base58btc encoding
- `6Mk` = the base58btc encoding of the `0xed01` multicodec prefix

Every Ed25519 `did:key` starts with `z6Mk`. This is a useful sanity check: if a `did:key` doesn't start with `z6Mk`, it's either not Ed25519 or it's malformed.

### 6.4 Role Entity and Trust Anchor Key Generation

A role entity's key is generated when the entity is set up. The process mirrors adapter key generation but uses the role-entities boundary (§4.2) and publishes the DID document at the entity's domain, for example `https://orchestrator.example.com/.well-known/did.json`. The Trust Anchor key is generated once, in its own boundary, and published in the Trust Anchor's Entity Configuration.

### 6.5 Key Generation Audit Trail

Every key generation event is logged:

```json
{
  "event": "key_generated",
  "timestamp": "2026-03-24T10:00:00Z",
  "category": "adapter|user|role-entity|trust-anchor",
  "kmsKeyRef": "adapters/hmlr-adapter/hmlr-proxy-signing-key/1",
  "did": "did:web:adapters.propdata.org.uk:hmlr",
  "protectionLevel": "HSM",
  "algorithm": "Ed25519",
  "generatedBy": "adapter-provisioning"
}
```

---

## 7. Key Rotation

Key rotation strategies differ significantly between key categories because of the relationship between keys and DIDs.

### 7.1 Adapter Key Rotation (did:web)

Adapter keys use `did:web`, which means the DID document is hosted at a URL and can be updated. This makes rotation straightforward.

**Process:**

```
1. Create a new version of hmlr-proxy-signing-key in the KMS

2. Set the new version as primary

3. Update DID document
   - Add new key as primary verificationMethod
   - Move old key to verificationMethod array (retained for verification)
   - Update assertionMethod to reference new key
```

**DID document after rotation:**

```json
{
  "@context": ["https://www.w3.org/ns/did/v1"],
  "id": "did:web:adapters.propdata.org.uk:hmlr",
  "verificationMethod": [
    {
      "id": "did:web:adapters.propdata.org.uk:hmlr#key-2",
      "type": "Ed25519VerificationKey2020",
      "controller": "did:web:adapters.propdata.org.uk:hmlr",
      "publicKeyMultibase": "z6Mkn...new..."
    },
    {
      "id": "did:web:adapters.propdata.org.uk:hmlr#key-1",
      "type": "Ed25519VerificationKey2020",
      "controller": "did:web:adapters.propdata.org.uk:hmlr",
      "publicKeyMultibase": "z6Mkh...old..."
    }
  ],
  "assertionMethod": [
    "did:web:adapters.propdata.org.uk:hmlr#key-2"
  ]
}
```

**Key properties of adapter rotation:**

- **Old VCs remain verifiable.** The old public key stays in the DID document's `verificationMethod` array. Any VC signed with `#key-1` can still be verified.
- **New VCs use the new key.** The `assertionMethod` points to `#key-2`, so new credentials reference the new key.
- **No re-issuance needed.** Existing credentials don't need to be re-signed.
- **Rotation frequency.** Recommended: annually, or immediately on suspected compromise.

### 7.2 User Key Rotation (did:key)

A user whose DID is hosted by their account provider rotates in place, like any other `did:web` (§7.1): the provider adds the new key to the person's DID document and later removes the old one, and no credential needs re-issuing. This section applies only to a user holding their own `did:key`.

Self-custody `did:key` rotation is fundamentally different because `did:key` identifiers are **derived from the public key itself**. A new key means a new DID.

**The problem:**

```
Old key pair → did:key:z6MkhR7...abc
New key pair → did:key:z6MkpT9...def

These are different DIDs. Every credential that references
did:key:z6MkhR7...abc now references a DID that the user
no longer controls (if the old key is disabled).
```

**Implications:**

1. **All credentials must be re-issued.** SellerCapacity, Offer, Gift, Representation, TransactionRole — every VC where the user is the `credentialSubject` or `issuer` must be re-created with the new DID.

2. **Linked credentials must be updated.** If a user's DID appears on the Transaction roster or in an Offer, Gift, SellerCapacity, Representation, or TransactionRole credential, those references point at the old DID. They need re-issuance.

3. **Old credentials remain verifiable** (the old key still exists in KMS), but they reference an identity the user may no longer claim.

**Mitigation strategy:**

```
1. Retain old key in KMS (disabled for signing, enabled for verification)
2. Generate new key → new did:key
3. Create a "DID rotation" attestation:
   {
     "type": "DidRotationAttestation",
     "previousDid": "did:key:z6MkhR7...abc",
     "newDid": "did:key:z6MkpT9...def",
     "rotationDate": "2026-06-01T00:00:00Z",
     "reason": "scheduled_rotation"
   }
   Signed by the account provider's key (did:web:platform.example.com)
4. Re-issue all active credentials with the new DID
5. Old credentials enter a grace period, then are revoked
```

**When to rotate user keys:**

- **Suspected compromise.** Immediate rotation + credential re-issuance.
- **Wallet migration (§10).** User transitions from custodial to self-sovereign — their wallet provides a new key, resulting in a new DID.
- **Routine rotation.** Not recommended for `did:key` users due to the re-issuance cost. Hosted `did:web` users rotate in place.

### 7.3 Role Entity and Trust Anchor Key Rotation

Role entity keys and the Trust Anchor key are separate keys ([00 §7.4](/specs/00-architecture-overview/)), so that the Trust Anchor and each other role can be operated by different parties.

Role entity key rotation follows the same pattern as adapter key rotation (§7.1): new key version in KMS, updated DID document at the entity's domain, old key retained in `verificationMethod`.

**Trust Anchor key rotation.** Federation Entity Statements and Trust Marks are signed by the Trust Anchor key. After rotation, they must be re-signed with the new key version and republished. Verifiers should accept federation JWTs signed by any key version listed in the Trust Anchor's JWKS.

### 7.4 Rotation Schedule

| Key Category | Routine Rotation | Compromise Rotation | Re-issuance Required |
|-------------|-----------------|--------------------|--------------------|
| Adapter Keys | Annually | Immediate | No |
| User Keys | Not recommended | Immediate | Yes (all credentials) |
| Role Entity Keys | Annually | Immediate | That role's credentials only |
| Trust Anchor Key | Annually | Immediate | Federation Entity Statements + Trust Marks only |
| Status Lists | Follows issuer key | Follows issuer key | Current status list VC (signed by issuer's key) |

---

## 8. Signing Operations

This section defines how a Verifiable Credential is signed using the `eddsa-jcs-2022` cryptosuite and a KMS. That is the optional Data Integrity addition ([02 §9.1](/specs/02-vc-data-model/)), which the current reference libraries implement. Under `vc+jwt`, the provisional securing mechanism ([02 §2.4](/specs/02-vc-data-model/), [§9](/specs/02-vc-data-model/)), the KMS call is the same: an Ed25519 signature over the JWS signing input, in place of the JCS-canonicalised document.

### 8.1 Signing Flow

```
┌─────────────────────┐
│  Unsigned VC (JSON)  │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Canonicalise (JCS)  │  RFC 8785 — deterministic JSON serialization
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   Hash (SHA-256)     │  proof hash || VC hash → 64 bytes
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   Sign in the KMS    │  sign(keyRef, hashData)
│   (Ed25519)          │  → 64-byte signature
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Encode multibase    │  base58btc ('z' prefix)
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Attach proof to VC  │  DataIntegrityProof
└─────────────────────┘
```

### 8.2 Signing Pseudocode

```typescript
import { canonicalize } from 'json-canonicalize';  // RFC 8785
import { sha256 } from '@noble/hashes/sha256';
import { base58btc } from 'multiformats/bases/base58';

// Any KMS that meets §4: Ed25519 signature computed inside the KMS boundary
interface KmsSigner {
  sign(keyRef: string, message: Uint8Array): Promise<Uint8Array>;
}

interface UnsignedVC {
  '@context': string[];
  type: string[];
  issuer: string;
  issuanceDate: string;
  credentialSubject: Record<string, unknown>;
  credentialStatus?: Record<string, unknown>;
  [key: string]: unknown;
}

interface SignedVC extends UnsignedVC {
  proof: DataIntegrityProof;
}

interface DataIntegrityProof {
  type: 'DataIntegrityProof';
  cryptosuite: 'eddsa-jcs-2022';
  verificationMethod: string;
  created: string;
  proofPurpose: 'assertionMethod';
  proofValue: string;  // multibase-encoded signature
}

async function signCredential(
  vc: UnsignedVC,
  kms: KmsSigner,
  keyRef: string,
  verificationMethodId: string
): Promise<SignedVC> {
  // Step 1: Construct proof options (without proofValue)
  const proofOptions = {
    type: 'DataIntegrityProof',
    cryptosuite: 'eddsa-jcs-2022',
    verificationMethod: verificationMethodId,
    created: new Date().toISOString(),
    proofPurpose: 'assertionMethod',
  };

  // Step 2: Canonicalise the VC (without proof) using JCS
  const canonicalVC = canonicalize(vc);

  // Step 3: Canonicalise the proof options (without proofValue)
  const canonicalProof = canonicalize(proofOptions);

  // Step 4: Hash both with SHA-256
  const vcHash = sha256(new TextEncoder().encode(canonicalVC));
  const proofHash = sha256(new TextEncoder().encode(canonicalProof));

  // Step 5: Join the hashes (proof hash || vc hash). This is the message
  // to sign; it is not hashed again.
  const hashData = new Uint8Array(64);
  hashData.set(proofHash, 0);
  hashData.set(vcHash, 32);

  // Step 6: Sign it using KMS
  const signatureBytes = await kms.sign(keyRef, hashData);

  // Step 7: Encode signature as multibase (base58btc)
  const proofValue = base58btc.encode(signatureBytes);

  // Step 8: Attach proof to VC
  return {
    ...vc,
    proof: {
      ...proofOptions,
      proofValue,
    },
  };
}
```

### 8.3 Example Signed Credential

```json
{
  "@context": [
    "https://www.w3.org/ns/credentials/v2",
    "https://trust.propdata.org.uk/ns/pdtf/v2",
    "https://trust.propdata.org.uk/ns/instruments/titleRegister/v1"
  ],
  "type": ["VerifiableCredential", "TitleCredential"],
  "id": "urn:pdtf:vc:223df20b-16fb-5bc3-bb16-f15d6307f694",
  "issuer": "did:web:adapters.propdata.org.uk:hmlr",
  "validFrom": "2026-03-24T10:00:00Z",
  "credentialSubject": {
    "id": "urn:pdtf:titleNumber:ABC123456",
    "title": {
      "classOfTitle": "Absolute Freehold"
    },
    "proprietorship": {
      "registeredProprietors": [
        { "id": "p1", "forenames": "Jane", "surname": "Smith" }
      ]
    }
  },
  "evidence": [{
    "type": "ElectronicRecord",
    "source": "landregistry.data.gov.uk",
    "retrievedAt": "2026-03-24T09:58:00Z",
    "method": "API"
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
    "id": "https://status.platform.example.com/credentials/status/1#42",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "42",
    "statusListCredential": "https://status.platform.example.com/credentials/status/1"
  },
  "proof": {
    "type": "DataIntegrityProof",
    "cryptosuite": "eddsa-jcs-2022",
    "verificationMethod": "did:web:adapters.propdata.org.uk:hmlr#key-2",
    "created": "2026-03-24T10:00:00Z",
    "proofPurpose": "assertionMethod",
    "proofValue": "z3FXQehFeufbEp8v6rTjLx..."
  }
}
```

### 8.4 KMS API Call Detail

The signing call passes the message to the KMS, identified by a reference to the key version, and receives the 64-byte Ed25519 signature.

Ed25519 is not a pre-hash scheme. The KMS signs the message bytes, hashing internally with SHA-512 as the algorithm requires. The 64 bytes from Step 5 above are the **hash data** defined by `eddsa-jcs-2022`, and they are the message the KMS signs. A KMS that offers only Ed25519ph, the pre-hashed variant, produces a different signature and cannot be used.

Key references, client libraries and call parameters are deployment-specific and left to implementers.

---

## 9. Verification Operations

Verification is the counterpart to signing — and it's the more important operation. Anyone can verify a PDTF credential without access to KMS, without being a platform customer, and without any special infrastructure. This is the core value proposition of the VC model.

### 9.1 Verification Flow

```
┌─────────────────────┐
│   Signed VC (JSON)   │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Extract proof block │  Separate proof from VC body
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Resolve DID         │  verificationMethod → DID document → public key
│  (did:key or did:web)│
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Canonicalise (JCS)  │  VC without proof + proof options without proofValue
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   Hash (SHA-256)     │  Same 64 bytes as signing
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Decode signature    │  multibase base58btc → raw bytes
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Verify Ed25519      │  verify(publicKey, message, signature)
│  signature           │  → true / false
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Federation lookup    │  Is issuer trusted for this instrument? 
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Check revocation    │  Resolve Bitstring Status List
└─────────────────────┘
```

### 9.2 Verification Pseudocode

```typescript
import { canonicalize } from 'json-canonicalize';
import { sha256 } from '@noble/hashes/sha256';
import { base58btc } from 'multiformats/bases/base58';
import { ed25519 } from '@noble/curves/ed25519';

interface VerificationResult {
  valid: boolean;
  checks: {
    signatureValid: boolean;
    issuerTrusted: boolean;
    notRevoked: boolean;
    proofPurposeValid: boolean;
  };
  error?: string;
}

async function verifyCredential(
  signedVC: SignedVC,
  didResolver: DIDResolver,
  federationResolver: FederationResolver
): Promise<VerificationResult> {

  // Step 1: Extract and separate proof
  const { proof, ...vcWithoutProof } = signedVC;

  // Step 2: Validate proof metadata
  if (proof.type !== 'DataIntegrityProof') {
    return { valid: false, error: 'Unsupported proof type', checks: { ...allFalse } };
  }
  if (proof.cryptosuite !== 'eddsa-jcs-2022') {
    return { valid: false, error: 'Unsupported cryptosuite', checks: { ...allFalse } };
  }

  // Step 3: Resolve verificationMethod → public key
  const didDocument = await didResolver.resolve(
    proof.verificationMethod.split('#')[0]
  );
  const verificationMethod = didDocument.verificationMethod.find(
    vm => vm.id === proof.verificationMethod
  );
  if (!verificationMethod) {
    return { valid: false, error: 'Verification method not found', checks: { ...allFalse } };
  }

  // Step 4: Check proof purpose — verificationMethod must be listed
  // in the DID document's assertionMethod
  if (!didDocument.assertionMethod?.includes(proof.verificationMethod)) {
    // For did:key, assertionMethod is implicit
    if (!proof.verificationMethod.startsWith('did:key:')) {
      return { valid: false, error: 'Key not authorised for assertions', checks: { ...allFalse } };
    }
  }

  // Step 5: Extract public key from multibase encoding
  const publicKeyBytes = base58btc.decode(
    verificationMethod.publicKeyMultibase
  );
  // Strip multicodec prefix (0xed01) to get raw 32-byte key
  const rawPublicKey = publicKeyBytes.slice(2);

  // Step 6: Canonicalise VC (without proof) and proof options
  const canonicalVC = canonicalize(vcWithoutProof);
  const { proofValue, ...proofOptions } = proof;
  const canonicalProof = canonicalize(proofOptions);

  // Step 7: Hash
  const vcHash = sha256(new TextEncoder().encode(canonicalVC));
  const proofHash = sha256(new TextEncoder().encode(canonicalProof));
  const hashData = new Uint8Array(64);
  hashData.set(proofHash, 0);
  hashData.set(vcHash, 32);

  // Step 8: Decode signature from multibase
  const signatureBytes = base58btc.decode(proof.proofValue);

  // Step 9: Verify Ed25519 signature
  const signatureValid = ed25519.verify(
    signatureBytes,
    hashData,
    rawPublicKey
  );

  if (!signatureValid) {
    return {
      valid: false,
      error: 'Signature verification failed',
      checks: { signatureValid: false, issuerTrusted: false, notRevoked: false, proofPurposeValid: true },
    };
  }

  // Step 10: Resolve the federation trust chain (04 §7). Is this issuer
  // authorised for this credential's instrument, and is the key that
  // signed it one the Trust Anchor has pinned (04 §7.2)? A person's own
  // statement is authorised by relationship instead (04 §6.5).
  const trust = await federationResolver.resolve(signedVC, rawPublicKey);
  const issuerTrusted = trust.trusted;

  // Step 11: Check revocation status
  const notRevoked = signedVC.credentialStatus
    ? await checkBitstringStatusList(signedVC.credentialStatus)
    : true;  // No status = not revocable

  return {
    valid: signatureValid && issuerTrusted && notRevoked,
    checks: {
      signatureValid,
      issuerTrusted,
      notRevoked,
      proofPurposeValid: true,
    },
  };
}
```

### 9.3 DID Resolution for Verification

Verification requires resolving the signer's DID to obtain their public key. The resolution method depends on the DID type:

**`did:key` resolution (self-resolving):**
```
did:key:z6MkhR7dwAfmApGgfkMbZGaQmR5MoDxjTQR3TVRii5YDE4We
         └─────────────────────────────────────────────────┘
                    ↓ decode multibase (base58btc)
                    ↓ strip multicodec prefix (0xed01)
                    ↓ 32-byte Ed25519 public key
```

No network request needed. The public key is in the identifier itself. The DID resolver constructs a synthetic DID document:

```json
{
  "id": "did:key:z6MkhR7dwAfmApGgfkMbZGaQmR5MoDxjTQR3TVRii5YDE4We",
  "verificationMethod": [{
    "id": "did:key:z6MkhR7dwAfmApGgfkMbZGaQmR5MoDxjTQR3TVRii5YDE4We#z6MkhR7dwAfmApGgfkMbZGaQmR5MoDxjTQR3TVRii5YDE4We",
    "type": "Ed25519VerificationKey2020",
    "controller": "did:key:z6MkhR7dwAfmApGgfkMbZGaQmR5MoDxjTQR3TVRii5YDE4We",
    "publicKeyMultibase": "z6MkhR7dwAfmApGgfkMbZGaQmR5MoDxjTQR3TVRii5YDE4We"
  }],
  "assertionMethod": [
    "did:key:z6MkhR7dwAfmApGgfkMbZGaQmR5MoDxjTQR3TVRii5YDE4We#z6MkhR7dwAfmApGgfkMbZGaQmR5MoDxjTQR3TVRii5YDE4We"
  ]
}
```

**`did:web` resolution (HTTP-based):**
```
did:web:adapters.propdata.org.uk:hmlr
         ↓ map to URL
https://adapters.propdata.org.uk/hmlr/did.json
         ↓ HTTP GET
         ↓ parse JSON DID document
         ↓ find verificationMethod by ID
         ↓ extract publicKeyMultibase → decode → public key
```

**Caching:** `did:web` resolution results should be cached with a TTL (recommended: 1 hour). This reduces latency for batch verification while ensuring rotated keys are picked up within a reasonable window.

### 9.4 Verification Without Platform Access

A critical design property: **anyone can verify a PDTF credential without being a platform customer or having access to platform infrastructure.**

They need:
1. The signed VC (JSON document)
2. Internet access to resolve `did:web` DIDs (or nothing at all for `did:key`)
3. An Ed25519 verification library (available in every major language)
4. Optionally, access to the Trust Anchor federation endpoints (to check issuer trust) and Status List (to check revocation)

This is the fundamental difference from PDTF v1, where verification meant "trust the platform that served you the data."

---

## 10. Digital ID Wallet Binding (Future)

> **Decision D14:** Digital ID wallet binding at onboarding (future, custodial for now).

### 10.1 Current State: Custodial Keys

Today, the account provider generates and manages user keys in its KMS. Users sign in to their account and never directly interact with their cryptographic identity. When they make assertions (e.g., completing a TA6 property information form), the account provider signs the credential with the user's KMS-held key, under the user's hosted DID, and the same key signs their presentations (02 §3.2.1, provisional).

**Advantages of custodial model:**
- Zero onboarding friction — users don't need a wallet
- Familiar auth model (email/password, social login)
- Key backup and recovery handled by the account provider
- Works today, with existing infrastructure

**Disadvantages:**
- Users must trust the account provider not to sign on their behalf without consent
- Not truly self-sovereign — the account provider can revoke access to a user's identity
- Doesn't meet the highest bar of decentralised identity frameworks
- Single point of compromise for all user identities

### 10.2 Future State: Wallet-Bound Keys

When digital identity wallets reach sufficient maturity and adoption in the UK property sector, PDTF 2.0 will support **wallet-bound keys** — where the user's private key lives in their own wallet, not in the account provider's KMS.

**How it works:**

```
Today (Custodial):
  User ──→ Account provider's KMS ──→ did:web:platform.example.com:people:{id}
  (User authenticates, account provider signs on their behalf)

Future (Wallet-Bound):
  User ──→ Own Wallet ──→ did:key:z6Mk...
  (User's wallet signs directly, account provider never holds the private key)
```

### 10.3 Migration Path

```
Phase 1: Custodial (Current)
  - All user keys in the account provider's KMS
  - Users sign in to their account
  - Credential service signs on user's behalf

Phase 2: Hybrid (Transitional)
  - New users can onboard with a wallet OR email/password
  - Wallet users: wallet presents identity credential at onboarding,
    wallet's DID used directly
  - Email users: continue with custodial KMS keys
  - Both types coexist in the same transaction

Phase 3: Wallet-Preferred (Future)
  - Wallet onboarding is the default path
  - Email/password falls back to custodial
  - Existing custodial users can migrate:
    1. Install wallet app
    2. Wallet generates new key pair
    3. Account provider verifies wallet ownership (challenge-response)
    4. Either: the account provider adds the wallet key to the user's hosted
       DID document and removes the KMS key, keeping the DID
       (the account provider still publishes the document, as controller);
       or: the wallet's own did:key becomes the user's DID, with a
       DID rotation attestation and re-issue of active credentials
    5. Old KMS key disabled for signing, retained for verification

Phase 4: Wallet-Required (Distant Future)
  - All users must use a wallet
  - Custodial model deprecated
  - Account providers host DIDs and verify identity, but hold no user keys
```

### 10.4 Wallet Interaction Protocol

When a user onboards with a wallet:

```
1. User opens their account provider's service, selects "Connect Wallet"
2. Account provider sends a challenge (random nonce)
3. Wallet signs the challenge with user's private key
4. Account provider verifies the signature → confirms wallet ownership
5. Wallet presents verifiable identity credential
   (e.g., from a certified digital verification service)
6. Account provider verifies identity credential
7. Wallet's did:key is associated with the user account
8. Future signing requests are routed to the wallet
   (Account provider sends unsigned VC → wallet signs → returns signed VC)
```

### 10.5 UK Digital Identity Framework Alignment

The UK digital identity and attributes trust framework is maintained by the Department for Science, Innovation and Technology (DSIT), through its Office for Digital Identities and Attributes, and has a statutory footing under Part 2 of the Data (Use and Access) Act 2025. It certifies digital verification services, including holder services (wallets), and keeps a register of them. The framework is technology-neutral: it does not prescribe W3C Verifiable Credentials, DIDs or any other credential format. GOV.UK Wallet credentials, the mobile driving licence among them, are ISO/IEC 18013-5 mdocs.

PDTF relates to the framework as follows:

- **Identity proofing:** identity credentials from certified services can be verified at onboarding, in their own format and under their own trust framework. The rules for accepting them, and the UK position on who may verify GOV.UK Wallet credentials, are stated once in [02 §15.2](/specs/02-vc-data-model/).
- **Attribute assertions:** property-specific attributes (ownership, representation) remain PDTF credentials, bound to the same person as the identity credential by the mechanisms in [02 §15.3](/specs/02-vc-data-model/).
- **Custodial wallets:** the custodial wallet in this section can hold PDTF credentials, but not GOV.UK Wallet credentials, which are bound to the person's device ([02 §15.3](/specs/02-vc-data-model/)).

**Open question:** Which identity credentials and wallet providers will be supported at launch? This is tracked in §13 and in consultation [Q-OTHER-FORMATS](/consultation/#q-other-formats).

---

## 11. Backup & Recovery

### 11.1 Design Principle: No Key Export

Keys held in the KMS **cannot be exported** (§4.1). This is a feature, not a limitation. If key material can be exported, it can be stolen. The entire security model is built on keys never leaving the KMS boundary.

**Implication:** Backup means ensuring the KMS infrastructure is resilient, not copying key material to another location.

### 11.2 KMS Protections

| Feature | How It Helps |
|---------|-------------|
| **Key versioning** | Every key has an immutable version history. A version scheduled for destruction is recoverable within the destruction grace period. |
| **Destruction grace period** | Key versions scheduled for destruction can be restored within the grace period. Configured to 30 days for all PDTF keys. |
| **Access-control protection** | Keys can only be destroyed by identities holding the destroy permission. That permission is granted only to a dedicated security administration role, not to application service identities. |
| **Organisation-wide policy** | Where the service supports it, an organisation-wide policy sets a minimum destruction delay, so that no single administrator can shorten the grace period or destroy a key at once. |

### 11.3 Disaster Recovery

**Scenario: Regional outage (primary region unavailable)**

For `did:web` adapter and role entity keys:
1. Keys in the affected region are temporarily unavailable for signing.
2. Verification continues to work (verifiers only need the public key, which is in the DID document served from separate infrastructure).
3. New credentials cannot be signed until the region recovers.
4. **Mitigation:** Consider a standby key in a second region (§11.4).

For `did:key` user keys:
1. Same as above — signing is unavailable until region recovers.
2. Verification is unaffected (public key is in the DID itself).

**Scenario: Key compromise**

See §12.4 for the key compromise response plan.

**Scenario: Accidental key deletion**

1. Key versions have a 30-day destruction grace period.
2. An alert triggers immediately on any operation that schedules destruction of a key version.
3. Recovery: restore the key version within the grace period.

### 11.4 Cross-Region Replication

For production deployment, consider holding standby keys in a second region:

```
Primary:   UK region
Secondary: a second region

A non-exportable key cannot be copied between regions, and many
services do not replicate keys across regions.
Strategy: maintain a parallel set of key versions in the secondary region.

For adapter and role entity keys:
  - Generate key in primary region (active)
  - Generate equivalent key in secondary region (standby)
  - DID document lists both keys in verificationMethod
  - Failover: switch assertionMethod to secondary key

For user keys:
  - Secondary key generation at user onboarding
  - Higher cost (double the keys) but full DR capability
  - Alternative: accept signing downtime during regional outage
    (verification is unaffected for did:key)
```

---

## 12. Security Considerations

### 12.1 KMS Access Controls

**Defence in depth:**

```
Layer 1: Administrative Boundaries
  └── Adapter, role entity, Trust Anchor and user keys in separate boundaries
      └── A service identity belongs to one boundary only

Layer 2: Roles
  └── Sign — signing only
  └── Read public key — public key only
  └── Key administration — not granted to applications
      └── Assigned to humans via break-glass procedure only

Layer 3: Key Group Scope
  └── Permissions granted at key group level (adapter-specific)
  └── Service identities can only sign with their own adapter's key

Layer 4: Application-Level Controls
  └── Credential service validates user identity before signing
  └── Rate limiting on signing requests
  └── Request logging with caller identity
```

### 12.2 Audit Logging

The KMS MUST record every signing call in an audit log that names the key version and the calling identity. Administrative operations are logged as well:

| Operation | Log Type | Retention |
|-----------|----------|-----------|
| Sign | Data access | Exported to long-term storage |
| Read public key | Data access | Short-term |
| Create key or key version | Administrative | Long-term |
| Schedule destruction of a key version | Administrative | Long-term |
| Change primary key version | Administrative | Long-term |
| Change access policy on a key or key group | Administrative | Long-term |

**Alerting:**

- Any scheduled destruction of a key version → immediate alert to security team
- Signing rate exceeding 10x normal → anomaly alert
- Signing from an unexpected service identity → immediate alert
- Any access-policy change on KMS resources → immediate alert

### 12.3 Separation of Concerns

```
                    ┌─────────────────────┐
                    │   Trust Anchor Key  │
                    │   (highest value)    │
                    │                     │
                    │   Separate boundary  │
                    │   HSM-backed         │
                    │   Break-glass only   │
                    └─────────────────────┘
                              │
              ┌───────────────┼───────────────┐
              ▼               ▼               ▼
    ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
    │ Adapter Keys │ │ Adapter Keys │ │ Adapter Keys │
    │ (per-adapter)│ │ (per-adapter)│ │ (per-adapter)│
    │              │ │              │ │              │
    │ Own key group│ │ Own key group│ │ Own key group│
    │ Own access   │ │ Own access   │ │ Own access   │
    └──────────────┘ └──────────────┘ └──────────────┘
              │
              │   No cross-access
              │
    ┌──────────────┐
    │  User Keys   │
    │  (high vol.) │
    │              │
    │  Separate    │
    │  boundary    │
    │  SW-backed   │
    └──────────────┘
```

**Key principle:** Compromise of one adapter's service identity cannot affect any other adapter, any user key, any role entity key or the Trust Anchor key. Each adapter is an island, and each role entity key is isolated in the same way.

### 12.4 Key Compromise Response Plan

**If an adapter key is compromised:**

```
1. IMMEDIATE: Disable the compromised key version in KMS
2. IMMEDIATE: Generate new key version, set as primary
3. WITHIN 1 HOUR: Update adapter DID document (remove compromised key
   from assertionMethod, keep in verificationMethod with "compromised" note)
4. WITHIN 4 HOURS: Assess scope — which credentials were potentially
   forged during the compromise window?
5. WITHIN 24 HOURS: Re-issue affected credentials with new key version
6. WITHIN 24 HOURS: Notify affected parties (affected users,
   relying parties)
7. POST-INCIDENT: Root cause analysis, update access controls
```

**If a user key is compromised:**

```
1. IMMEDIATE: Disable the compromised key in KMS
2. IMMEDIATE: Generate new key; for a hosted did:web, replace the key
   in the user's DID document (the DID is unchanged); for a did:key,
   a new DID is needed
3. WITHIN 1 HOUR: Revoke credentials signed with the compromised key
   since the suspected compromise (set revocation bit in Status Lists)
4. WITHIN 4 HOURS: Re-issue affected credentials (under the new key,
   or the new DID for did:key)
5. WITHIN 24 HOURS: Notify the affected user and their transaction
   counterparties
```

**If the Trust Anchor key is compromised:**

```
1. IMMEDIATE: Disable the compromised key version
2. IMMEDIATE: Generate new key version
3. IMMEDIATE: Update the Trust Anchor's Entity Configuration and JWKS
4. WITHIN 1 HOUR: Re-sign all active federation Entity Statements and Trust Marks with the new key
5. WITHIN 4 HOURS: Notify all relying parties that federation metadata
   has been re-signed (old signatures are no longer trusted)
6. POST-INCIDENT: Full security audit of all Trust Anchor operations
   during the compromise window
```

### 12.5 Threat Model Summary

| Threat | Impact | Mitigation |
|--------|--------|-----------|
| Adapter key compromise | Forged credentials for one data source | Per-adapter key isolation, HSM protection, per-key access control, revocation |
| User key compromise | Forged assertions for one user | Custodial control, KMS access logging, revocation |
| Trust Anchor key compromise | Forged Entity Statements / Trust Marks, undermined trust model |
| Role entity key compromise | Forged credentials for that role, e.g. role credentials for an orchestrator's transactions | HSM, per-entity key isolation, revocation | HSM, break-glass access, minimal usage, audit logging |
| KMS region outage | Signing unavailable | Cross-region DR, verification unaffected |
| Insider threat (an operator's employee) | Access to signing operations | Least-privilege access control, audit logs, break-glass for admin |
| Supply chain (library compromise) | Malformed signatures or key extraction | Dependency pinning, no key material in application memory |

---

## 13. Open Questions

| # | Question | Context | Status |
|---|----------|---------|--------|
| Q1 | Should user keys use HSM protection at higher cost, or is SOFTWARE acceptable? | Currently proposed: SOFTWARE for cost. HSM protection for every user key is a material cost at scale. | Leaning SOFTWARE |
| Q2 | Which digital identity wallet providers will be supported for Phase 2? | The UK trust framework is statutory, and its holder-service rules apply from September 2026; GOV.UK Wallet's driving licence is due from 2027 (02 §15.2). No UK property-sector wallets exist yet. | Awaiting market |
| Q3 | Should we support `did:web` for users (enabling in-place rotation) as an alternative to `did:key`? | Adopted as the default in v0.6, following the working assumption in 02 §3.2.1 (provisional, consultation Q-CONSUMER-WALLET): hosted by the account provider, which already runs the infrastructure. `did:key` remains for self-custody. | Working assumption |
| Q4 | What is the destruction grace period for user keys vs adapter, role entity and Trust Anchor keys? | Proposed: 30 days for all. Could be longer for the Trust Anchor key. | 30 days proposed |
| Q5 | ~~Should Status List signing keys be separate from adapter keys?~~ | **Resolved:** Same key. Status list VCs are signed with the same key used for credential issuance. No separate status list signing key is required. This aligns with W3C Bitstring Status List convention. | ✅ Same key |
| Q6 | How do we handle adapter key rotation for credentials with long validity periods? | A Title credential might be valid for years. The old key must remain resolvable for the credential's lifetime. | Retain in DID doc |
| Q7 | Should cross-region KMS replication be implemented at launch or deferred? | Cost vs resilience trade-off. Verification is unaffected by regional outage. | Deferred |
| Q8 | What rate limits should be applied to user key signing operations? | Protects against abuse if a user's session is compromised. | TBD |

---

## 14. Implementation Notes

### 14.1 Library Dependencies

| Library | Purpose | Version |
|---------|---------|---------|
| Client library of the chosen KMS | Signing operations | — |
| `@noble/curves` | Ed25519 signature verification (no KMS needed) | ^1.x |
| `@noble/hashes` | SHA-256 hashing | ^1.x |
| `json-canonicalize` | JCS canonicalization (RFC 8785) | ^2.x |
| `multiformats` | Multibase/multicodec encoding | ^13.x |
| `did-resolver` | DID resolution framework | ^4.x |

### 14.2 Reference Implementation Packages

| Package | Repository | Status |
|---------|-----------|--------|
| `@pdtf/vc-signer` | `property-data-standards-co/pdtf-vc-signer` | Planned |
| `@pdtf/vc-verifier` | `property-data-standards-co/pdtf-vc-verifier` | Planned |
| `@pdtf/did-resolver` | `property-data-standards-co/pdtf-did-resolver` | Planned |
| `@pdtf/key-manager` | `property-data-standards-co/pdtf-key-manager` | Planned |

### 14.3 KMS Configuration Checklist

```
□ Create separate administrative boundaries for adapter, role entity, Trust Anchor and user keys
□ Create key groups per §4.2, in the UK region
□ Create non-exportable Ed25519 keys with protection levels per §4.6
□ Grant sign and read-public-key permissions per §4.5
□ Set destruction grace period to 30 days
□ Export signing audit logs to long-term storage
□ Set up alerting per §12.2
□ Export public keys and generate DID documents
□ Publish DID documents at .well-known/did.json endpoints
□ Issue Trust Marks for adapter DIDs via the Trust Anchor
```

### 14.4 Testing Strategy

**Unit tests:**
- Ed25519 key generation and `did:key` derivation
- JCS canonicalization of sample VCs
- Signature creation and verification round-trip
- Multibase encoding/decoding
- DID document construction from public key

**Integration tests (with KMS emulator):**
- Sign a VC using KMS emulator
- Verify the signed VC without KMS (public key only)
- Key rotation: sign with v1, rotate to v2, verify v1 signature still works
- `did:key` self-resolution and verification

**End-to-end tests (with real KMS, staging environment):**
- Full signing flow: construct VC → canonicalize → hash → KMS sign → attach proof
- Full verification flow: resolve DID → extract key → verify signature
- Key rotation flow: create new version → update DID doc → verify old + new
- Cross-adapter isolation: adapter A's service identity cannot sign with adapter B's key

### 14.5 Performance Expectations

| Operation | Expected Latency | Notes |
|-----------|-----------------|-------|
| KMS sign (HSM) | 50–100ms | Network + HSM operation |
| KMS sign (SW) | 20–50ms | Network + software sign |
| KMS read public key | 20–50ms | Cached after first call |
| JCS canonicalization | <1ms | In-memory, deterministic |
| SHA-256 hash | <1ms | In-memory |
| Ed25519 verify (local) | <1ms | No KMS needed |
| did:key resolution | <1ms | Computed from identifier |
| did:web resolution | 50–200ms | HTTP GET + cache |

**Batch signing:** When issuing multiple credentials (e.g., bulk adapter refresh), signing operations should be parallelised. Managed KMSs accept concurrent requests; the limit is the service's signing quota, which is deployment-specific.

### 14.6 Cost Estimates

Costs depend on the service chosen and are deployment-specific; they are left to implementers. The drivers are the number of HSM-protected keys, the number of software-protected user keys (one per user), and the volume of signing operations. User keys dominate at scale, and the wallet migration (§10) removes them.

---

## Appendix A: Glossary

| Term | Definition |
|------|-----------|
| **Cryptosuite** | A defined combination of canonicalization, hash, and signature algorithms |
| **DataIntegrityProof** | W3C proof type for Data Integrity signed credentials |
| **DID** | Decentralised Identifier — a URI that resolves to a DID document |
| **did:key** | DID method where the public key is encoded in the identifier itself |
| **did:web** | DID method where the DID document is hosted at a well-known HTTPS URL |
| **Ed25519** | Edwards-curve Digital Signature Algorithm over Curve25519 |
| **HSM** | Hardware Security Module — tamper-resistant hardware for key storage |
| **JCS** | JSON Canonicalization Scheme (RFC 8785) — deterministic JSON serialization |
| **KMS** | Key management service — a managed service that generates and holds keys, does not export them, and performs signing inside its own boundary |
| **Multibase** | Self-describing base encoding (prefix identifies the encoding) |
| **Multicodec** | Self-describing codec identifier (prefix identifies the key type) |
| **Trust Anchor** | Root entity of the OpenID Federation — signs Entity Statements and Trust Marks that name the instruments each issuer may issue |

## Appendix B: Related Specifications

| Specification | URL |
|--------------|-----|
| W3C Verifiable Credentials Data Model v2.0 | https://www.w3.org/TR/vc-data-model-2.0/ |
| W3C Data Integrity EdDSA Cryptosuites | https://www.w3.org/TR/vc-di-eddsa/ |
| W3C Decentralised Identifiers (DIDs) v1.0 | https://www.w3.org/TR/did-core/ |
| did:key Method Specification | https://w3c-ccg.github.io/did-method-key/ |
| did:web Method Specification | https://w3c-ccg.github.io/did-method-web/ |
| JSON Canonicalization Scheme (RFC 8785) | https://www.rfc-editor.org/rfc/rfc8785 |
| Bitstring Status List v1.0 | https://www.w3.org/TR/vc-bitstring-status-list/ |
| Multibase Data Format | https://www.w3.org/TR/multibase/ |
| Multicodec Table | https://github.com/multiformats/multicodec |
| UK Digital Identity Trust Framework | https://www.gov.uk/government/publications/uk-digital-identity-and-attributes-trust-framework |

---


