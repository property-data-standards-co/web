---
title: "15 — Conformance Testing"
description: "PDTF 2.0 conformance by role, the refusal reasons, the kinds of test, and how the suite is run."
---

# 15 Conformance Testing

**Version:** 0.9 (Draft)
**Date:** 2 January 2027
**Author:** Ed Molyneux

**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

**Changes in v0.9:** Rewritten. Conformance is claimed by role (§1) in place of three levels, which covered verifying and composing credentials but not issuing, serving or ordering them. One list of refusal reasons (§3). Four kinds of test (§4), how the suite is run (§5), and how every requirement is accounted for (§6). An implementation no longer has to pass a test against one named library. Test categories for authorisation by path are withdrawn.

**Changes in v0.8:** The federation tests cover authority by instrument ([04 §6](/specs/04-openid-federation/)).

**Changes in v0.7:** Consultation questions are cited by identifier (for example Q-CREDENTIAL-FORMAT) rather than by number.

**Changes in v0.3:** Test vectors name the requirements they exercise, by identifier.

This sub-spec says what it means for a system to conform to PDTF 2.0, and how that is shown. Its aim is that a person or a software agent implementing a role, with this specification and the published schemas, can run one command and know whether they have finished.

The suite is being written. Nothing can be claimed against a role until its tests are published.

## 1. Roles

A system conforms in one or more roles, and only in the roles it claims. They follow the ecosystem roles of [00 §6.6](/specs/00-architecture-overview/) and the operations of [11 §3](/specs/11-api-design/), and add the two that any of those may need: verifying and composing.

| Role | Shows that it | Main sources |
|---|---|---|
| **Verifier** | Accepts a good credential, and refuses one that is altered, out of date, revoked or issued without authority, with the reason | [02](/specs/02-vc-data-model/), [03](/specs/03-did-methods/), [04](/specs/04-openid-federation/), [14](/specs/14-credential-revocation/) |
| **Issuer** | Issues credentials any Verifier accepts, for each instrument it offers, and can revoke them | [02](/specs/02-vc-data-model/), [04 §6](/specs/04-openid-federation/), [14](/specs/14-credential-revocation/) |
| **Composer** | Produces the same state from the same credentials whatever order they arrive in, with the source of every fact | [07](/specs/07-state-assembly/) |
| **API client** | Proves who it is, orders, reads, keeps up with changes, and stops when its access ends | [11](/specs/11-api-design/) |
| **Account provider** | Hosts DIDs for people and firms, and signs for them only when they act | [03](/specs/03-did-methods/), [04 §5.4](/specs/04-openid-federation/), [06](/specs/06-key-management/) |
| **Orchestrator** | Runs a transaction, accepts every valid deposit, and shows each party what it may see and no more | [11](/specs/11-api-design/) |
| **Repository** | Holds credentials about subjects, and answers for them | [03 §6.5](/specs/03-did-methods/), [11](/specs/11-api-design/) |

- An Issuer, a Composer, an Orchestrator and a Repository each rely on verification, so they also conform as Verifiers. An Issuer verifies status lists and its own output, and may do so with a Verifier it did not write.
- An Issuer's claim names its instruments. Passing for one shows nothing about another.
- Producing version 1 and version 3 state ([07 §5](/specs/07-state-assembly/)) is an optional addition to the Composer role.

A claim states the role, the version of the suite and the date, for example: *passed suite 0.1 as Verifier, 2 January 2027*. What a claim entitles an organisation to, and who may check one, is for the framework's governance and is not decided here.

## 2. What a Verifier Is Tested On

The mechanisms are those stated in their owning sub-specs: `vc+jwt` ([02 §2.4, §9](/specs/02-vc-data-model/)), `did:web` and `did:key` ([03 §7](/specs/03-did-methods/)), Bitstring Status List ([14](/specs/14-credential-revocation/)), and a trust chain ending in a Trust Mark that names the credential's instrument ([04 §6.1, §7](/specs/04-openid-federation/)).

