---
title: Trust Architecture
description: How trust is established, verified, and evolved in PDTF2.
---

PDTF2 uses a federated trust model where the unit of trust is a **credential**, not the platform that served it.

A verifier answers three questions:

1. **Identity:** Who issued this credential? (DID resolution)
2. **Integrity:** Was it altered? (signature verification)
3. **Authority:** Is the issuer allowed to make this claim? (OpenID Federation authorisation: Trust Anchors, Entity Statements, and [Property Trust Marks](/trust-marks/) such as `pdtf-verified-issuer` and `regulated-conveyancer`)

## Signatures are not enough

Anyone can create a DID and sign JSON. A valid signature proves *who* signed, not whether they are authoritative.

Authority is established via the **OpenID Federation**, which grants trust by **instrument**: a Trust Mark names the certificates, register entries, searches or reports its holder may issue ([04 §6.1](/specs/04-openid-federation/#61-authorisation-by-instrument)). A source with no instrument yet can be authorised by entity:path instead.

## Trust roles

PDTF recognises four trust levels. The taxonomy is defined in [Sub-spec 04 §8](/specs/04-openid-federation/#8-trust-levels):

- `root_issuer`: the primary authoritative source
- `trusted_proxy`: an adapter that issues faithfully from a primary source
- `account_provider`: a platform trusted to issue or manage user identities
- `assertion`: a human stating something as true, recorded against their verified identity

The first three are **issuer** levels, recorded in the federation on the issuer's trust mark: `root_issuer` and `trusted_proxy` for each instrument the mark names, and `account_provider` for the mark as a whole. `assertion` is a **credential** level. It is read from the credential's issuer being a person's DID, not from the federation. When credentials at different levels conflict on the same fact, the order is `root_issuer` > `trusted_proxy` > `account_provider` > `assertion` ([07 §7.2](/specs/07-state-assembly/#72-trust-level-ordering)).

An assertion is the only level that is not independent confirmation. It is the right level for the large class of facts that no registry holds and only the occupier knows (the TA6 property information form is the canonical case). Its value comes from the binding: the statement is traceable to an identified individual and the liability that attaches to them, which a physically signed form is not. Credentials at this level are issued under the person's own DID, so that verifiers never mistake them for registry data. Under the current working assumption, that DID is hosted by the person's account provider, which holds the key and signs for them, and its DID document names the provider as `controller` ([02 §3.2.1](/specs/02-vc-data-model/), consultation [Q-CONSUMER-WALLET](/consultation/#q-consumer-wallet)).

## Three-phase evolution

PDTF expects trust to evolve:

1. Trusted proxies bootstrap the ecosystem.
2. More independently hosted adapters reduce centralisation.
3. Primary sources issue credentials directly when feasible.

The OpenID Federation is the mechanism that expresses this evolution over time.

## Visibility and conflicts

PDTF does not mandate a single conflict resolution policy across the ecosystem. It provides:

- clear issuer identity
- explicit authority scopes
- revocation checks
- every contributing credential, kept available for inspection

Consumers (lenders, conveyancers, agents) can choose how to surface or resolve conflicts. The reference composer's default is stated once, in [Sub-spec 07 §7](/specs/07-state-assembly/#7-conflict-resolution): higher trust level first, then the later `validFrom`. A composer conforming at Level 2 records every credential that loses a conflict in the provenance.

A person's own statement, such as a seller's answers about the property, is accepted because of the person's relationship to the transaction (their SellerCapacity, Offer or Gift credential), not because of anything the account provider's trust mark names ([Sub-spec 04 §6.5](/specs/04-openid-federation/#65-authorisation-of-an-assertion)).

## Where to go next

- Read the OpenID Federation spec for governance and caching rules.
- Read the VC data model and revocation specs for verification requirements.
