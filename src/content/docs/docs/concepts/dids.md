---
title: "Decentralised Identifiers"
description: "DID methods and resolution in PDTF 2.0"
---

PDTF 2.0 uses **decentralised identifiers (DIDs)** to give issuers, people, organisations, and transactions stable, verifiable identities. This replaces opaque platform-specific IDs with identifiers that can be resolved and checked independently.

## Why DIDs matter in PDTF

A Verifiable Credential is only useful if you can answer two questions:

1. **Who issued this?**
2. **How do I verify their key?**

DIDs solve that problem. They let a verifier resolve the issuer's public key and, where needed, discover service endpoints.

PDTF also uses **URNs** for non-actor entities such as properties and titles.

## The DID methods PDTF uses

PDTF 2.0 deliberately uses only two DID methods.

### `did:key`

Used for:

- people who hold their own key, in a wallet they control

`did:key` is self-contained. The public key is encoded directly into the DID, so it can be resolved with no network call.

Example:

```text
did:key:z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK
```

It suits self-custody because it needs no hosting. It is not the default for people: when an account provider holds a person's key, a `did:key` would hide who holds it.

### `did:web`

Used for:

- people and organisations whose account provider hosts their DID and holds their key (the default)
- self-hosted organisations
- transactions
- trusted adapters

`did:web` resolves through HTTPS and can publish richer DID documents with service endpoints.

Examples:

```text
did:web:platform.example.com:people:4f7a2c91
did:web:platform.example.com:orgs:a81f03b7
did:web:smithandjones.co.uk
did:web:platform.example.com:transactions:abc123
did:web:adapters.propdata.org.uk:hmlr
```

This method is used where discoverability matters, and where a verifier needs to see who holds a key.

A person's own statements, such as BASPI answers or an offer, are issued under the person's DID. The account provider hosts the DID under its domain, holds the key and signs for the person; the DID document names the provider as `controller`, and the last path segment is opaque, carrying no personal data. Verifiers trace the DID to the provider through the `hosted_dids` prefixes on its `account-provider` trust mark ([04 §5.4](/specs/04-openid-federation/#54-hosted-dids)). This is provisional; see [02 §3.2.1](/specs/02-vc-data-model/#321-issuer-of-a-persons-assertion).

## URNs for subjects

Not everything needs a DID. Properties and titles do not sign credentials, so PDTF identifies them with URNs:

```text
urn:pdtf:uprn:100023456789
urn:pdtf:titleNumber:DN123456
urn:pdtf:unregisteredTitle:f47ac10b-58cc-4372-a567-0e02b2c3d479
```

Relationship entities (SellerCapacity, Offer, Gift, Representation and TransactionRole) also use URNs, with a generated UUID v4, for example `urn:pdtf:capacity:7c9e6679-7425-40de-944b-e07fc1f90ae7`.

## DID documents

A DID document tells a verifier:

- which keys are valid
- what those keys may be used for
- which services are available

A transaction DID document typically exposes endpoints like:

- a `PdtfTransactionEndpoint`
- an `McpEndpoint`

An adapter DID document can expose:

- a `VcIssuanceEndpoint`
- a revocation status endpoint

Example transaction DID shape:

```json
{
  "id": "did:web:platform.example.com:transactions:abc123",
  "service": [
    {
      "type": "PdtfTransactionEndpoint",
      "serviceEndpoint": "https://api.platform.example.com/v2/transactions/abc123"
    },
    {
      "type": "McpEndpoint",
      "serviceEndpoint": "https://api.platform.example.com/mcp/transactions/abc123"
    }
  ]
}
```

## Resolution model

- **`did:key`**: resolve locally, no HTTP required
- **`did:web`**: fetch the DID document over HTTPS

For `did:web`, the domain becomes part of the trust boundary. That is also how PDTF separates environments such as local, staging, and production.

## Why this matters

DIDs are how PDTF moves from platform trust to cryptographic trust. A verifier can inspect the issuer identifier, resolve the key, validate the signature, and then check the issuer's authority through [OpenID Federation](/docs/concepts/openid-federation/).

That means identity is no longer implicit in the API hostname or database row. It is explicit, portable, and verifiable, which is exactly what a federated property-data ecosystem needs.
