---
title: "15 — Conformance Testing"
description: "PDTF 2.0 conformance levels, test vectors, and interop protocols."
---

# 15 Conformance Testing

**Version:** 0.8 (Draft)
**Date:** 30 December 2026
**Author:** Ed Molyneux

**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

**Changes in v0.8:** The federation tests in §2.3 cover authority by instrument ([04 §6](/specs/04-openid-federation/)).

**Changes in v0.7:** Consultation questions are cited by identifier (for example Q-CREDENTIAL-FORMAT) rather than by number.

**Changes in v0.6:** §3 no longer names reference implementations in languages that do not exist; the reference libraries are TypeScript (13 §2).

**Changes in v0.5:** Level 1 checks the access policy, and evidence where it is required; Level 2 checks composition against the access policy, including `recipients`.

**Changes in v0.4:** Level 2 records every credential that loses a conflict in the provenance. Once `vc+jwt` vectors are published, a Level 1 claim requires them.

**Changes in v0.3:** Test vectors name the requirements they exercise, by identifier (new §2.2; test categories move to §2.3). Links are written repository-relative.

This specification defines how a software package proves it correctly implements PDTF 2.0. Conformance is established by verifying output against the official test vectors and participating in interop testing.

## 1. Conformance Levels

Implementations can claim conformance at different levels depending on their scope.

### Level 1: Credential Verification
The minimum implementation needed by a consumer (e.g. a lender portal or conveyancing CMS) to trust a single PDTF credential.

To claim Level 1, an implementation MUST correctly process all Level 1 test vectors, which cover:
- Credential format validation, including the single `PdtfAccessPolicy` `termsOfUse` entry, and `evidence` wherever the issuer is not the source of the claims ([02 §6.1, §7.1](/specs/02-vc-data-model/))
- DID resolution (`did:key` and `did:web`)
- Signature verification for the securing mechanism stated in [02 §2.4](/specs/02-vc-data-model/): `vc+jwt` (issuer JWS, `typ` and `cty` checks, `kid` resolution against `assertionMethod`), and holder binding through a `vp+jwt` presentation with `cnf`, nonce and audience
- Context and schema integrity: `@context` and `credentialSchema` checked against the approved, digest-pinned set ([02 §10](/specs/02-vc-data-model/))
- Status list resolution and entry checking for the mechanism stated in [14 §1](/specs/14-credential-revocation/): Bitstring Status List
- OpenID Federation trust resolution and Trust Mark `delegation` authorisation checks

:::caution[Provisional: consultation Q-CREDENTIAL-FORMAT]
The securing and status mechanisms are provisional ([02 §2.4](/specs/02-vc-data-model/), consultation Q-CREDENTIAL-FORMAT), so the Level 1 vectors follow them. Issuers MUST issue `vc+jwt`; Data Integrity (`eddsa-jcs-2022`) MAY be added alongside ([02 §9.1](/specs/02-vc-data-model/)). The current reference libraries implement only Data Integrity, with Bitstring Status List. The suite carries vectors for both securing forms, tagged `representation: "vc+jwt"` or `representation: "data-integrity"`. Until `vc+jwt` vectors are published, an implementation MAY claim Level 1 against the Data Integrity vectors, provided it states which representation it was tested with. Once they are, a Level 1 claim requires the `vc+jwt` vectors.
:::

### Level 2: Entity State Assembly
Required for systems that compose the entity graph and manage transaction state.

To claim Level 2, an implementation MUST pass Level 1, plus all Level 2 test vectors covering:
- Deep merge semantics
- Schema-driven dependency pruning (e.g. stripping stale branches when discriminators change)
- Overlapping credentials across multiple issuers
- Conflict recording: every credential that loses a conflict is retained in the provenance ([07 §7.5](/specs/07-state-assembly/))
- Access policy: a requester's view is composed only from credentials it may see, including `recipients`, and each path carries its access policy in the provenance ([02 §7.5, §7.7](/specs/02-vc-data-model/), [07 §4.5](/specs/07-state-assembly/))

### Level 3: Dual-State Extraction
Required for platforms that bridge PDTF 2.0 verifiable credentials to legacy PDTF v1/v3 JSON structures.

