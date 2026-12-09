---
title: Identifiers
description: DID methods and URN schemes used to identify entities in the PDTF 2.0 graph.
---

PDTF 2.0 uses two identifier families:

- **DIDs** for actors that sign or act (people, organisations, transactions, adapters).
- **URNs** for subjects that are talked about (UPRNs, title numbers, relationship entities, and credential IDs).

This split makes it clear which identifiers must resolve to keys and endpoints, and which are stable subject references.

## DIDs (actors)

PDTF uses:

- `did:web` for **persons**, hosted by their account provider, which holds the key and signs the person's statements under the person's DID; `did:key` for a person holding their own key. Under the current working assumption, credentials recording what a person asserts are issued under that DID ([02 §3.2.1](/specs/02-vc-data-model/), consultation [Q-CONSUMER-WALLET](/consultation/#q-consumer-wallet)).
- `did:web` for **organisations**, under the account provider's domain (provider-managed) or the firm's own (self-hosted).
- `did:web` for **transactions** and most **public services**, because they need discoverable HTTPS endpoints.

A DID’s DID document binds signatures to keys. In practice, verifiers check that the signing key is listed under `assertionMethod`: the JWS `kid` under `vc+jwt`, or `proof.verificationMethod` under the optional Data Integrity addition.

## URNs (subjects)

PDTF uses `urn:pdtf:*` identifiers for the entity graph and credentials, for example:

- `urn:pdtf:uprn:{uprn}` for properties
- `urn:pdtf:titleNumber:{number}` for registered titles
- `urn:pdtf:unregisteredTitle:{id}` for unregistered titles
- `urn:pdtf:capacity:{id}` / `urn:pdtf:offer:{id}` / `urn:pdtf:gift:{id}` / `urn:pdtf:representation:{id}` / `urn:pdtf:role:{id}` for relationship credentials
- `urn:pdtf:vc:{uuid}` for credential IDs, which every credential MUST carry ([00 §14.1 Q3.3](/specs/00-architecture-overview/), [02 §2.2](/specs/02-vc-data-model/))

URNs identify the subject of a claim. They do not resolve to DID documents.

## Why this matters

- Verifiers can distinguish *who is speaking* (DID) from *what they are speaking about* (URN).
- Credentials remain meaningful even when delivered out-of-band.
- Relationship entities become first-class objects with clean revocation semantics.

## Where to go next

- See the DID methods spec for `did:key` and `did:web` rules.
- See the URN scheme reference for exact formats and validation guidance.
