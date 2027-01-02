---
title: "13 Reference Implementations"
description: "PDTF 2.0 specification document."
---


**Version:** 0.11 (Draft)
**Date:** 2 January 2027
**Author:** Ed Molyneux
**Status:** Draft
**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

**Changes in v0.11:** §3.3 defers to the list of refusal reasons in [15 §3](/specs/15-conformance-testing/). Conformance no longer depends on any reference library.

**Changes in v0.10:** §1 says what exists: the libraries are a design, and none but `@pdtf/schemas` is published. Trust levels, contexts, credential types and identifiers in the interfaces and examples follow [02](/specs/02-vc-data-model/), [04 §8](/specs/04-openid-federation/) and [19](/specs/19-instruments/). Federation lookup checks the instrument only.

**Changes in v0.9:** Federation lookup checks the credential's instrument, and paths only for a source with no instrument yet ([04 §6](/specs/04-openid-federation/)).

**Changes in v0.8:** Consultation questions are cited by identifier (for example Q-CREDENTIAL-FORMAT) rather than by number.

**Changes in v0.7:** §5.2 describes the production signer as an adapter to any key service meeting 06 §4, without naming a service.

**Changes in v0.6:** §2 lists `@pdtf/core`, which holds the federation client.

**Changes in v0.5:** Stage 4 checks a hosted issuer DID against the account provider's `pdtf_authority.hosted_dids` and the DID document's `controller`, replacing the managed-organisations lookup.

**Changes in v0.4:** The builder requires `termsOfUse`, and evidence unless the issuer is the source of the claims (§5.3), and Stage 1 checks for them. The builder example uses a defined evidence type.

**Changes in v0.3:** The reference libraries move to `vc+jwt` for issuing and verifying, with Data Integrity as the optional addition (§3). Stage 4 authorises assertions by relationship.

---

## Table of Contents

