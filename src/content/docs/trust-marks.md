---
title: "Property Trust Marks"
description: "The authorisation badges that declare what each organisation can do in the PDTF ecosystem"
---

**Property Trust Marks** are signed tokens issued by the PDTF Trust Anchor (`https://propdata.org.uk`) that declare what an organisation is authorised to do within the federation. They are the PDTF-specific application of the [OpenID Federation trust mark](https://openid.net/specs/openid-federation-1_0.html#name-trust-marks) mechanism.

:::note[Provisional catalogue]
The trust mark catalogue is defined once, in [Sub-spec 04 §5](/specs/04-openid-federation/#5-trust-marks). It is provisional pending consultation [Q-TRUST-MARKS](/consultation/#q-trust-marks), and this page summarises it. Earlier drafts listed a mark per data category (`title-data-provider`, `property-data-provider` and others). Those marks are withdrawn: authority over a kind of data is now the instruments named inside a `pdtf-verified-issuer` mark.
:::

## What trust marks do

A trust mark is a digital badge. When the Trust Anchor issues a trust mark to an adapter, it's saying: *"We've reviewed this organisation, and they are authorised to issue these specific types of property credentials."*

Without trust marks, anyone could stand up an endpoint, sign credentials, and claim to be a title data provider. Trust marks make authorisation **verifiable**. A relying party can cryptographically confirm that the badge was issued by the Trust Anchor and hasn't been revoked.

## Current Property Trust Marks

### `pdtf-verified-issuer`

**URI:** `https://propdata.org.uk/trust-marks/pdtf-verified-issuer`

Authorises the holder to issue PDTF credentials **for the instruments it names**. An **instrument** is one edition of a form, or one kind of certificate, register entry, search or report. What the holder may issue is set by the mark's `delegation.authorised_instruments`, so one mark type covers title registers, EPCs, searches and so on.

| Holder | Instrument | `trust_level` |
|--------|------------|---------------|
| PDTF HMLR Adapter | Title register | `trusted_proxy` (`proxy_for` HMLR) |
| PDTF EPC Adapter | Energy performance certificate | `trusted_proxy` (`proxy_for` MHCLG) |
| An environmental report provider | Its own environmental report | `root_issuer` |

These are illustrations: the title register and EPC instruments are in review, and no environmental report instrument has been written. Until a source has an instrument, its mark can list entity:path combinations in `delegation.authorised_paths` instead ([04 §6.6](/specs/04-openid-federation/#66-transitional-a-source-with-no-instrument-yet)).

---

### `account-provider`

**URI:** `https://propdata.org.uk/trust-marks/account-provider`

Authorises the holder to issue **user and organisation DIDs**, the identifiers that tie real people and companies to their roles in transactions.

Account providers verify identity at onboarding and manage the link between a person's real-world identity and their cryptographic DID. The mark carries `delegation.trust_level: "account_provider"`, the identity verification methods used, and, in `hosted_dids`, the prefixes under which it hosts the DIDs of the people and organisations it has verified. A verifier treats a DID as hosted by the provider when it falls under one of those prefixes and its DID document names the provider as `controller` ([04 §5.4](/specs/04-openid-federation/#54-hosted-dids)).

An account provider is also the issuer of the credentials that record its users' own statements, such as a seller's TA6 answers. This is the working assumption, stated in [Sub-spec 02 §3.2.1](/specs/02-vc-data-model/) and provisional under consultation [Q-CONSUMER-WALLET](/consultation/#q-consumer-wallet). Those credentials sit at the `assertion` trust level.

**Example holders:** platforms that manage accounts for people and firms, wallet providers.

---

### `regulated-conveyancer`

**URI:** `https://propdata.org.uk/trust-marks/regulated-conveyancer`

Marks the holder as a **conveyancing firm** regulated by the **SRA** (Solicitors Regulation Authority) or **CLC** (Council of Licensed Conveyancers). The Trust Anchor issues it in Phase 1. The SRA and CLC are listed as permitted issuers so that they can issue it directly later.

## Trust mark structure

Each trust mark is a signed JWT. The PDTF-specific `delegation` claim names each instrument the holder may issue, with its trust level and source:

```json
{
  "iss": "https://propdata.org.uk",
  "sub": "https://adapters.propdata.org.uk/epc",
  "id": "https://propdata.org.uk/trust-marks/pdtf-verified-issuer",
  "iat": 1776038400,
  "exp": 1776643200,
  "ref": "https://propdata.org.uk/trust-marks/pdtf-verified-issuer/policy",
  "delegation": {
    "authorised_instruments": [
      {
        "instrument": "https://trust.propdata.org.uk/schemas/instruments/energyPerformanceCertificate.json",
        "trust_level": "trusted_proxy",
        "proxy_for": "https://www.gov.uk/government/organisations/ministry-of-housing-communities-local-government"
      }
    ]
  }
}
```

Key points:
- **`delegation.authorised_instruments`** lists the instruments the holder may issue. Identifiers match exactly, with no wildcards, so a new edition needs its own entry. This is what makes trust **granular**, not all-or-nothing.
- **`trust_level`** is recorded for each instrument: `root_issuer` or `trusted_proxy`. One organisation can be the source of its own report and a proxy for a public register. An `account-provider` mark records `account_provider` for the mark as a whole. The taxonomy, including the credential-level `assertion`, is defined in [Sub-spec 04 §8](/specs/04-openid-federation/#8-trust-levels).
- **`proxy_for`** names the source whose record a proxy reproduces.
- **Short lifetimes.** Marks last days, not years: this example lasts seven days and is re-issued before it expires. The Trust Anchor's status endpoint gives faster revocation still.

## How trust marks are verified

1. Extract the trust mark JWT from the entity's federation statement
2. Verify the JWT signature against the Trust Anchor's public key
3. Check `exp` hasn't passed (or query the [trust mark status endpoint](/docs/reference/federation-schema/#trust-mark-status-endpoint))
4. Confirm that `delegation.authorised_instruments` names the instrument the credential responds to. If it does not, the whole credential is excluded. For a source with no instrument yet, confirm that `delegation.authorised_paths` covers the credential's paths. A credential recording a person's own statement, issued under the person's DID, is the exception: it is authorised by the person's relationship credential on the transaction, not by the trust mark ([04 §6.5](/specs/04-openid-federation/#65-authorisation-of-an-assertion)).

The library call below checks authority by path. The specification now authorises an issuer for named instruments, and keeps paths only for a source that has no instrument yet ([04 §6.6](/specs/04-openid-federation/#66-transitional-a-source-with-no-instrument-yet)). To check a response to an instrument, also confirm that the Trust Mark names that instrument ([04 §6.1](/specs/04-openid-federation/#61-authorisation-by-instrument)).

```typescript
import { FederationRegistryResolver } from '@pdtf/core';

const resolver = new FederationRegistryResolver({
  trustAnchors: ['https://propdata.org.uk'],
});

const result = await resolver.verifyIssuer({
  issuerUrl: 'https://adapters.propdata.org.uk/epc',
  credentialPaths: ['Property:/energyEfficiency/*'],
});

// result.trusted === true
// result.trustMarkId === 'https://propdata.org.uk/trust-marks/pdtf-verified-issuer'
// result.trustLevel === 'trusted_proxy'
```

## Getting a trust mark

To receive a Property Trust Mark, an organisation must:

1. **Register as a federation entity** — publish an entity statement at `/.well-known/openid-federation`
2. **Apply to the Trust Anchor** — submit a request specifying which trust mark and which instruments
3. **Pass review** — the Trust Anchor verifies the organisation's authority (e.g. regulatory status, API access agreements)
4. **Receive the signed trust mark** — the Trust Anchor issues a trust mark JWT and publishes a subordinate statement

In Phase 1 the Trust Anchor is an interim, project-led service run by the platform operator ([Sub-spec 04 §10.1](/specs/04-openid-federation/#10-governance)). Who operates it in the long term is open for consultation ([Q-TRUST-ANCHOR](/consultation/#q-trust-anchor)). The governance process for trust mark issuance is managed through the [property-data-standards-co](https://github.com/property-data-standards-co) GitHub organisation.