:::caution[Provisional: consultation Q-CREDENTIAL-FORMAT]
The securing and status mechanisms are provisional ([02 §2.4](/specs/02-vc-data-model/), consultation Q-CREDENTIAL-FORMAT), so the tests follow them. The suite tests the required form, `vc+jwt`, in both `EdDSA` and `ES256`. Data Integrity is an optional addition and a role can be claimed without it.
:::

The Verifier tests so far cover data credentials, each a response to an instrument from an issuer with a Trust Mark. Relationship credentials, and statements signed by a person ([04 §6.5](/specs/04-openid-federation/)), are not covered yet, so a pass says nothing about them.

Each refusal test starts from a credential that would be accepted and introduces one fault. The good credential is tested too, so a Verifier that refuses everything fails.

## 3. Refusal Reasons

A Verifier that refuses a credential MUST give at least one reason from this list. It is the only list: other sub-specs refer to it. A system MAY add its own detail beside the reason.

| Reason | The credential is refused because |
|---|---|
| `malformed` | It is not a JWS whose payload is a JSON credential document, a property every credential needs is missing or wrongly formed ([02 §2](/specs/02-vc-data-model/)), or a registered claim contradicts the property it repeats ([02 §9](/specs/02-vc-data-model/)) |
| `unsupported_format` | `typ`, `cty` or `alg` is not one PDTF permits ([02 §9](/specs/02-vc-data-model/)) |
| `issuer_unresolvable` | The issuer's DID document cannot be fetched or is not valid, or its `id` is not the issuer ([03 §7.4](/specs/03-did-methods/)) |
| `issuer_deactivated` | The issuer's DID is deactivated ([03 §7.4](/specs/03-did-methods/)) |
| `key_not_authorised` | `kid` names a key that is not the issuer's, is not listed under `assertionMethod`, or is not one the Trust Anchor's statement pins ([02 §9](/specs/02-vc-data-model/), [04 §7.2](/specs/04-openid-federation/)) |
| `signature_invalid` | The signature does not verify, or `alg` does not match the type of the key named ([03 §5.1.2](/specs/03-did-methods/)) |
| `context_not_recognised` | `@context` lacks a required entry, has the required entries out of order, or names a context the verifier does not hold ([02 §10.1](/specs/02-vc-data-model/)) |
| `digest_mismatch` | A digest in `relatedResource` does not match the resource ([02 §2.2](/specs/02-vc-data-model/)) |
| `schema_not_recognised` | `credentialSchema` names no schema the verifier holds, or a Property, Title or Person credential names one that is not an instrument's ([04 §6](/specs/04-openid-federation/)) |
| `subject_invalid` | `credentialSubject` does not conform to the schema, or its `id` or the credential's `type` does not match the instrument's main entity ([02 §4.4](/specs/02-vc-data-model/)) |
| `policy_invalid` | `termsOfUse` is missing, repeated or contradicts itself ([02 §7](/specs/02-vc-data-model/)) |
| `evidence_missing` | Evidence is required and absent, or does not show the source the Trust Mark names ([02 §6.1](/specs/02-vc-data-model/), [04 §8.2](/specs/04-openid-federation/)) |
| `not_yet_valid` | `validFrom` is in the future |
| `expired` | `validUntil` has passed |
| `status_missing` | It has no `credentialStatus` entry for revocation, or an entry of another type, without an HTTPS address or whose index is not a string of digits ([14 §3](/specs/14-credential-revocation/)) |
| `status_unavailable` | The status list cannot be fetched, and no cached copy may be used ([14 §13](/specs/14-credential-revocation/)) |
| `status_list_invalid` | The status list fails its own checks: signer, signature, purpose, address, size, encoding or dates, or the credential's index lies outside it ([14 §4, §13](/specs/14-credential-revocation/)) |
| `revoked` | Its revocation bit is set |
| `suspended` | Its suspension bit is set and its revocation bit is not |
| `issuer_not_trusted` | No valid trust chain or Trust Mark links the issuer to the Trust Anchor ([04 §7](/specs/04-openid-federation/)) |
| `instrument_not_authorised` | The issuer's Trust Mark does not name the credential's instrument ([04 §6.1](/specs/04-openid-federation/)) |
| `presentation_invalid` | The presentation around it has the wrong form, token type, signer, `nonce` or `aud` ([02 §9](/specs/02-vc-data-model/)) |

