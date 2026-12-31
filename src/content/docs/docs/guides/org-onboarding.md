---
title: "Organisation Onboarding"
description: "Onboard your organisation as a PDTF2 participant"
---

Organisation onboarding in PDTF2 is about establishing a stable cryptographic identity for your organisation (a DID), then getting your organisation recognised for specific claim types through OpenID Federation. (Earlier drafts used a Trusted Issuer Registry; federation replaced it, see [04 §1.1](/specs/04-openid-federation/#11-why-openid-federation).)

## What you need to participate

At minimum you need:

- An organisation DID (`did:web`, hosted by your account provider or at your own domain).
- A signing key (Ed25519) listed in the DID document. Where your account provider hosts your DID, it holds the key.
- A plan for key storage and rotation (dev can be local, production should be KMS-backed).

## Choose an organisation DID method

PDTF supports two patterns:

- Provider-managed: your account provider hosts a `did:web` for you under its own domain, such as `did:web:platform.example.com:orgs:a81f03b7`, and holds the key. Simplest operationally; nothing for you to host.
- Self-hosted: publish your own DID document over HTTPS at `https://{your-domain}/.well-known/did.json`.

If you operate a public service (adapter, platform, validation service), `did:web` is typically the best fit because it is resolvable and can advertise service endpoints.

## Join the federation

Being able to sign a credential proves identity, not authority.

To be treated as *authoritative* for a given claim, your organisation needs a Trust Mark from the PDTF Trust Anchor (`https://propdata.org.uk`). For issuers this is `pdtf-verified-issuer`, whose `delegation.authorised_instruments` names the instruments you may issue, such as the energy performance certificate ([04 §6.1](/specs/04-openid-federation/#61-authorisation-by-instrument)). A source with no instrument yet can be authorised by entity:path instead. Account providers hold `account-provider` and regulated conveyancing firms hold `regulated-conveyancer`. The catalogue is provisional, pending consultation [Q-TRUST-MARKS](/consultation/#q-trust-marks) ([04 §5](/specs/04-openid-federation/#5-trust-marks)).

Operationally, you apply to the Trust Anchor operator (in Phase 1, the platform operator as interim, project-led Trust Anchor; long-term governance is consultation [Q-TRUST-ANCHOR](/consultation/#q-trust-anchor)). Once it issues your Subordinate Entity Statement and Trust Mark, publish your Entity Configuration at `/.well-known/openid-federation` with `authority_hints` pointing to the Trust Anchor. Verifiers then resolve trust for your responses to those instruments. Trust Marks are short-lived and re-issued before expiry ([04 §10.2](/specs/04-openid-federation/#102-accreditation-process)).

## Validate your setup

Before issuing anything, do a quick end-to-end check:

1. Resolve your DID (for `did:web`, confirm `/.well-known/did.json` is reachable over HTTPS).
2. Confirm your signing key appears under `assertionMethod`.
3. Issue a test credential and verify it locally using `@pdtf/core`.
4. Check federation trust resolution for the exact paths you assert.
5. Add a revocation status entry and ensure your signed status list is reachable. Use a Bitstring Status List `credentialStatus` entry, the spec's provisional mechanism ([14 §1](/specs/14-credential-revocation/#1-purpose), consultation [Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format)).

## Next steps

- If you are building an adapter, follow the adapter guide and keep credentials sparse, path-scoped, and backed by clear evidence.
- If you are a platform, plan for transaction `did:web` lifecycle and long-lived org key management.
