---
title: Governance
description: "Proposed governance arrangements for PDTF2: accreditation, conformance, change control and dispute resolution."
---

## Introduction

This page describes how PDTF2 could be governed: how its trust infrastructure would be operated, how participants would be accredited, how software would be tested, how the standard changes, and how bad actors would be removed.

These arrangements are proposed. No government body, regulator or industry body has adopted them, and who should govern the framework in the long term has not been decided. The sections below describe how the design is meant to work, not a scheme already in operation.

## The Federated Smart Data Model

The Department for Business and Trade (DBT) [Smart Data](https://www.gov.uk/government/consultations/smart-data-putting-consumers-in-control-of-their-data-and-enabling-innovation) programme sets out a federated model for data sharing. Each sector would have an **Implementation Entity** responsible for its trust infrastructure, accreditation and conformance, working to cross-sector principles set by a future **Smart Data Coordination Entity (SDCE)**.

No Implementation Entity has been designated for property. PDTF2 is a technical specification that such an entity could choose to use, and is intended to be compatible with the model. How closely it should align is open for consultation ([Q-SMART-DATA](/consultation/#q-smart-data)).

The design uses a **Trust Anchor**, identified as `https://propdata.org.uk`. In Phase 1 it is an interim, project-led Trust Anchor run by a single operator. Who should operate it in the long term is also open for consultation ([Q-TRUST-ANCHOR](/consultation/#q-trust-anchor); [Sub-spec 04 §3](/specs/04-openid-federation/#3-trust-anchor)). The Trust Anchor is the root of an [OpenID Federation](https://openid.net/specs/openid-federation-1_0.html) hierarchy that:

- Publishes the federation's entity configuration and signing keys
- Issues Trust Marks to accredited participants
- Maintains the trust chain that lets a verifier check who may issue what

OpenID Federation allows one trust anchor to sit beneath another, so the hierarchy could be placed under a sector or cross-sector body if one is established.

## Accreditation (Trust Marks)

Under the proposal, firms participating in the PDTF ecosystem, such as conveyancers, search providers, lenders and surveyor platforms, would be **accredited** as Authorised Third-party Providers (ATPs).

Accreditation is implemented through **OpenID Federation Trust Marks**. A Trust Mark is a signed credential issued by the Trust Anchor that attests a participant meets the framework's requirements. Trust Marks _are_ the technical implementation of ATP accreditation — there is no separate administrative process.

To receive a Trust Mark, a participant must:

1. **Register** as a Subordinate Entity under the Trust Anchor's federation hierarchy.
2. **Pass conformance testing** against the relevant sub-specifications (see below).
3. **Demonstrate regulatory standing** — e.g. SRA/CLC registration for conveyancers, appropriate FCA authorisation for lenders.
4. **Maintain compliance** — Trust Marks are time-limited and subject to renewal and revocation.

Trust Marks are machine-readable. Any participant in the federation can verify another participant's accreditation status in real time by resolving their Trust Mark against the Trust Anchor.

## Conformance & Compliance

Software that implements PDTF protocols must pass conformance testing before its operator can be accredited.

[Sub-spec 15](/specs/15-conformance-testing/) defines it. A system conforms in a role, such as Verifier, Issuer, Composer, Account provider, Orchestrator or Repository, and only in the roles it claims. The suite uses four kinds of test:

- **Fixed examples**, with known answers and no network.
- **Live exchanges**, in which the suite plays every other party and misbehaves on purpose.
- **A whole invented sale**, checking at each step what every party can and cannot see.
- **Pairs**, in which two systems built independently exchange with each other. No named product or library is required.

The suite is being written. Nobody can claim a role until its tests are published.

Conformance is not a one-time gate. The test suite is versioned alongside the specifications, and participants must re-certify when breaking changes are introduced.

## Change Control & Standards

PDTF specifications and schemas are developed in the open on GitHub under the [`property-data-standards-co`](https://github.com/property-data-standards-co) organisation.

### How changes are made

1. **Issue** — raise an issue describing the problem or proposal.
2. **Pull request** — open a PR with the smallest coherent change.
3. **Review** — review focuses on interoperability, clarity, and backwards compatibility.
4. **Merge** — update spec text and examples so implementers are not guessing.

### Industry consultation

Material changes to trust architecture, credential formats, or accreditation requirements are subject to industry consultation. This includes:

- Changes to the Trust Anchor's federation policies
- New or modified Trust Mark definitions
- Breaking changes to credential schemas
- Changes to conformance test requirements

Consultation is conducted through GitHub discussions, with a minimum comment period before adoption.

### Versioning

Specifications are versioned. Breaking changes are rare and explicitly called out with migration guidance. Schemas follow semantic versioning and are published to npm as `@pdtf/schemas`.

## Dispute Resolution & Revocation

Trust requires the ability to remove bad actors quickly and transparently.

### Credential revocation

All Verifiable Credentials issued within the PDTF ecosystem include a `credentialStatus` field referencing a **Bitstring Status List** (W3C). This allows any verifier to check whether a specific credential has been revoked without contacting the issuer directly.

Revocation is immediate and cryptographically verifiable.

### Trust Mark revocation

If an accredited participant breaches the framework's requirements — through non-compliance, regulatory action, or misconduct — their Trust Mark is revoked at the Trust Anchor. This:

- Immediately removes their ATP status from the federation
- Causes all real-time Trust Mark verification checks to fail
- Is logged with a rationale and timestamp for audit purposes

### Dispute process

1. **Report** — any participant can raise a concern via the governance issue tracker.
2. **Investigation** — the framework operator reviews the complaint against accreditation criteria and conformance requirements.
3. **Action** — outcomes range from remediation plans to immediate Trust Mark revocation, depending on severity.
4. **Appeal** — revoked participants may appeal through a documented review process.

Emergency removals (e.g. fraud, data breach) bypass the standard timeline and take effect immediately, with documentation following.
