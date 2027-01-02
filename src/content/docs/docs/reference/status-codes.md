---
title: "Status Codes"
description: "API status codes and error responses"
---

## Overview

Every credential issued within the PDTF2 ecosystem MUST carry a revocation reference. Credentials without one MUST be rejected.

The reference is a W3C Bitstring Status List `credentialStatus` entry, pointing to a status list credential signed by the issuer. This is the spec's provisional mechanism, and the one the current libraries implement.

:::note[Provisional]
The status mechanism is stated in [14 §1–2](/specs/14-credential-revocation/#2-w3c-bitstring-status-list) (consultation [Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format)). Credentials in other formats, such as SD-JWT VC or mdoc, carry their own format's status mechanism and are checked natively ([14 §1.1](/specs/14-credential-revocation/#11-status-of-credentials-in-other-formats)).
:::

This reference covers:

- Bitstring Status List structure and index allocation
- Status purposes (`revocation` and `suspension`)
- The verification algorithm
- URL patterns for status list endpoints
- Status state matrix
- Caching requirements

## Credential status field

Every PDTF credential MUST include:

```json
{
  "credentialStatus": {
    "id": "https://adapters.propdata.org.uk/status/epc/list-042#18293",
    "type": "BitstringStatusListEntry",
    "statusPurpose": "revocation",
    "statusListIndex": "18293",
    "statusListCredential": "https://adapters.propdata.org.uk/status/epc/list-042"
  }
}
```

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | URI | required | unique identifier for this status entry; `{statusListCredential}#{statusListIndex}` |
| `type` | string | required | MUST be `BitstringStatusListEntry` |
| `statusPurpose` | enum | required | `revocation` or `suspension` |
| `statusListIndex` | string | required | non-negative integer as string, bit position in the list |
| `statusListCredential` | URI | required | HTTPS URL of the status list VC |

A credential MAY include two `credentialStatus` entries — one for revocation, one for suspension — each referencing separate status lists. Every credential carries the revocation entry; see [Suspension guidance](#suspension-guidance) for which types also carry suspension.

## Status list credential

The status list is itself a Verifiable Credential, signed by the issuer and secured as `vc+jwt`. Status lists are always signed, never unsigned. The payload is:

```json
{
  "@context": ["https://www.w3.org/ns/credentials/v2"],
  "id": "https://adapters.propdata.org.uk/status/epc/list-042",
  "type": ["VerifiableCredential", "BitstringStatusListCredential"],
  "issuer": "did:web:adapters.propdata.org.uk:epc",
  "validFrom": "2026-03-24T12:00:00Z",
  "validUntil": "2026-03-25T12:00:00Z",
  "credentialSubject": {
    "id": "https://adapters.propdata.org.uk/status/epc/list-042#list",
    "type": "BitstringStatusList",
    "statusPurpose": "revocation",
    "encodedList": "uH4sIAAAAAAAA..."
  }
}
```

| Field | Requirement |
|---|---|
| `id` | MUST match the URL at which the status list is hosted |
| `type` | MUST include `BitstringStatusListCredential` |
| `issuer` | MUST match the `issuer` of the credentials this list covers, or be the account provider that hosts it ([Issuer matching](#issuer-matching)) |
| `credentialSubject.type` | MUST be `BitstringStatusList` |
| `credentialSubject.statusPurpose` | MUST match `statusPurpose` in referencing credentials |
| `credentialSubject.encodedList` | gzip-compressed bitstring in base64url without padding, with the multibase prefix `u` |
| minimum list size | 131,072 bits (16 KB uncompressed) |

## Encoding

```text
1. Start with a bitstring of at least 131,072 bits, all zeros
2. Set bit at each revoked credential's statusListIndex to 1
3. Compress using gzip
4. Base64url-encode the compressed bytes (no padding)
5. Put the multibase prefix "u" in front
→ encodedList value
```

**Decoding:**

```text
1. Check that encodedList begins with "u", and remove it
2. Base64url-decode the rest
3. Gzip-decompress
4. Read bit at statusListIndex, counting from the most significant bit of the first byte
```

## Index allocation

| Rule | Detail |
|---|---|
| Sequential allocation | indices are assigned in order from 0 up |
| Unique per list | each credential gets exactly one index |
| Never reused | once assigned, an index is never reassigned, even after revocation |
| Capacity | standard list holds 131,072 indices |
| Overflow | when full, create a new list and reset counter to 0 |

## Status purposes

| `statusPurpose` | Meaning | Reversible |
|---|---|---|
| `revocation` | permanent invalidation | no — bit is never unset |
| `suspension` | temporary hold | yes — bit may be unset to reinstate |

## State matrix

| Revocation bit | Suspension bit | State | Verifier action |
|---|---|---|---|
| 0 | 0 | **Active** | accept |
| 0 | 1 | **Suspended** | reject, temporary |
| 1 | 0 | **Revoked** | reject, permanent |
| 1 | 1 | **Revoked** | reject, permanent — revocation takes precedence |

## Verification algorithm

```text
For each credentialStatus entry in the credential:

  1. Resolve issuer DID → get signing key
  2. Fetch statusListCredential from the URL
     - use cached copy if within TTL
  3. Verify the status list credential's signature, and that it is within validUntil
     - status list issuer MUST match the credential issuer, or its host (below)
  4. Remove the "u", base64url-decode and gzip-decompress encodedList
  5. Read bit at statusListIndex
     - byteIndex = floor(index / 8)
     - bitIndex  = index % 8
     - bit = (bitstring[byteIndex] >> (7 - bitIndex)) & 1
  6. If bit == 1:
     - statusPurpose == "revocation" → credential is REVOKED
     - statusPurpose == "suspension" → credential is SUSPENDED

If any entry is revoked → reject
If any entry is suspended → reject (temporary: the credential may be reinstated, see [14 §8](/specs/14-credential-revocation/#8-suspension-vs-revocation))
If all entries are 0 → credential status is active
```

## Issuer matching

The status list credential's `issuer` MUST match the original credential's `issuer`. The one exception is an issuer whose DID is hosted by an account provider, such as a person's. The provider signs the list under its own DID, which must be the `controller` in the issuer's DID document. Any other mismatch is a hard failure ([14 §4](/specs/14-credential-revocation/#4-status-list-credential)).

```text
Credential issuer:    did:web:adapters.propdata.org.uk:epc
Status list issuer:   did:web:adapters.propdata.org.uk:epc   ✅ OK

Credential issuer:    did:web:adapters.propdata.org.uk:epc
Status list issuer:   did:web:evil.example.com              ❌ REJECT
```

## Hosting URL patterns

### Adapter-issued credentials

```
https://adapters.propdata.org.uk/status/{adapter}/{listId}
```

Examples:
```
https://adapters.propdata.org.uk/status/epc/list-001
https://adapters.propdata.org.uk/status/hmlr/list-001
https://adapters.propdata.org.uk/status/ea-flood/list-001
```

### Platform-issued credentials

```
https://platform.example.com/status/{category}/{listId}
```

Examples:
```
https://platform.example.com/status/ownership/list-001
https://platform.example.com/status/representation/list-001
https://platform.example.com/status/consent/list-001
```

## HTTP requirements for status endpoints

```http
HTTP/1.1 200 OK
Content-Type: application/vc+jwt
Cache-Control: public, max-age=300
ETag: "a1b2c3d4"
Access-Control-Allow-Origin: *
```

- MUST respond over HTTPS
- MUST include CORS headers
- SHOULD include `Cache-Control: public, max-age=300`
- SHOULD include `ETag` for conditional request support

## Revocation triggers by credential type

| Credential type | Revocation trigger |
|---|---|
| `SellerCapacityCredential` | title transfers on sale completion |
| `RepresentationCredential` | mandate withdrawn, conveyancer replaced, transaction completed or cancelled |
| `PropertyCredential` | underlying data superseded by new issue (e.g. new EPC) |
| `TransactionRoleCredential` | party no longer holds the role, transaction completed |
| `GiftCredential` | gift withdrawn or terms changed |
| `OfferCredential` | offer withdrawn or rejected |
| user identity credential | account disabled, suspended, or deleted |

## Suspension guidance

Working position ([14 §8](/specs/14-credential-revocation/#8-suspension-vs-revocation), provisional): every credential carries a revocation entry. Relationship credentials (SellerCapacity, Offer, Gift, Representation, TransactionRole) SHOULD also support suspension, and property data credentials MAY.

Suspension is appropriate for:

- pending fraud investigation
- temporary access hold during case review
- disputed ownership not yet resolved
- account under review but not confirmed disabled

Suspension is **not** appropriate for permanent invalidation — use revocation.

## Caching guidance

| Scenario | Recommended TTL |
|---|---|
| Normal status list fetch | `Cache-Control` from server (typically 5 min) |
| High-sensitivity credentials (ownership, representation) | shorter TTL recommended, e.g. 60s |
| On verification failure | bypass cache, re-fetch once |
| Origin unreachable: relationship credentials (SellerCapacity, Representation, Offer, Gift, TransactionRole) | fail |
| Origin unreachable: property-data credentials | rely on the last validated list for up to 24 hours, record that in the provenance, then fail ([14 §13](/specs/14-credential-revocation/#13-security-considerations)) |

Verifiers SHOULD store the ETag alongside each cached status list and use `If-None-Match` on subsequent requests.

## Batch revocation

When multiple credentials must be revoked simultaneously (e.g. on transaction completion):

1. Group credentials by status list.
2. For each affected list: set all target bits, re-encode, re-sign, publish.
3. Record all revocations atomically.

Batch revocation within a single list is atomic. Revocations spanning multiple lists are eventually consistent.

## Dual-purpose status example

```json
{
  "credentialStatus": [
    {
      "id": "https://adapters.propdata.org.uk/status/epc/rev/list-042#18293",
      "type": "BitstringStatusListEntry",
      "statusPurpose": "revocation",
      "statusListIndex": "18293",
      "statusListCredential": "https://adapters.propdata.org.uk/status/epc/rev/list-042"
    },
    {
      "id": "https://adapters.propdata.org.uk/status/epc/sus/list-042#18293",
      "type": "BitstringStatusListEntry",
      "statusPurpose": "suspension",
      "statusListIndex": "18293",
      "statusListCredential": "https://adapters.propdata.org.uk/status/epc/sus/list-042"
    }
  ]
}
```

Revocation and suspension lists are separate. Same index may be used in both.

## Status list rotation

When a list reaches capacity (131,072 indices allocated):

- create a new list with the next sequential list ID
- old list remains hosted and accepts revocation updates indefinitely
- new credentials are allocated from the new list
- status URLs are stable for the life of any credential that references them

List IDs are sequential and scoped per issuer and purpose:

```
list-001  (full)
list-002  (full)
list-003  (active)
```

## Implementation notes

- Index allocation MUST be atomic. Use a database-level transaction or atomic increment.
- Revocation bit flips MUST be atomic within a single list.
- The status list credential `id` MUST exactly match its hosting URL.
- Status lists MUST be accessible to any verifier over the public internet.
- Status lists should be served from CDN-backed infrastructure for availability and low latency.
