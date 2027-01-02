---
title: "Federation Schema"
description: "Reference for OpenID Federation entity statements and Property Trust Mark JWT formats used in PDTF"
---

This page documents the JWT formats for **entity statements** and **Property Trust Marks** as used in the PDTF federation. These follow the [OpenID Federation 1.0](https://openid.net/specs/openid-federation-1_0.html) specification with PDTF-specific trust mark definitions.

## Entity statement JWT

Every federation participant publishes a self-signed entity statement at `{entity_url}/.well-known/openid-federation`. The Trust Anchor also publishes **subordinate statements** for each entity it trusts.

### Header

```json
{
  "alg": "EdDSA",
  "kid": "key-1",
  "typ": "entity-statement+jwt"
}
```

### Payload (self-signed)

```json
{
  "iss": "https://adapters.propdata.org.uk/hmlr",
  "sub": "https://adapters.propdata.org.uk/hmlr",
  "iat": 1776038400,
  "exp": 1776124800,
  "jwks": {
    "keys": [
      {
        "kty": "OKP",
        "crv": "Ed25519",
        "kid": "key-1",
        "x": "base64url-encoded-public-key",
        "use": "sig"
      }
    ]
  },
  "authority_hints": [
    "https://propdata.org.uk"
  ],
  "metadata": {
    "federation_entity": {
      "organization_name": "PDTF HMLR Adapter",
      "homepage_uri": "https://platform.example.com",
      "contacts": ["trust@propdata.org.uk"]
    },
    "openid_credential_issuer": {
      "credential_endpoint": "https://adapters.propdata.org.uk/hmlr/credentials",
      "credential_configurations_supported": {}
    }
  },
  "trust_marks": [
    {
      "trust_mark_type": "https://propdata.org.uk/trust-marks/pdtf-verified-issuer",
      "trust_mark": "eyJhbGciOiJFZERTQSIs..."
    }
  ]
}
```

### Payload fields

| Field | Type | Required | Description |
|---|---|---|---|
| `iss` | string | ✓ | Issuer — the entity itself (self-signed) or the superior (subordinate statement) |
| `sub` | string | ✓ | Subject — the entity being described |
| `iat` | number | ✓ | Issued-at timestamp (Unix seconds) |
| `exp` | number | ✓ | Expiration timestamp |
| `jwks` | object | ✓ | The entity's public keys (JWK Set) |
| `authority_hints` | string[] | ✓* | URLs of superior entities. Required for non-anchor entities |
| `metadata` | object | ✓ | Entity metadata (see below) |
| `trust_marks` | array | — | Trust marks held by this entity |
| `constraints` | object | — | Policy constraints on subordinates (anchor only) |

### Subordinate statement

The Trust Anchor publishes subordinate statements at its fetch endpoint, `https://propdata.org.uk/federation/fetch?sub={entity_url}` (advertised as `federation_fetch_endpoint`):

```json
{
  "iss": "https://propdata.org.uk",
  "sub": "https://adapters.propdata.org.uk/hmlr",
  "iat": 1776038400,
  "exp": 1776124800,
  "jwks": {
    "keys": [{ "..." : "..." }]
  },
  "metadata_policy": {
    "openid_credential_issuer": {
      "credential_endpoint": { "value": "https://adapters.propdata.org.uk/hmlr/credentials" }
    }
  }
}
```

The subordinate statement is signed by the **superior** (the Trust Anchor), not by the subject. This is what creates the trust chain.

## Metadata types

### `federation_entity`

General information about the organisation:

```json
{
  "organization_name": "PDTF HMLR Adapter",
  "homepage_uri": "https://platform.example.com",
  "contacts": ["trust@propdata.org.uk"],
  "logo_uri": "https://platform.example.com/logo.png",
  "policy_uri": "https://platform.example.com/trust-policy"
}
```

### `openid_credential_issuer`

Present only when the entity issues credentials into wallets via [OID4VCI](/docs/concepts/oid4vc/). An adapter that takes orders through the property API leaves it out:

```json
{
  "credential_endpoint": "https://adapters.propdata.org.uk/hmlr/credentials",
  "credential_configurations_supported": {
    "TitleCredential": {
      "format": "jwt_vc_json-ld",
      "credential_definition": {
        "@context": ["https://www.w3.org/ns/credentials/v2", "https://trust.propdata.org.uk/ns/pdtf/v2"],
        "type": ["VerifiableCredential", "TitleCredential"]
      },
      "cryptographic_binding_methods_supported": ["did:key", "did:web"]
    }
  }
}
```

`jwt_vc_json-ld` is the OID4VCI format for a JSON-LD credential secured as a JWT, the spec's provisional securing mechanism ([02 §2.4](/specs/02-vc-data-model/#24-credential-format--securing-mechanism), consultation [Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format)). The optional Data Integrity addition, which the current libraries implement, uses `ldp_vc` with the same `credential_definition`.

### `openid_relying_party`

Present when the entity requests credentials from wallets via OID4VP:

```json
{
  "redirect_uris": ["https://platform.example.com/callback"],
  "vp_formats": {
    "jwt_vc_json": { "alg_values": ["EdDSA", "ES256"] },
    "mso_mdoc": {
      "issuerauth_alg_values": [-7],
      "deviceauth_alg_values": [-7]
    }
  }
}
```

OpenID4VP 1.0 does not yet define a format identifier for a JSON-LD VCDM 2.0 credential secured as a JWT, so a PDTF profile note is needed, and the example uses `jwt_vc_json` as the closest existing identifier ([02 §13.4](/specs/02-vc-data-model/#134-credential-format--securing-mechanism)). The `mso_mdoc` entry shows a verifier that also accepts identity credentials in other formats, such as a mobile driving licence ([02 §15.2](/specs/02-vc-data-model/#152-credentials-in-other-formats)).

## Property Trust Mark JWT

Trust marks are signed JWTs issued by the Trust Anchor.

### Header

```json
{
  "alg": "EdDSA",
  "kid": "anchor-key-1",
  "typ": "trust-mark+jwt"
}
```

### Payload

```json
{
  "iss": "https://propdata.org.uk",
  "sub": "https://adapters.propdata.org.uk/hmlr",
  "trust_mark_type": "https://propdata.org.uk/trust-marks/pdtf-verified-issuer",
  "iat": 1776038400,
  "exp": 1776643200,
  "ref": "https://propdata.org.uk/trust-marks/pdtf-verified-issuer/policy",
  "pdtf_authority": {
    "authorised_instruments": [
      {
        "instrument": "https://trust.propdata.org.uk/schemas/instruments/titleRegister.json",
        "trust_level": "trusted_proxy",
        "proxy_for": "https://hmlr.gov.uk",
        "sources": ["landregistry.data.gov.uk"]
      }
    ]
  }
}
```

Trust marks have short lifetimes (days, not years) and are re-issued before expiry. The example uses seven days (`exp - iat = 604800`). An `account-provider` mark carries `pdtf_authority.trust_level: "account_provider"` with `identity_verification` and `hosted_dids` instead of `authorised_instruments` ([04 §5.2](/specs/04-openid-federation/#52-account-provider-structure)).

### Trust mark fields

| Field | Type | Required | Description |
|---|---|---|---|
| `iss` | string | ✓ | The Trust Anchor that issued this mark |
| `sub` | string | ✓ | The entity this mark is issued to |
| `trust_mark_type` | string | ✓ | Trust mark type URI |
| `iat` | number | ✓ | Issued-at timestamp |
| `exp` | number | ✓ | Expiration; short-lived (days), with live status from the status endpoint |
| `ref` | string | — | Reference URI for the trust mark policy |
| `pdtf_authority` | object | ✓* | PDTF extension; present on `pdtf-verified-issuer` and `account-provider` marks |
| `pdtf_authority.authorised_instruments` | object[] | ✓* | The instruments this entity may issue (`pdtf-verified-issuer`), one entry each |
| `authorised_instruments[].instrument` | string | ✓ | Identifier of one edition of one instrument; matched exactly, with no wildcards |
| `authorised_instruments[].trust_level` | string | ✓ | `root_issuer` or `trusted_proxy`, for this instrument |
| `authorised_instruments[].proxy_for` | string | — | Required for `trusted_proxy`, and only there: the entity identifier of the source |
| `authorised_instruments[].sources` | string[] | — | Hostnames at which that source's record is read. The credential's evidence `source` must equal one of them. Left out, the only one is the host of `proxy_for` |
| `pdtf_authority.trust_level` | string | ✓* | `account_provider` on an `account-provider` mark. |
| `pdtf_authority.identity_verification` | object | ✓* | Identity verification methods (`account-provider`) |
| `pdtf_authority.hosted_dids` | string[] | — | `did:web` prefixes under which the provider hosts people's and organisations' DIDs (`account-provider`, [04 §5.4](/specs/04-openid-federation/#54-hosted-dids)) |

### Trust mark types

:::note[Provisional]
The trust mark catalogue is stated in [04 §5](/specs/04-openid-federation/#5-trust-marks) and is provisional pending consultation [Q-TRUST-MARKS](/consultation/#q-trust-marks). Authority over kinds of data is expressed by the instruments named in `pdtf_authority.authorised_instruments` inside `pdtf-verified-issuer`, not by a mark per category.
:::

A type is always `{Trust Anchor}/trust-marks/{name}`. A test Trust Anchor defines the same names under its own identifier, and a verifier accepts only types under the Trust Anchor it has pinned.

| ID | Slug | Purpose |
|---|---|---|
| `https://propdata.org.uk/trust-marks/pdtf-verified-issuer` | `pdtf-verified-issuer` | Issue responses to the instruments it names (adapters, search and report providers, root issuers) |
| `https://propdata.org.uk/trust-marks/account-provider` | `account-provider` | Issue user/organisation DIDs |
| `https://propdata.org.uk/trust-marks/regulated-conveyancer` | `regulated-conveyancer` | SRA/CLC regulated conveyancing firm |

The earlier per-category marks (`title-data-provider`, `property-data-provider`, `search-provider`, `energy-data-provider`, `environmental-data-provider`) are withdrawn.

### Trust levels

Trust levels are canonical in [04 §8](/specs/04-openid-federation/#8-trust-levels).

| Level | Description |
|---|---|
| `root_issuer` | Primary authoritative source (e.g. HMLR for title data) |
| `trusted_proxy` | Authorised adapter fetching from a primary source API |
| `account_provider` | Platform issuing user or organisation identifiers |
| `assertion` | Credential level, not recorded in the federation: a credential issued under a person's DID |

`root_issuer` and `trusted_proxy` are recorded for each instrument a mark names, and `account_provider` for the mark as a whole. The reference composer's default conflict ordering is `root_issuer` > `trusted_proxy` > `account_provider` > `assertion`, then the later `validFrom` ([07 §7](/specs/07-state-assembly/#7-conflict-resolution)); PDTF does not prescribe it for relying parties.

## Trust chain resolution

A verifier resolves trust by:

1. Fetch the leaf entity statement from `{entity}/.well-known/openid-federation`. Where the identifier has a path, the path comes first: `https://adapters.propdata.org.uk/hmlr/.well-known/openid-federation`
2. For each entry in `authority_hints`, fetch the subordinate statement from the superior's `federation_fetch_endpoint` (for the Trust Anchor, `https://propdata.org.uk/federation/fetch?sub={entity}`, with the identifier percent-encoded)
3. Verify the subordinate statement signature against the superior's keys
4. Repeat up the chain until reaching a recognised Trust Anchor
5. The chain is valid if every signature checks out and the anchor is trusted

### Trust chain validation rules

- Maximum chain depth: 5 (configurable)
- Every statement must be within its `iat`/`exp` window
- The leaf entity's configuration must be signed by a key in the subordinate statement's `jwks`, and so must the credential. Compare the public key itself, not its `kid`
- Trust marks must be signed by an issuer listed for that mark in the Trust Anchor's `trust_mark_issuers`
- If trust resolution fails, the credential is excluded; there is no fallback trust level

## Trust mark status endpoint

A verifier must check the status of each trust mark it relies on, and ask again once the answer is an hour old ([04 §5.3](/specs/04-openid-federation/#53-trust-mark-revocation)). It sends the mark itself to the `federation_trust_mark_status_endpoint` of the entity that issued it:

```
POST /federation/trust_mark_status HTTP/1.1
Host: propdata.org.uk
Content-Type: application/x-www-form-urlencoded

trust_mark=eyJhbGciOiJFZERTQSIs...
```

The response is a signed JWT of type `trust-mark-status-response+jwt`:

```json
{
  "iss": "https://propdata.org.uk",
  "iat": 1776042000,
  "trust_mark": "eyJhbGciOiJFZERTQSIs...",
  "status": "active"
}
```

`status` is `active`, `expired`, `revoked` or `invalid`. Only `active` is accepted.

This shows a revocation without waiting for the trust mark to expire.