To claim Level 3, an implementation MUST pass Level 2, plus all Level 3 test vectors covering:
- `composeV3StateFromGraph` generation
- Mapping array elements back to legacy structures
- Handling `v4` entity collection semantics (e.g. ID-keyed objects to lists)

## 2. Test Vectors

The official test suite is hosted in the `property-data-standards-co/conformance` repository. 

Test vectors are provided as static JSON fixtures. Implementations SHOULD download these fixtures during their CI test runs and verify that their libraries produce the expected pass/fail output for each.

### 2.1 Vector Structure

Each test category contains a `manifest.json` describing the test cases:

```json
{
  "category": "vc-verification",
  "tests": [
    {
      "id": "vc-valid-epc",
      "description": "A valid EPC credential secured as vc+jwt (EdDSA)",
      "input": "fixtures/valid/epc-1.vc-jwt",
      "representation": "vc+jwt",
      "expect": "pass"
    },
    {
      "id": "vc-invalid-signature",
      "description": "An EPC credential where the subject data has been tampered with after signing",
      "input": "fixtures/invalid/tampered-epc-1.vc-jwt",
      "representation": "vc+jwt",
      "expect": "fail",
      "failReason": "signature_mismatch"
    }
  ]
}
```

A test names the requirements it exercises in an optional `requirements` array:

```json
{
  "id": "vc-missing-status",
  "description": "A credential with no credentialStatus",
  "input": "fixtures/invalid/no-status-epc-1.vc-jwt",
  "representation": "vc+jwt",
  "expect": "fail",
  "failReason": "missing_credential_status",
  "requirements": ["REQ-02-1a2b3c4d"]
}
```

### 2.2 Requirement Identifiers

Every sentence of the specification that carries a requirement keyword (MUST, SHOULD, MAY and their negatives) has an identifier of the form `REQ-{sub-spec}-{eight hex digits}`. The identifiers are listed, with the sub-spec, section and text of each requirement, in the specification's registry, which is generated from the specification text. The constraints on the entity graph have identifiers of their own, `C1` onwards ([16 §7](/specs/16-framework-ontology/)), and are listed in the same registry.

The eight digits are derived from the wording of the requirement. An identifier therefore survives a requirement being moved or renumbered, and changes when the requirement is reworded. That is deliberate: a test that cites an identifier no longer in the registry is a test whose requirement has changed, and it is reviewed. The identifier in the example above is illustrative.

A requirement that no test cites is untested, and the suite reports coverage as the share of MUST and MUST NOT requirements cited by at least one test.

### 2.3 Test Categories

1. **VC Verification:** Valid VCs, tampered subjects, wrong `typ` or `cty`, unapproved or digest-mismatched contexts, invalid or replayed holder presentations, invalid dates, missing required fields.
2. **DID Resolution:** Valid `did:key` derivations, valid `did:web` documents, incorrect `assertionMethod` arrays, key format errors.
3. **Status Lists:** Active credentials, revoked credentials, suspended credentials, out-of-bounds indices, unsigned or wrongly-signed status lists.
4. **Federation Trust Resolution:** A response to an instrument the Trust Mark names, to one it does not name, and to another edition of one it names; one issuer at different trust levels for two instruments; a proxy whose evidence names another source; a person's response to an instrument only a source can issue. On the transitional route, uncovered paths and wildcard matching (e.g. `Title:/registerExtract/*`).
5. **State Assembly:** Pruning tests (e.g. changing `heatingType` to "None" and ensuring `centralHeatingDetails` is stripped).

## 3. Interoperability Protocol

Test vectors prove a library works in isolation. Interoperability testing proves that two independent implementations can exchange data.

If a vendor implements PDTF without the reference libraries, which are TypeScript only ([13 §2](/specs/13-reference-implementations/)), they MUST successfully complete an interop test with `@pdtf/core` before claiming full PDTF 2.0 support.

The interop protocol requires:
1. Vendor implementation issues and signs a VC.
2. Reference implementation successfully verifies the VC, including signature and status list checks.
3. Reference implementation issues and signs a VC.
4. Vendor implementation successfully verifies the VC, including signature and status list checks.

---

*This document is part of the PDTF 2.0 specification suite. For the complete list of sub-specs, see [00 — Architecture Overview](/specs/00-architecture-overview/).*