Each row covers what the sub-spec it cites requires, and a required property with its own row (`@context`, `termsOfUse`, `credentialStatus`) takes that row's reason and not `malformed`. A missing `credentialSubject.id` is `subject_invalid`, a missing `credentialSchema` is `malformed`, and a missing `kid` is `key_not_authorised`.

Where a credential has several faults, any one of their reasons is a correct answer, because the order of checks is not prescribed. A test introduces one fault, so it can require the reason.

## 4. Kinds of Test

| Kind | How it works | Suits |
|---|---|---|
| **Fixed example** | Files with a known answer, which need no network | Verifier, Composer, and the form of what an Issuer produces |
| **Live exchange** | The suite plays every other party, calls the system and is called by it, and misbehaves on purpose | API client, Account provider, Orchestrator, Repository |
| **Whole sale** | One invented sale from opening to registration. At each step, what every party can and cannot see is checked | Orchestrator, and any system claiming several roles |
| **Pair** | Two independently built systems exchange with each other | Every role |

Refusals come first within each kind. An implementation that accepts what it should is easy to mistake for a correct one.

Passing the first three shows that a system agrees with the suite. Only a pair shows that two systems built without contact agree with each other, which is what interoperation means. A pair test needs no particular counterparty: an implementation MUST NOT be required to pass one against a named product or library.

## 5. Running the Suite

The suite is run by role, and each run gives the same form of report.

1. **Offline roles connect by a small program.** It reads one JSON request on each line of standard input and writes one JSON answer on each line of standard output, so an implementation in any language can be tested. The request carries everything the system would otherwise fetch, and the time it is to treat as now.
2. **Services connect by their real address.** They are set to trust the suite's own test Trust Anchor.
3. **Data is made for each run.** Keys, names, identifiers and values are made from a seed, which the report states, so that a run can be repeated. A result that someone else is to rely on uses a seed the implementer has not seen.
4. **Every failure names its requirement.** The report gives the test, the requirement's identifier and text, what was expected and what was received.
5. **The run succeeds only when every required test for the role passes.** A test that was skipped has not passed. A failed test of a SHOULD is reported as a warning.

Every key and every person in the suite is invented. Its keys are published and MUST NOT be trusted outside a test.

**The suite is tested as well.** It is run against an implementation believed correct, which must pass, and against the same implementation with each check removed in turn, each of which must fail. A check whose removal goes unnoticed has no test.

**The specification governs.** A test that contradicts it is an error in the test. A test in dispute is set aside, and reported as set aside, until that is settled.

## 6. Accounting for Requirements

Every sentence of the specification that carries a requirement keyword (MUST, SHOULD, MAY and their negatives) has an identifier of the form `REQ-{sub-spec}-{eight hex digits}`. The identifiers are listed, with the sub-spec, section and text of each requirement, in the specification's registry, which is generated from the specification text. The constraints on the entity graph have identifiers of their own, `C1` onwards ([16 §7](/specs/16-framework-ontology/)), and are listed in the same registry.

The eight digits are derived from the wording of the requirement. An identifier therefore survives a requirement being moved or renumbered, and changes when the requirement is reworded. That is deliberate: a test that cites an identifier no longer in the registry is a test whose requirement has changed, and it is reviewed.

Each test names the requirements it exercises. Each MUST and MUST NOT that no test names is listed with the reason, which is one of:

| Reason | Meaning |
|---|---|
| Planned | It can be tested, and the test is not written yet |
| Not observable | It governs practice that a test cannot see, such as how a key is stored, and is shown by declaration or audit |
| Repeats | It restates another requirement, which the entry names |
| About the suite | It is a rule for this sub-spec or its tests |

The suite's own build fails if a requirement is neither tested nor listed, so the specification cannot gain a rule that conformance silently ignores.

---

*This document is part of the PDTF 2.0 specification suite. For the complete list of sub-specs, see [00 — Architecture Overview](/specs/00-architecture-overview/).*
