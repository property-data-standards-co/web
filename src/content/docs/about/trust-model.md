---
title: How trust works
description: The chain of trust in PDTF2 — issuers, credentials, verification, and revocation explained without jargon.
---

## Trust without trusting

In the current property market, trust is personal. You trust a document because you trust the person who sent it. You trust data because you trust the platform that displays it. If someone in the chain is wrong — or dishonest — the mistake flows downstream undetected.

PDTF2 replaces personal trust with *verifiable trust*. You don't need to trust anyone in the chain. You verify the data yourself.

This page explains how that works, step by step.

## The four parts of trust

### 1. The issuer signs the data

When an organisation produces property data — a title register, an EPC certificate, a local authority search — they wrap it in a Verifiable Credential and sign it with their private key. This is their digital equivalent of a wax seal on a letter: it proves the data came from them and hasn't been altered.

The signing happens automatically, as part of the organisation's systems. They don't need to do anything different — their software handles the cryptography.

### 2. The registry confirms authority

A valid signature tells you *who* issued the data. But how do you know they're *authorised* to issue it?

That's the job of the OpenID Federation (relying on Trust Anchors, Federation Entity Statements, and Property Trust Marks like `pdtf-verified-issuer` and `regulated-conveyancer`). It's a public list that records which organisations are authorised to issue which [instruments](/architecture/instruments/): which certificates, register entries, searches and reports.

Think of it like the SRA roll for solicitors or the FCA register for financial firms. You can check whether someone is on it, and what they're authorised to do.

The OpenID Federation answers a specific question: "Is this organisation allowed to issue this instrument?" If the answer is yes, the credential is considered trustworthy. If not, it should be treated with caution.

### 3. The verifier checks everything

When someone receives a property data credential — a conveyancer checking title data, a lender verifying an EPC — they run three checks:

1. **Signature check** — Does the digital signature match the data? Has anything been altered?
2. **Registry check** — Is the issuer authorised in the OpenID Federation for this instrument?
3. **Revocation check** — Has the credential been revoked since it was issued?

All three checks happen automatically, in milliseconds. No phone calls, no emails, no manual review. The verifier's software does the work.

If all three pass: the data is verified. Proceed with confidence.

If any check fails: the data should not be relied upon. The system flags exactly which check failed and why.

### 4. Revocation keeps data current

Property data changes. Properties are sold. EPCs expire. Search results become outdated. When data is no longer valid, the original issuer revokes the credential.

Revocation is public and checkable. The issuer updates a revocation list — a publicly accessible record of which credentials have been revoked. Anyone verifying a credential checks this list automatically.

This solves the stale data problem. You don't need to wonder whether a document is still current. You check the revocation status, and you know.

## The trust chain in practice

Here's how it works for a real example — a local authority search:

1. **Issuance.** The search provider conducts the search and issues a Verifiable Credential containing the results. The credential is signed with the search provider's private key.

2. **Registration.** The search provider is listed in the OpenID Federation as an authorised issuer of local authority search credentials. Their registration includes their digital identity and the specific instruments they can issue.

3. **Delivery.** The credential is delivered to the buyer's conveyancer — via whatever channel (email, API, portal). It doesn't matter how it arrives, because the credential proves itself.

4. **Verification.** The conveyancer's case management system automatically verifies the credential:
   - Signature: valid ✓
   - Registry: the issuer is authorised for this instrument ✓
   - Revocation: the credential has not been revoked ✓

5. **Reliance.** The conveyancer can rely on the search results with cryptographic confidence, not just professional trust.

6. **Later: revocation.** Six months later, the search results are out of date. The search provider revokes the credential. Anyone who tries to verify it going forward sees that it has been revoked and should not be relied upon.

## Trust levels

Not all issuers are equal. PDTF2 recognises four trust levels, defined in [Sub-spec 04 §8](/specs/04-openid-federation/#8-trust-levels):

| Level | Identifier | Description | Example |
|-------|------------|-------------|---------|
| **Root issuer** | `root_issuer` | The original source of the data | HM Land Registry, the EPC Register |
| **Trusted proxy** | `trusted_proxy` | An intermediary that issues on behalf of a root source | An adapter that re-signs data sourced from a root issuer |
| **Account provider** | `account_provider` | A platform accredited to verify people's identity and issue their DIDs | Platforms that manage accounts for people and firms |
| **Assertion** | `assertion` | A human stating something as true, bound to their verified identity | A seller answering the Law Society TA6 property information form |

What a regulated conveyancing firm is authorised to do comes from its `regulated-conveyancer` trust mark ([Property Trust Marks](/trust-marks/)), not from a separate trust level.

During the early adoption phase, most credentials will come from trusted proxies — organisations that source data from existing systems and wrap it in Verifiable Credentials. Over time, the goal is for root issuers (like HMLR) to issue credentials directly, removing the need for proxies.

### Assertions

Much of what a conveyancing transaction runs on is not a fact held by any registry. Whether the boiler has been serviced, whether there has been a dispute with a neighbour, whether the loft conversion had building regulations approval: the only source is the person who lives there. The legal process already relies on these statements. The TA6 is completed and signed by the seller, and the seller carries liability for what it says.

An assertion is potentially less reliable than data from a root issuer, because it rests on one person's knowledge and honesty. What makes it powerful is the binding. In PDTF2 the statement is recorded against the person's verified digital identity, so the assertion is traceable to a real, identified individual and the liability that attaches to them. That is as good as can be achieved for this class of fact, and it is better than today's practice: a physically signed form cannot be traced to a specific individual with any certainty, and a scanned signature can be anyone's.

Verifiers treat an assertion as exactly that. It is a signed, attributable statement, not independent confirmation, and the credential's evidence marks it as a user attestation so that nothing downstream mistakes it for registry data.

The current working assumption is that the credential is issued under the person's own identifier. By default their account provider hosts that identifier, holds the key and signs when the person acts. A person who holds their own key signs for themselves. That assumption is stated in [Sub-spec 02 §3.2.1](/specs/02-vc-data-model/) and is open for consultation ([Q-CONSUMER-WALLET](/consultation/#q-consumer-wallet)).

The OpenID Federation records the trust level of each **issuer**: root issuer, trusted proxy or account provider, held in the issuer's trust mark for each instrument it names. **Assertion** is not recorded there. It is read from each credential's evidence. Together they tell verifiers the provenance chain of every credential.

## What makes this different from today

| | Today | PDTF2 |
|---|---|---|
| **Trust basis** | Trust the intermediary | Verify the proof |
| **Verification** | Manual (phone, email, reputation) | Automatic (cryptographic) |
| **Staleness detection** | None (hope for the best) | Revocation checking |
| **Issuer authority** | Assumed from context | Checked against the registry |
| **Audit trail** | Scattered across email threads | Built into every credential |
| **Data portability** | Locked in transaction-specific packs | Travels with the property |

The fundamental shift is from *trusting people* to *verifying proofs*. The people are still there — conveyancers, search providers, registries — but their data now carries its own evidence.

## What trust does not cover

These checks show who made a statement, that they were entitled to, and that it still stands. They do not show what it **means**. That is the job of [instruments](/architecture/instruments/) and [published meanings](/architecture/meaning/).

[See the roadmap →](/about/roadmap/)