1. [Purpose](#1-purpose)
2. [Repository Structure](#2-repository-structure)
3. [VC Validator (`@pdtf/vc-validator`)](#3-vc-validator-pdtfvc-validator)
4. [DID Resolver (`@pdtf/did-resolver`)](#4-did-resolver-pdtfdid-resolver)
5. [Credential Builder (`@pdtf/vc-builder`)](#5-credential-builder-pdtfvc-builder)
6. [Graph Composer (`@pdtf/schemas`)](#6-graph-composer-pdtfschemas)
7. [Testing Strategy](#7-testing-strategy)
8. [Package Publishing](#8-package-publishing)
9. [Security Considerations](#9-security-considerations)
10. [Open Questions](#10-open-questions)
11. [Implementation Notes](#11-implementation-notes)

---

## 1. Purpose

The PDTF 2.0 specification suite defines a trust architecture built on W3C Verifiable Credentials, Decentralised Identifiers, and OpenID Federation ([04](/specs/04-openid-federation/)), which replaced the earlier Trusted Issuer Registry. Specifications alone are insufficient — implementers need working code that demonstrates correct behaviour, provides ready-to-use libraries, and serves as the canonical interpretation of the spec when ambiguity arises.

:::note[State on 2 January 2027]
`@pdtf/schemas` is published on npm. The validator, resolver, builder and core packages described here are not: this sub-spec is their design. Where an interface below differs from another sub-spec, the other governs.
:::

The reference implementations are to serve four goals:

1. **Proof of correctness.** Each sub-spec is to be validated by running code. If a design cannot be implemented cleanly, the spec is wrong — not the code.
2. **Implementer acceleration.** Data hubs, conveyancing platforms, and data aggregators can integrate `@pdtf` packages directly rather than building from scratch.
3. **Interoperability baseline.** The test vectors and validation suites define the canonical behaviour all implementations must match.
4. **Living documentation.** The TypeScript types serve as machine-readable documentation of the data model, complementing the prose specifications.

All reference implementations are to be open source under the Apache 2.0 licence, published to npm under the `@pdtf` scope, and maintained within the `property-data-standards-co` GitHub organisation.

---

## 2. Repository Structure

All repositories live under the [`property-data-standards-co`](https://github.com/property-data-standards-co) GitHub organisation.

| Repository | npm Package | Description |
|---|---|---|
| `pdtf-vc-validator` | `@pdtf/vc-validator` | Credential validation pipeline |
| `pdtf-did-resolver` | `@pdtf/did-resolver` | DID resolution for `did:key` and `did:web` |
| `pdtf-vc-builder` | `@pdtf/vc-builder` | Credential construction and signing |
| `pdtf-schemas` | `@pdtf/schemas` | JSON schemas, entity types, and Graph Composer |
| `core` | `@pdtf/core` | Signing, verification, DIDs, status lists and the federation client, including trust-chain resolution ([04 §14.1](/specs/04-openid-federation/)). |

### 2.1 Dependency Graph

Each package occupies its own repository. This keeps dependency trees minimal, allows independent versioning, and means consumers install only what they need. The `pdtf-schemas` repo bundles the Graph Composer alongside the JSON schemas because composition logic is tightly coupled to the schema definitions.

```
@pdtf/vc-validator
  ├── @pdtf/did-resolver    (peer dependency)
  └── @pdtf/schemas         (peer dependency — for type definitions)

@pdtf/vc-builder
  ├── @pdtf/did-resolver    (optional — for DID document verification)
  └── @pdtf/schemas         (peer dependency — for credential type constants)

@pdtf/schemas               (no @pdtf dependencies — leaf package)
@pdtf/did-resolver           (no @pdtf dependencies — leaf package)
```

### 2.2 Common Repository Layout

```
pdtf-vc-validator/
├── src/
│   ├── index.ts              # Public API exports
│   ├── types.ts              # TypeScript interfaces
│   ├── validator.ts          # Core implementation
│   └── errors.ts             # Error types
├── test/
│   ├── vectors/              # Test vector fixtures (JSON)
│   ├── unit/
│   └── integration/
├── package.json
├── tsconfig.json
├── README.md
├── CHANGELOG.md
└── LICENSE                   # Apache 2.0
```

---

## 3. VC Validator (`@pdtf/vc-validator`)

The VC Validator takes a Verifiable Credential document and returns a comprehensive validation result covering structure, cryptographic integrity, issuer trust, and revocation status.

### 3.1 Validation Pipeline

The validator executes a sequential pipeline. Each stage can short-circuit on fatal errors:

```
1. Structure Validation  →  2. Resolve Issuer DID  →  3. Verify Signature
        →  4. Federation Lookup  →  5. Expiry Check  →  6. Revocation Check  →  Result
```

:::note[Current implementation state]
The pipeline below describes what the code for `@pdtf/vc-validator` does so far: Data Integrity (`eddsa-jcs-2022`) and Bitstring Status List. The securing mechanism is stated once, in [02 §2.4](/specs/02-vc-data-model/): an enveloping JOSE signature (`vc+jwt`), provisional pending consultation [Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format). Issuers MUST issue `vc+jwt` and MAY add Data Integrity alongside ([02 §9.1](/specs/02-vc-data-model/)). The libraries therefore move to `vc+jwt` for issuing and verifying, and keep the Data Integrity pipeline below as the optional addition; `vc+jwt` support is still to be built. The revocation mechanism is stated in [14 §1](/specs/14-credential-revocation/).
:::

**Stage 1 — Structure Validation.** Validates the VC JSON against W3C VC Data Model 2.0 structure and PDTF-specific requirements: `@context` includes the PDTF context URL, `type` includes a recognised PDTF credential type, `credentialSubject` conforms to the schema `credentialSchema` names, which for a Property, Title or Person credential is an instrument's ([19 §2](/specs/19-instruments/)), exactly one `PdtfAccessPolicy` is present, and evidence is present unless the issuer is the source of the claims ([02 §6.1, §7.1](/specs/02-vc-data-model/)), and, for a credential secured by Data Integrity, `proof` is present with a supported cryptosuite. A credential secured as `vc+jwt` carries no `proof` ([02 §9](/specs/02-vc-data-model/)).

**Stage 2 — Issuer DID Resolution.** Resolves the `issuer` field using the configured `@pdtf/did-resolver` instance. Extracts the verification method matching the proof's `verificationMethod` reference.

**Stage 3 — Signature Verification.** Canonicalises the credential using JCS (RFC 8785), then verifies the `eddsa-jcs-2022` proof against the resolved public key.

**Stage 4 — Federation Lookup.** Resolves the issuer's trust chain via OpenID Federation to the PDTF Trust Anchor, verifies the `pdtf-verified-issuer` Trust Mark, and confirms that it names the credential's instrument ([04 §6.1](/specs/04-openid-federation/)) and that the signing key is one the Trust Anchor has pinned for the issuer ([04 §7.2](/specs/04-openid-federation/)). An `assertion`-level credential is checked instead against the attesting person's relationship to the subject ([04 §6.5](/specs/04-openid-federation/)). When the issuer is a DID hosted by an account provider, the validator MUST confirm that it falls under a prefix in that provider's `account-provider` Trust Mark `pdtf_authority.hosted_dids` and that its DID document names the provider as `controller` ([04 §5.4](/specs/04-openid-federation/)).

**Stage 5 — Expiry Check.** Validates `validFrom` ≤ now ≤ `validUntil` (if present). Configurable clock skew tolerance (default: 60 seconds).

**Stage 6 — Revocation Check.** If the credential contains a `credentialStatus` of type `BitstringStatusListEntry`, fetches the referenced status list credential, validates it, and checks the specific bit index.

### 3.2 TypeScript Interfaces

```typescript
interface ValidationResult {
  /** Overall validity — true only if all checks pass. */
  valid: boolean;
  /** Trust level from the Trust Mark entry for the instrument, or from the evidence (04 §8). */
  trustLevel: TrustLevel;
  /** Resolved issuer information. */
  issuer: ResolvedIssuer | null;
  /** Whether the credential has been revoked. */
  revoked: boolean;
  /** Ordered list of errors encountered during validation. */
  errors: ValidationError[];
  /** Per-stage timing and status metadata. */
  stages: StageResult[];
}

type TrustLevel =
  | 'root_issuer'      // The source itself, for its own record or work
  | 'trusted_proxy'    // Stands in for a named source
  | 'account_provider' // Identity and hosting of accounts
  | 'assertion'        // A person's own statement
  | null;              // Not authorised

interface ResolvedIssuer {
  did: string;
  name?: string;
  verificationMethodId: string;
  authorisedInstruments: string[];
}

interface ValidationError {
  code: ValidationErrorCode;
  message: string;
  stage: ValidationStage;
  fatal: boolean;
}

type ValidationStage =
  | 'structure' | 'did-resolution' | 'signature'
  | 'federation-lookup' | 'expiry' | 'revocation';

interface StageResult {
  stage: ValidationStage;
  status: 'pass' | 'fail' | 'skip' | 'warn';
  durationMs: number;
  errors: ValidationError[];
}
```

### 3.3 Error Taxonomy

A validator reports why it refused a credential with a reason from the list in [15 §3](/specs/15-conformance-testing/), which is the only one. A failure of the validator itself, such as input that is not text, is reported separately and is not a refusal.

### 3.4 Configuration

```typescript
interface ValidatorConfig {
  /** Entity identifier of the OpenID Federation Trust Anchor (04 §3), e.g. 'https://propdata.org.uk'. */
  trustAnchor: string;
  /** DID resolver instance. If not provided, a default resolver is created. */
  didResolver?: DIDResolver;
  /** Cache TTL for federation metadata in milliseconds. Default: 300_000 (5 min). */
  federationCacheTtlMs?: number;
  /** Cache TTL for status list fetches in milliseconds. Default: 60_000 (1 min). */
  statusListCacheTtlMs?: number;
  /** Clock skew tolerance in seconds for expiry checks. Default: 60. */
  clockSkewSeconds?: number;
  /** Custom fetch implementation (for testing or custom transports). */
  fetch?: typeof globalThis.fetch;
  /** Stages to skip. Use with caution — primarily for testing. */
  skipStages?: ValidationStage[];
}
```

### 3.5 Usage

```typescript
import { createValidator } from '@pdtf/vc-validator';
import { createResolver } from '@pdtf/did-resolver';

const validator = createValidator({
  trustAnchor: 'https://propdata.org.uk',
  didResolver: createResolver({ cacheTtlMs: 600_000 }),
});

// Single credential
const result: ValidationResult = await validator.validate(credentialJson);

if (result.valid) {
  console.log(`Valid credential from ${result.issuer?.name}`);
  console.log(`Trust level: ${result.trustLevel}`);
} else {
  for (const error of result.errors) {
    console.error(`[${error.stage}] ${error.code}: ${error.message}`);
  }
}

// Batch validation
const results = await validator.validateBatch(credentials, { concurrency: 5 });

// Single-stage validation (e.g., structure-only during ingestion)
const structureResult = await validator.validateStructure(credentialJson);
```

---

## 4. DID Resolver (`@pdtf/did-resolver`)

Implements W3C DID Core §7 (DID Resolution) for the two DID methods used in PDTF 2.0: `did:key` (ephemeral and test identities) and `did:web` (organisational identities).

### 4.1 Supported Methods

**`did:key`** — Deterministic resolution, no network calls:
1. Parse multibase prefix (`z` = base58btc) and multicodec prefix (`0xed01` = Ed25519)
2. Extract the 32-byte Ed25519 public key
3. Construct DID Document with a single `Ed25519VerificationKey2020` verification method

**`did:web`** — Network-based resolution with TLS validation:
1. Parse DID string: `did:web:<domain>[:path]*`
2. Convert to URL: `https://<domain>[/path]*/.well-known/did.json`
3. Fetch via HTTPS (TLS required — no HTTP fallback)
4. Validate the `id` field matches the DID being resolved
5. Cache with configurable TTL

### 4.2 TypeScript Interfaces

```typescript
/** W3C DID Resolution Result (DID Core §7.1). */
interface DIDResolutionResult {
  didDocument: DIDDocument | null;
  didResolutionMetadata: DIDResolutionMetadata;
  didDocumentMetadata: DIDDocumentMetadata;
}

interface DIDDocument {
  '@context': string | string[];
  id: string;
  controller?: string | string[];
  verificationMethod?: VerificationMethod[];
  authentication?: (string | VerificationMethod)[];
  assertionMethod?: (string | VerificationMethod)[];
  service?: ServiceEndpoint[];
}

interface VerificationMethod {
  id: string;
  type: string;
  controller: string;
  publicKeyMultibase?: string;
  publicKeyJwk?: JsonWebKey;
}

interface DIDResolutionMetadata {
  contentType?: string;
  error?: 'notFound' | 'invalidDid' | 'representationNotSupported'
    | 'methodNotSupported' | 'networkError' | 'tlsError' | 'documentIdMismatch';
  duration?: number;
  cached?: boolean;
}

interface DIDDocumentMetadata {
  created?: string;
  updated?: string;
  deactivated?: boolean;
  versionId?: string;
}
```

### 4.3 Configuration and API

```typescript
interface ResolverConfig {
  cacheTtlMs?: number;           // Default: 300_000 (5 min)
  cacheMaxEntries?: number;      // Default: 1000 (LRU eviction)
  fetchTimeoutMs?: number;       // Default: 10_000
  fetch?: typeof globalThis.fetch;
  allowInsecure?: boolean;       // Testing only. Default: false
  methods?: Record<string, DIDMethodHandler>; // Extensible
}

interface DIDMethodHandler {
  resolve(did: string): Promise<DIDResolutionResult>;
}
```

```typescript
import { createResolver } from '@pdtf/did-resolver';

const resolver = createResolver({ cacheTtlMs: 600_000 });

// Resolve did:key (deterministic, instant)
const keyResult = await resolver.resolve(
  'did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK'
);

// Resolve did:web (network fetch, cached)
const webResult = await resolver.resolve('did:web:hmlr.gov.uk');

// Cache management
resolver.invalidate('did:web:hmlr.gov.uk');
resolver.clearCache();
```

### 4.4 Caching Strategy

- **`did:key`**: Cached indefinitely (deterministic resolution). Only evicted by LRU pressure.
- **`did:web`**: Cached for the configured TTL. No stale-while-revalidate — a stale `did:web` document could reference rotated keys, leading to false validation results.
- **Error results are NOT cached** — transient network failures should be retried.

### 4.5 Error Handling

The resolver never throws exceptions. All failure modes are captured in `DIDResolutionMetadata.error` per W3C DID Core §7.1:

```typescript
const result = await resolver.resolve('did:key:invalidMultibase');
// result.didResolutionMetadata.error === 'invalidDid'
// result.didDocument === null
```

---

## 5. Credential Builder (`@pdtf/vc-builder`)

Constructs W3C Verifiable Credentials conforming to the PDTF 2.0 data model, signs them using configurable signers, and outputs complete credentials.

### 5.1 Signer Interface

The builder separates credential construction from signing via a `Signer` interface:

```typescript
interface Signer {
  /** Sign arbitrary data and return the signature bytes. */
  sign(data: Uint8Array): Promise<Uint8Array>;
  /** Key ID used in the proof's verificationMethod field. */
  keyId: string;
  /** Signing algorithm identifier. */
  algorithm: string;
}
```

### 5.2 Signer Implementations

**Local Signer (Testing):**

```typescript
import { createLocalSigner } from '@pdtf/vc-builder';

// Generate a new Ed25519 key pair
const signer = await createLocalSigner();

// Or provide an existing private key
const signer = createLocalSigner({
  privateKey: existingEd25519PrivateKey,
  did: 'did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK',
});
```

**Managed key service signer:**

A production signer wraps a managed, HSM-backed key service that meets [06 §4](/specs/06-key-management/): the private key is generated in the service and never leaves it, and the signer sends the bytes to be signed and receives the signature. One adapter is provided per key service, each implementing `Signer`; the library's README lists them and their setup.

```typescript
const signer: Signer = {
  keyId: 'did:web:platform.example.com#key-1',
  algorithm: 'EdDSA',
  // Ed25519 over the raw message, not a pre-hashed variant
  sign: (data) => keyService.sign(process.env.PDTF_KEY_REF!, data),
};
```

### 5.3 Build API

```typescript
interface BuildCredentialOptions {
  type: string | string[];
  issuer: string;
  subject: string;
  instrument?: string;      // Response format. Required for Property, Title and Person (19 §2)
  claims: Record<string, unknown>; // The answers, by name
  evidence?: Evidence[];    // Required unless the issuer is the source of the claims (02 §6.1)
  termsOfUse: TermsOfUse;   // Required, one PdtfAccessPolicy (02 §7.1)
  status?: CredentialStatusConfig;
  validFrom?: string;       // Defaults to now
  validUntil?: string;      // If omitted, no expiry
  id?: string;              // If omitted, UUID URN generated
}

interface CredentialStatusConfig {
  statusListCredential: string;
  statusListIndex: number;
  statusPurpose: 'revocation' | 'suspension';
}
```

```typescript
import { createBuilder, createLocalSigner } from '@pdtf/vc-builder';

const signer = await createLocalSigner();
const builder = createBuilder({
  signer,
  defaultContext: [
    'https://www.w3.org/ns/credentials/v2',
    'https://trust.propdata.org.uk/ns/pdtf/v2',
    'https://trust.propdata.org.uk/ns/instruments/energyPerformanceCertificate/v1',
  ],
});

const credential = await builder.buildCredential({
  type: 'PropertyCredential',
  instrument: 'https://trust.propdata.org.uk/schemas/instruments/energyPerformanceCertificate/response/1.json',
  issuer: signer.keyId.split('#')[0],
  subject: 'urn:pdtf:uprn:100023456789',
  claims: {
    ratings: {
      currentEnergyRating: 'C',
      currentEnergyEfficiency: 72,
    },
  },
  evidence: [{
    type: 'ElectronicRecord',
    source: 'get-energy-performance-data.communities.gov.uk',
    documentReference: '1234-5678-9012-3456-7890',
    retrievedAt: '2026-03-24T12:00:00Z',
  }],
  termsOfUse: {
    type: 'PdtfAccessPolicy',
    confidentiality: 'public',
    pii: false,
  },
  status: {
    statusListCredential: 'https://platform.example.com/.well-known/status/1',
    statusListIndex: 42,
    statusPurpose: 'revocation',
  },
});
```

### 5.4 Signing Process

The builder follows the `eddsa-jcs-2022` Data Integrity cryptosuite. That is the current implementation state, not the spec's answer ([02 §2.4](/specs/02-vc-data-model/)):

1. **Assemble** the unsigned credential — populate all fields, generate UUID URN if no `id` provided.
2. **Construct proof options** — `type: 'DataIntegrityProof'`, `cryptosuite: 'eddsa-jcs-2022'`, `created`, `verificationMethod`, `proofPurpose: 'assertionMethod'`.
3. **Canonicalise** proof options via JCS (RFC 8785), hash with SHA-256 → `proofOptionsHash`.
4. **Canonicalise** the credential (without proof) via JCS, hash with SHA-256 → `documentHash`.
5. **Concatenate**: `hashData = proofOptionsHash || documentHash` (64 bytes).
6. **Sign** `hashData` using the configured `Signer` → signature bytes.
7. **Encode** signature as multibase (base58btc, prefix `z`).
8. **Attach** the completed proof to the credential and return.

```typescript
interface DataIntegrityProof {
  type: 'DataIntegrityProof';
  cryptosuite: 'eddsa-jcs-2022';
  created: string;
  verificationMethod: string;
  proofPurpose: 'assertionMethod';
  proofValue: string; // Multibase-encoded signature
}
```

---

## 6. Graph Composer (`@pdtf/schemas`)

The Graph Composer lives within `@pdtf/schemas` because it is tightly coupled to entity type definitions and JSON schemas. It assembles validated credentials into coherent entity state — either the v4 graph format or backward-compatible v3 flat format.

### 6.1 TypeScript Interfaces

```typescript
interface ValidatedCredential {
  credential: VerifiableCredential;
  validation: ValidationResult;
}

/** V4 entity state — the new PDTF 2.0 graph format. */
interface V4EntityState {
  entityType: string;
  entityId: string;
  claims: Record<string, unknown>;
  provenance: Record<string, ClaimProvenance>;
  children: V4EntityState[];
}

interface ClaimProvenance {
  credentialId: string;
  issuer: string;
  trustLevel: TrustLevel;
  issuedAt: string;
  conflictResolution?: ConflictResolution;
}

interface ConflictResolution {
  rejectedCredentialId: string;
  reason: 'higher-trust-level' | 'more-recent' | 'manual-override';
}

/** V3 flat state — backward-compatible with PDTF v3 consumers. */
interface V3FlatState {
  [path: string]: {
    value: unknown;
    verified: boolean;
    source: string;
    updatedAt: string;
  };
}

interface ComposerConfig {
  conflictStrategy: 'trust-then-recency' | 'recency-only' | 'strict-trust';
  minimumTrustLevel?: TrustLevel;
  includeRevoked?: boolean;
  dependencyGraph?: DependencyGraph;
}
```

### 6.2 API

```typescript
import { composeV4StateFromGraph, composeV3StateFromGraph } from '@pdtf/schemas';

const v4State = composeV4StateFromGraph(validatedCredentials, {
  conflictStrategy: 'trust-then-recency',
  minimumTrustLevel: 'trusted_proxy',
});

const v3State = composeV3StateFromGraph(validatedCredentials, {
  conflictStrategy: 'trust-then-recency',
});

// Access claims with provenance
const rating = '/energyEfficiency/certificate/currentEnergyRating';
console.log(v4State.claims[rating]);
console.log(v4State.provenance[rating].trustLevel); // 'trusted_proxy'
console.log(v4State.provenance[rating].issuer);     // 'did:web:adapters.propdata.org.uk:epc'
```

### 6.3 Dependency Pruning

The Graph Composer implements dependency pruning to remove entity branches that are incomplete or have broken trust chains:

```typescript
interface DependencyGraph {
  dependencies: Record<string, DependencyRule[]>;
}

interface DependencyRule {
  requiredPath: string;
  type: 'hard' | 'soft'; // Hard = prune if missing; soft = warn only
}
```

Algorithm:
1. Build the entity tree from validated credentials.
2. For each entity, check all `hard` dependencies.
3. If a hard dependency is missing or revoked, mark the entity and all its dependants for pruning.
4. For `soft` dependencies, emit a warning but retain the entity.
5. Remove pruned entities from the final state.

### 6.4 Conflict Resolution

When multiple credentials state the same fact, whichever instrument or path each used:

- **`trust-then-recency`** (default): Compare trust levels (`root_issuer` > `trusted_proxy` > `account_provider` > `assertion`, [04 §8.5](/specs/04-openid-federation/)). If tied, prefer more recently issued credential. Record decision in `ClaimProvenance`.
- **`recency-only`**: Always prefer the most recently issued credential.
- **`strict-trust`**: Compare trust levels only. If tied, emit an error requiring manual resolution.

---

## 7. Testing Strategy

### 7.1 Test Vectors

Each package ships with `test/vectors/` containing known-good and known-bad fixtures:

```
test/vectors/
├── valid/
│   ├── property-epc-credential.json
│   ├── title-register-credential.json
│   ├── seller-capacity-credential.json
│   └── multi-entity-graph.json
├── invalid/
│   ├── expired-credential.json
│   ├── revoked-credential.json
│   ├── bad-signature.json
│   ├── missing-context.json
│   ├── unknown-issuer.json
│   └── instrument-not-authorised.json
└── keys/
    ├── test-key-1.json
    ├── test-key-2.json
    └── test-did-documents.json
```

All vectors include pre-computed signatures. Private keys are published alongside — they are **test-only** and must never be used in production.

### 7.2 Interoperability Tests

- **Digital Bazaar `vc` library** — verify credentials built by `@pdtf/vc-builder` validate with `@digitalbazaar/vc`
- **SpruceID DIDKit** — cross-validate DID resolution results
- **W3C VC Test Suite** — run the official VC Data Model 2.0 test suite against builder output

### 7.3 Round-Trip Tests

The most comprehensive test category — exercises the full pipeline:

```typescript
describe('round-trip', () => {
  it('build → validate → compose → verify state', async () => {
    const signer = await createLocalSigner();
    const builder = createBuilder({ signer });
    const vc = await builder.buildCredential({
      type: 'PropertyCredential',
  instrument: 'https://trust.propdata.org.uk/schemas/instruments/energyPerformanceCertificate/response/1.json',
      issuer: signer.keyId.split('#')[0],
      subject: 'urn:pdtf:uprn:100023456789',
      claims: { ratings: { currentEnergyRating: 'C' } },
    });

    const validator = createValidator({
      trustAnchor: 'mock://trust-anchor',
      skipStages: ['federation-lookup', 'revocation'],
    });
    const result = await validator.validate(vc);
    expect(result.valid).toBe(true);

    const state = composeV4StateFromGraph(
      [{ credential: vc, validation: result }],
      { conflictStrategy: 'trust-then-recency' }
    );
    const rating = '/energyEfficiency/certificate/currentEnergyRating';
    expect(state.claims[rating]).toBe('C');
    expect(state.provenance[rating].issuer).toBe(
      signer.keyId.split('#')[0]
    );
  });
});
```

### 7.4 Fixture Generation

```bash
# Generate all test vectors with fresh keys
npx @pdtf/vc-builder generate-fixtures --output test/vectors/

# Generate a specific credential type
npx @pdtf/vc-builder generate-fixtures \
  --instrument energyPerformanceCertificate \
  --output test/vectors/valid/
```

---

## 8. Package Publishing

### 8.1 npm Scope and Packages

| Package | Description |
|---|---|
| `@pdtf/vc-validator` | Credential validation pipeline |
| `@pdtf/did-resolver` | DID resolution (`did:key`, `did:web`) |
| `@pdtf/vc-builder` | Credential construction and signing |
| `@pdtf/schemas` | JSON schemas, types, and Graph Composer |

### 8.2 Versioning

Semantic Versioning aligned with spec versions:

| Spec Version | Package Version Series |
|---|---|
| PDTF 2.0 Draft | `0.1.x` – `0.9.x` |
| PDTF 2.0 RC | `1.0.0-rc.x` |
| PDTF 2.0 Final | `1.0.0` |

### 8.3 Build and Distribution

All packages are TypeScript, distributed as ESM + CJS dual format with full `.d.ts` type declarations:

```json
{
  "name": "@pdtf/vc-validator",
  "version": "0.1.0",
  "type": "module",
  "exports": {
    ".": {
      "import": "./dist/esm/index.js",
      "require": "./dist/cjs/index.cjs",
      "types": "./dist/types/index.d.ts"
    }
  },
  "files": ["dist/", "LICENSE", "README.md"],
  "engines": { "node": ">=18.0.0" },
  "sideEffects": false
}
```

### 8.4 Dependency Policy

Minimal external dependencies to reduce attack surface and enable browser/edge compatibility:

| Dependency | Purpose | Used by |
|---|---|---|
| `@noble/ed25519` | Ed25519 signatures | validator, builder |
| `@noble/hashes` | SHA-256 hashing | validator, builder |
| `canonicalize` | JCS (RFC 8785) | validator, builder |
| `multiformats` | Multibase/multicodec | did-resolver |

Explicitly excluded: `jsonld` (too heavy), `node-forge` (native crypto preferred), framework-specific libraries.

---

## 9. Security Considerations

### 9.1 Supply Chain Security

- **Lockfiles committed.** `package-lock.json` in version control for all repos.
- **Signed commits.** GPG-signed maintainer commits; branch protection requires signed commits on `main`.
- **Dependency auditing.** `npm audit` in CI on every PR. Critical/high vulnerabilities block merge.
- **Provenance attestation.** Published packages include npm provenance attestations linking to source commit.

### 9.2 Key Material

- **No private keys in packages.** Test key fixtures excluded from `files` in `package.json`.
- **Test keys clearly labelled.** All test fixtures include `"purpose": "test-only"`.
- **KMS signers never expose keys.** The `Signer` interface accepts data and returns signatures — private keys never leave the KMS boundary.

### 9.3 Network Security

- **TLS-only for `did:web`.** No HTTP fallback. `allowInsecure` gated behind explicit opt-in with warning.
- **Timeout enforcement.** All network operations have configurable timeouts (10s DID resolution, 10s status list fetch, 30s federation resolution).

### 9.4 Input Validation

- **Schema-first.** All credential input validated against JSON schemas before cryptographic operations.
- **Canonicalization safety.** JCS is deterministic and side-effect-free. No prototype pollution vectors.
- **No `eval` or dynamic code execution** in any reference implementation.

---

## 10. Open Questions

| # | Question | Context |
|---|---|---|
| 1 | Publish `@pdtf/test-vectors` as a separate package? | Allows third-party implementations to run our test suite independently. |
| 2 | Include status list credential building in `@pdtf/vc-builder`? | Status list credentials are VCs — the builder could create and update them. |
| 3 | DID method extensibility beyond `did:key` and `did:web`? | `DIDMethodHandler` interface allows pluggable methods. Support `did:ion`, `did:pkh`? |
| 4 | Streaming/incremental graph composition? | For large graphs, incremental composition may outperform batch. |
| 5 | Browser bundle size budget? | Target: <50KB gzipped per package. |
| 6 | WASM build for non-JS environments? | Ed25519 + JCS could compile to WASM for Go, Python, etc. |
| 7 | `@pdtf/vc-presenter` for Verifiable Presentations? | VP construction (holder-signed `vp+jwt` with nonce and audience, 02 §9) — defer to a future sub-spec? |

---

## 11. Implementation Notes

### 11.1 Implementation Priority

Packages should be implemented in dependency order:

1. **`@pdtf/did-resolver`** — no `@pdtf` dependencies; foundational
2. **`@pdtf/schemas`** — defines types used everywhere
3. **`@pdtf/vc-builder`** — depends on did-resolver (optional) and schemas
4. **`@pdtf/vc-validator`** — depends on did-resolver and schemas; most complex

### 11.2 CI/CD Pipeline

Each repository uses GitHub Actions:

```yaml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node: [18, 20, 22]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '${{ matrix.node }}' }
      - run: npm ci && npm run build && npm test && npm audit --audit-level=high

  publish:
    needs: test
    if: startsWith(github.ref, 'refs/tags/v')
    runs-on: ubuntu-latest
    permissions: { contents: read, id-token: write }
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, registry-url: 'https://registry.npmjs.org' }
      - run: npm ci && npm run build && npm publish --provenance --access public
        env: { NODE_AUTH_TOKEN: '${{ secrets.NPM_TOKEN }}' }
```

### 11.3 API Design Principles

- **Factory functions over classes.** `createValidator()`, `createResolver()`, `createBuilder()` — hides implementation, allows refactoring.
- **Immutable configuration.** Config read at construction; changing behaviour requires a new instance.
- **No side effects on import.** Importing never triggers network requests, file access, or global state mutation.
- **Errors in return values, not exceptions.** Following W3C DID Core: resolution errors in metadata, validation errors in result objects. Exceptions reserved for programmer errors.

### 11.4 Browser Compatibility

All packages target modern browsers (last 2 versions of Chrome, Firefox, Safari, Edge):

- **No Node.js built-ins.** Use `crypto.subtle` via `@noble/ed25519` — not `node:crypto`.
- **No `fs` or `path`.** Test fixtures loaded differently per environment.
- **Standard `fetch` API.** Custom `fetch` injectable for environments without native support.
- **Tree-shakeable.** Named exports only. No default exports or barrel re-exports.

### 11.5 Performance Targets

| Operation | Target | Notes |
|---|---|---|
| `did:key` resolution | < 1ms | Deterministic, no network |
| `did:web` resolution (cached) | < 1ms | LRU cache hit |
| `did:web` resolution (cold) | < 500ms | Network fetch + parse |
| VC structure validation | < 5ms | JSON schema validation |
| VC signature verification | < 10ms | JCS + Ed25519 verify |
| Full validation pipeline | < 100ms | All stages, warm caches |
| Build + sign credential | < 10ms | JCS + Ed25519 sign |
| Compose v4 state (10 VCs) | < 20ms | Conflict resolution + merge |
| Compose v4 state (100 VCs) | < 200ms | Larger graph |

### 11.6 Future Packages

Anticipated but out of scope for initial release:

- **`@pdtf/vc-presenter`** — Verifiable Presentation construction: holder-signed `vp+jwt` proving `cnf` binding ([02 §9](/specs/02-vc-data-model/))
- **`@pdtf/status-list`** — Status list creation and management (Bitstring Status List per [14 §2](/specs/14-credential-revocation/), with the list credential secured as `vc+jwt`)
- **`@pdtf/migration`** — Tools for migrating PDTF v1/v3 data to v4 credential format

---

## References

- [W3C Verifiable Credentials Data Model v2.0](https://www.w3.org/TR/vc-data-model-2.0/)
- [W3C Decentralised Identifiers (DIDs) v1.0](https://www.w3.org/TR/did-core/)
- [W3C DID Core §7 — DID Resolution](https://www.w3.org/TR/did-core/#resolution)
- [Data Integrity EdDSA Cryptosuites v1.0](https://www.w3.org/TR/vc-di-eddsa/)
- [RFC 8785 — JSON Canonicalization Scheme (JCS)](https://www.rfc-editor.org/rfc/rfc8785)
- [Bitstring Status List v1.0](https://www.w3.org/TR/vc-bitstring-status-list/)
- [Sub-spec 01 — Entity Graph & Schema](/specs/01-entity-graph/)
- [Sub-spec 02 — VC Data Model](/specs/02-vc-data-model/)
- [Sub-spec 03 — DID Methods & Identifiers](/specs/03-did-methods/)
- [Sub-spec 04 — OpenID Federation](/specs/04-openid-federation/)
- [Sub-spec 06 — Key Management](/specs/06-key-management/)
- [Sub-spec 07 — State Assembly](/specs/07-state-assembly/)
- [Sub-spec 14 — Credential Revocation](/specs/14-credential-revocation/)

---


