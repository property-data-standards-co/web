---
title: "07 State Assembly"
description: "PDTF 2.0 specification document."
---


**Version:** 0.15 (Draft)
**Date:** 2 January 2027
**Author:** Ed Molyneux
**Status:** Draft
**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

**Changes in v0.15:** §7.1 names the default conflict policy `pdtf-default-1`, so that a composer can say which policy it used and a test can check it. §7.3 fixes the last tie-break. §7.4 shows authority settled for a whole response before any conflict.

**Changes in v0.14:** Composition starts from the facts that instrument responses state, and the entity-shaped route is withdrawn ([19 §2](/specs/19-instruments/)). §3.1 shows instrument responses, §4.1 derives facts before grouping, and §4.2 and Appendix B show the facts at their paths and not as credentials. §3.5 covers facts stated in any publisher's terms. The example property moves to an address in England, because the specification covers England and Wales.

**Changes in v0.13:** In Appendix B the person issues the credential that carries their own details ([02 §3.10](/specs/02-vc-data-model/)).

**Changes in v0.12:** §3.3 check 4 and §7.4 follow [04 §6](/specs/04-openid-federation/): an instrument response is accepted or excluded whole by whether its issuer is authorised for that instrument, and path-by-path checking is left for sources with no instrument yet. A fact from a compiled response is never above `assertion`. Joint buyers share one offer, stated by a credential from each.

**Changes in v0.11:** §3.6 gains rule 8 (provisional): where a seller has no capacity credential yet, the capacity they state on a form is shown as a declared capacity, marked unproven. §3.3 check 4 refers to it.

**Changes in v0.10:** New §3.6 (provisional, consultation Q-GROUNDING) states how an instrument response ([02 §4.4](/specs/02-vc-data-model/)) is composed: its facts are derived through the grounding and composed, and the response is kept whole. The §3.3 trust check covers authorisation by instrument.

**Changes in v0.9:** §4.5 provenance records each path's capture date and, given an acceptance policy, whether it is within the window (14 §16.4).

**Changes in v0.8:** Consultation questions are cited by identifier (for example Q-CREDENTIAL-FORMAT) rather than by number.

**Changes in v0.7:** The §3.3 pre-filter gains its fifth check, the requester's access policy, so composition is per requester as §4.5 requires.

**Changes in v0.6:** A credential's `assertion` level follows from its issuer being a person's DID, not from `UserAttestation` evidence (§3.2, §7.2–7.3). §3.4 no longer infers Organisation from `did:web`. The VC 2 example is issued under the seller's hosted DID.

**Changes in v0.5:** §4.5: each path in the composed state carries the contributing credential's access policy; a requester's view is composed only from credentials it may see; and anyone passing composed state on applies each path's policy.

**Changes in v0.4:** §7 states the conflict default as the reference composer's, not a protocol rule. §3.3 excludes claims outside a credential's authorisation and authorises assertions by relationship (04 §6.5). Status unavailability has a bounded grace (14 §13). D5 is decided (§6.9, §6.10), and pruned paths are recorded in the provenance. §8.3 aligns legacy output with the migration decision in 00.

**Changes in v0.3:** Examples corrected to validate against the v4 entity schemas: the Transaction `status` value is `active`, and `titleExtents` is a string, as the Title schema defines it. No normative change.

---

## 1. Purpose

State assembly is the process of compositing individual Verifiable Credentials into a coherent, complete transaction state object. It is the reverse of entity decomposition: where [Sub-spec 01](/specs/01-entity-graph/) defines how a monolithic transaction is *decomposed* into entities and credentials, this spec defines how those credentials are *recomposed* into usable state.

This is the central read-path operation in PDTF 2.0. Every consumer of transaction data — the diligence engine, the conveyancing UI, the MCP API, the v3 backward-compatible endpoints — depends on state assembly to turn a bag of signed credentials into a structured object they can query.

### 1.1 Why Three Composers?

PDTF has three distinct data formats that must coexist during migration:

| Format | Shape | Input | Consumers |
|--------|-------|-------|-----------|
| **v1/v3 claims** | Flat `combined.json` | `pathKey:value` verified claims | Existing DE, existing API, all current consumers |
| **v3 from graph** | Flat `combined.json` (identical output) | Entity graph VCs | Same consumers, new input pipeline |
| **v4 entity-based** | ID-keyed entity maps | Entity graph VCs | New internal handlers, future API |

The three composition functions produce these three formats. During migration, they run in parallel to validate correctness before any cutover.

### 1.2 Key Decisions

| Decision | Reference | Status |
|----------|-----------|--------|
| Dual state assembly (v3 + v4 composers) | D10 | ✅ Confirmed |
| ID-keyed collections in v4 | D15 | ✅ Confirmed |
| Sparse objects + dependency pruning | D5 | ✅ Decided ([02 §5.7](/specs/02-vc-data-model/)) |

---

## 2. The Three Composition Functions

### 2.1 `composeStateFromClaims` (Existing — v1/v3)

The current production composer. Takes pathKey:value verified claims and assembles them into a flat `combined.json` state using REPLACE semantics.

**Signature:**
```typescript
function composeStateFromClaims(
  claims: VerifiedClaim[]
): CombinedStateV3
```

**Semantics:**
- Each claim has a `claimPath` (e.g. `/propertyPack/heating/heatingSystem/heatingType`) and a `claimValue`
- Claims are applied in order (sorted by timestamp)
- Later claims REPLACE earlier claims at the same path — no merging, no pruning
- The output is the familiar v3 `combined.json` shape

**No changes.** This function continues to power all existing v3 endpoints. It is the baseline against which `composeV3StateFromGraph` is validated.

**Known limitation:** REPLACE semantics leave stale dependent data. If `heatingType` changes from "Central heating" to "None", the `centralHeatingDetails` object still exists in the composed state because no claim explicitly removed it. Consumers must be aware of schema discriminators to interpret correctly. This is the core motivation for dependency pruning in v2.

### 2.2 `composeV4StateFromGraph` (New — Entity-Based)

The new primary composer. Takes entity graph VCs and produces v4 entity-based state with ID-keyed maps, sparse object merging, and dependency pruning.

**Signature:**
```typescript
function composeV4StateFromGraph(
  credentials: VerifiableCredential[],
  schemas: EntitySchemaMap,
  options?: CompositionOptions
): ComposedStateV4
```

**Semantics:**
- Credentials are grouped by `credentialSubject.id` (entity identifier)
- Within each entity, credentials are sorted by `validFrom`; conflicting paths are resolved by trust level and then recency (§7)
- `credentialSubject` sparse objects are deep-merged
- A schema-aware dependency pruning pass removes stale dependent data
- The output is the v4 shape: ID-keyed maps of entities (see §4)

**This is the target state.** All new internal consumers should migrate to v4 state.

### 2.3 `composeV3StateFromGraph` (New — Backward Compatible)

The bridge composer. Takes entity graph VCs, composes v4 state internally, then transforms it back to v3 `combined.json` shape.

**Signature:**
```typescript
function composeV3StateFromGraph(
  credentials: VerifiableCredential[],
  schemas: EntitySchemaMap,
  options?: CompositionOptions
): CombinedStateV3
```

**Semantics:**
- Internally calls `composeV4StateFromGraph` to produce v4 state
- Applies collection conversion rules (§10) to flatten ID-keyed maps back to arrays
- Reassigns fields that moved between entities (§5.4)
- Output MUST be identical to `composeStateFromClaims` for the same underlying data

**This is the validation bridge.** During Phase 2 migration, both `composeStateFromClaims` and `composeV3StateFromGraph` run in parallel. Their outputs are diffed. Any discrepancy is a bug.

---

## 3. Entity Graph Input

### 3.1 What the Composer Receives

The composer's input is a set of Verifiable Credentials associated with a transaction. Each VC targets a specific entity via `credentialSubject.id`. Those that carry data about a property, a title or a person are responses to instruments ([02 §4.4](/specs/02-vc-data-model/)). Abbreviated to the parts that matter here:

```json
[
  {
    "type": ["VerifiableCredential", "PropertyCredential"],
    "issuer": "did:web:adapters.propdata.org.uk:epc",
    "validFrom": "2026-03-20T10:00:00Z",
    "credentialSchema": {
      "id": "https://trust.propdata.org.uk/schemas/instruments/energyPerformanceCertificate/response/1.json",
      "type": "JsonSchema"
    },
    "credentialSubject": {
      "id": "urn:pdtf:uprn:100023456789",
      "ratings": { "currentEnergyRating": "C", "currentEnergyEfficiency": 72 }
    }
  },
  {
    "type": ["VerifiableCredential", "PropertyCredential"],
    "issuer": "did:web:platform.example.com:people:4f7a2c91",
    "validFrom": "2026-03-21T14:30:00Z",
    "credentialSchema": {
      "id": "https://trust.propdata.org.uk/schemas/instruments/ta6ed6/response/1.json",
      "type": "JsonSchema"
    },
    "credentialSubject": {
      "id": "urn:pdtf:uprn:100023456789",
      "environmentalMatters": { "flooding": { "hasBeenFlooded": "No" } }
    }
  },
  {
    "type": ["VerifiableCredential", "TitleCredential"],
    "issuer": "did:web:adapters.propdata.org.uk:hmlr",
    "validFrom": "2026-03-19T08:00:00Z",
    "credentialSchema": {
      "id": "https://trust.propdata.org.uk/schemas/instruments/titleRegister/response/1.json",
      "type": "JsonSchema"
    },
    "credentialSubject": {
      "id": "urn:pdtf:titleNumber:AB12345",
      "title": { "classOfTitle": "Absolute Freehold" }
    }
  }
]
```

### 3.2 Credential Properties Relevant to Assembly

| Property | Role in Assembly |
|----------|-----------------|
| `credentialSubject.id` | Groups credential to entity — the entity identifier (DID or URN) |
| `credentialSchema` | Names the instrument, and so the grounding that turns answers into facts (§3.6) |
| `credentialSubject.*` | The answers the facts are derived from, or, for a credential that answers no instrument, the sparse data to merge |
| `issuer` | Determines trust level via OpenID Federation trust resolution (§7) |
| `validFrom` | Temporal ordering — the later wins a conflict between credentials at the same trust level (§7.3) |
| `type` | Entity type classification (PropertyCredential, TitleCredential, etc.) |
| `credentialStatus` | Revocation check: revoked credentials are excluded from assembly. Mechanism per [14 §2–3](/specs/14-credential-revocation/) |
| Securing mechanism (JWS envelope; optionally also a Data Integrity `proof`) | Signature verification: invalid signatures are excluded ([02 §2.4](/specs/02-vc-data-model/)) |
| `evidence` | How the issuer obtained claims it did not originate ([02 §6.1](/specs/02-vc-data-model/)). It does not set the trust level: a credential issued under a person's DID is at the `assertion` level whatever its evidence ([04 §8.4](/specs/04-openid-federation/)) |

### 3.3 Pre-Assembly Filtering

Before composition begins, credentials are filtered:

1. **Signature verification** — invalid signatures are rejected
2. **Revocation check** — revoked credentials are excluded (status list, [14 §9](/specs/14-credential-revocation/)). A credential whose status cannot be checked is handled as 14 §13 specifies: fail-closed for relationship credentials, and a bounded grace period on a cached status list for property data
3. **Expiry check** — credentials past `validUntil` are excluded
4. **OpenID Federation trust resolution** — the issuer must be authorised for what the credential carries. An instrument response is authorised by a Trust Mark that names its instrument ([04 §6.1](/specs/04-openid-federation/)), and is otherwise excluded whole. A `PropertyCredential`, `TitleCredential` or `PersonCredential` that answers no instrument is excluded ([04 §6.6](/specs/04-openid-federation/)). An `assertion`-level credential is authorised instead by the attesting person's relationship to the subject ([04 §6.5](/specs/04-openid-federation/)); a form response that fails only for want of a capacity credential is handled by §3.6 rule 8
5. **Access policy** — credentials the requester may not see under their `termsOfUse` are excluded ([02 §7.5](/specs/02-vc-data-model/), including `recipients`, 02 §7.7). This is the step that makes composition per requester (§4.5): it runs before composition, never as a filter on composed state

Only credentials passing all five checks enter the composition pipeline.

### 3.4 Entity Type Resolution

The composer must determine which entity type each credential targets. This is resolved from:

1. **`credentialSubject.id` prefix** — URN scheme reveals entity type:
   - `urn:pdtf:uprn:*` → Property
   - `urn:pdtf:titleNumber:*` / `urn:pdtf:unregisteredTitle:*` → Title
   - `urn:pdtf:capacity:*` → SellerCapacity
   - `urn:pdtf:offer:*` → Offer
   - `urn:pdtf:gift:*` → Gift
   - `urn:pdtf:representation:*` → Representation
   - `urn:pdtf:role:*` → TransactionRole
   - `did:key:*` → Person
   - `did:web:*` (not a transaction DID) → Person or Organisation, told apart by the `type` array (step 2). Account providers host both under their own domain ([02 §3.2.1](/specs/02-vc-data-model/)); the `people` and `orgs` path segments in the examples are a convention, not a rule a composer may rely on

2. **`type` array** — provides additional confirmation:
   - `PropertyCredential` → Property
   - `TitleCredential` → Title
   - `PersonCredential` → Person
   - `TransactionCredential` → Transaction
   - etc.

3. **Transaction DID** — credentials targeting `did:web:platform.example.com:transactions:*` are Transaction credentials

### 3.5 Composing Grounded Facts

:::caution[Provisional: consultation Q-GROUNDING]
This section covers what the composer does with a fact once it has one. How a response becomes facts is in §3.6.
:::

A fact is a term, a value and the entity it is about. The instrument it came from may have been published by anyone, and the term may be one the composer has accepted or one it has never met ([19 §7.3](/specs/19-instruments/)).

1. **Resolve the term.** Each answer's term is read from the published grounding of its instrument ([02 §10.4](/specs/02-vc-data-model/), [19 §6](/specs/19-instruments/)). Terms the composer does not hold are fetched from their publisher.
2. **A term bound to a PDTF path, or an exact or close match to one:** the value is written at that path, with any value mapping applied, and composes with the other facts there under the ordinary rules (§4, §7).
3. **No PDTF equivalent:** the fact is kept, not dropped, in a `_grounded` sidecar on the entity, keyed by term identifier, alongside `_provenance` (§4.5). It does not enter the v3 recomposition, because v3 has nowhere to put it.
4. **Broad or related match only:** the fact goes to the sidecar. A broader term is never written into a narrower PDTF path, because that would assert more than the issuer did. Where the publisher has declared an entailment to an accepted term, and the composer accepts that publisher's entailments, the entailed fact is composed as well and marked as entailed.
5. **Provenance** records the instrument, the term and the grounding release for every value, so that it can be traced back to the answer the issuer signed.

A match or an entailment is its publisher's claim. The composer applies one only where it has accepted the term or the publisher, and never on its own judgement ([19 §7.3](/specs/19-instruments/)).

Composition depends on a grounding release, and a mapping can be corrected ([19 §8.3](/specs/19-instruments/)). Composed state therefore records the release it used, and cached state is invalidated when the release changes (§11.3).

### 3.6 Instrument Responses

:::caution[Provisional: consultation Q-GROUNDING]
What an instrument response is, and the rules for issuing one, are stated in [02 §4.4](/specs/02-vc-data-model/). This section covers only what the composer does with one.
:::

1. **Check it as one thing.** The response is validated against its instrument's schema, its type and `credentialSubject.id` against the instrument's main entity, and its issuer against [04 §6.1 or §6.5](/specs/04-openid-federation/). A response that fails is excluded whole, apart from the declaration rule 8 allows.
2. **Combine the responses one issuer has given.** Each response stands alone, so a form saved a section at a time arrives as several. From one issuer, responses to the same instrument about the same main entity are one answered form: in order of issue, each section a later response covers replaces that section, whole, so an answer the later one omits is gone. Responses about different entities, such as two titles, stay apart. So do those of different issuers.
3. **Derive its facts.** Each grounded answer gives facts about the entity its role names, which need not be the credential's subject. The composer identifies any other entity from the transaction: the sale is the Transaction, and the seller is the issuer's own SellerCapacity on it. Where more than one entity could be meant, none is chosen (rule 6). An answer the grounding does not map gives none.
4. **Compose the facts** as §3.5 rules 2 to 4 state: a fact whose term is bound to a PDTF path is written there, on the entity it is about, and any other goes to the `_grounded` sidecar. Facts then compete with one another under the ordinary rules (§7), whichever instruments they came from. A fact is never written to a path whose meaning is narrower than the fact's.
5. **Keep the response.** The composer keeps each combined response whole in an `_instruments` sidecar on the subject entity, keyed by instrument identifier, each a list because there can be several. A reader that needs the form or certificate as it was completed, including its free text, reads it there.
6. **Facts with no identified entity** stay with their response. They are not joined to another source's facts until the entity is identified.
7. **Provenance** records, for each value derived this way, the credential, the instrument, the question and the grounding release.
8. **Declared capacity.** Where a response is excluded only because its issuer, a person on the Transaction's roster, has never held a SellerCapacity on it, the composer MAY read one thing from it: the capacity that person says they sell in, and since when. It goes in a `_declaredCapacities` sidecar on the Transaction, keyed by the person's DID, with `"status": "unproven"` and the provenance of rule 7.
   - It is never written to a SellerCapacity entity, gives no `Seller` role, access or authority to state anything else, and does not enter the v3 recomposition.
   - Once the person holds a valid SellerCapacityCredential, the sidecar entry is dropped. If the credential states a different capacity from the one declared, the difference is raised as a conflict (§7.6).
   - A capacity credential that has been revoked or suspended, or whose status cannot be checked, is not a missing one. No declaration is read in its place.

Access is decided for the response as a whole before any of this (§3.3, check 5), and each derived fact carries the response's access policy onto whichever entity it lands on (§4.5).

---

## 4. V4 State Assembly (`composeV4StateFromGraph`)

This is the core algorithm. It takes a filtered set of VCs and produces an ID-keyed entity state.

### 4.1 Algorithm Overview

```
Input: VerifiableCredential[]
Output: ComposedStateV4

0. Turn each instrument response into facts, and write each fact to its path
   on the entity it is about (§3.5, §3.6). Every response now gives one sparse
   object per entity. A credential that answers no instrument is one already
1. Group the sparse objects by entity
2. For each entity group:
   a. Sort credentials by validFrom (ascending — latest applied last)
   b. Resolve each credential's trust level (04 §8)
   c. For conflicting paths: apply conflict resolution (§7)
   d. Deep-merge the sparse objects (in sorted order)
   e. Apply dependency pruning against entity schema (§6)
   f. Record provenance (which VC contributed which paths)
3. Assemble entity groups into ID-keyed maps by entity type
4. Return composed v4 state
```

### 4.2 Step-by-Step Example

Consider a Property entity (`urn:pdtf:uprn:100023456789`) with three VCs arriving over time. Step 0 has been done: each block shows the **facts** a response gave, at their paths on the entity, with the issuer and date of the credential they came from. None of the blocks is a credential.

**VC 1 — EPC adapter (trusted proxy), issued 2026-03-18:**
```json
{
  "issuer": "did:web:adapters.propdata.org.uk:epc",
  "validFrom": "2026-03-18T10:00:00Z",
  "facts": {
    "id": "urn:pdtf:uprn:100023456789",
    "energyEfficiency": {
      "certificate": {
        "certificateNumber": "1234-5678-9012-3456-7890",
        "currentEnergyRating": "D",
        "currentEnergyEfficiency": 58,
        "potentialEnergyRating": "C",
        "potentialEnergyEfficiency": 75,
        "lodgementDate": "2023-06-15"
      }
    }
  }
}
```

**VC 2 — Seller assertion, issued under the seller's hosted DID, 2026-03-20** (issuer per [02 §3.2.1](/specs/02-vc-data-model/); provisional, consultation Q-CONSUMER-WALLET):
```json
{
  "issuer": "did:web:platform.example.com:people:4f7a2c91",
  "validFrom": "2026-03-20T14:30:00Z",
  "evidence": [{ "type": "UserAttestation", "source": "did:web:platform.example.com:people:4f7a2c91", "method": "Form completed online" }],
  "facts": {
    "id": "urn:pdtf:uprn:100023456789",
    "heating": {
      "heatingSystem": {
        "heatingType": "Central heating",
        "centralHeatingDetails": {
          "fuelType": "Mains gas",
          "boilerAge": "3-6 years old"
        }
      }
    },
    "address": {
      "line1": "42 Oak Lane",
      "town": "Ludlow",
      "postcode": "SY8 1AA"
    }
  }
}
```

**VC 3 — Updated EPC (trusted proxy), issued 2026-03-22:**
```json
{
  "issuer": "did:web:adapters.propdata.org.uk:epc",
  "validFrom": "2026-03-22T09:00:00Z",
  "facts": {
    "id": "urn:pdtf:uprn:100023456789",
    "energyEfficiency": {
      "certificate": {
        "certificateNumber": "9876-5432-1098-7654-3210",
        "currentEnergyRating": "C",
        "currentEnergyEfficiency": 72,
        "potentialEnergyRating": "B",
        "potentialEnergyEfficiency": 84,
        "lodgementDate": "2026-03-21"
      }
    }
  }
}
```

**Assembly process:**

**Step 1 — Group by entity ID:**
All three target `urn:pdtf:uprn:100023456789` → one entity group.

**Step 2a — Sort by validFrom:**
VC 1 (2026-03-18) → VC 2 (2026-03-20) → VC 3 (2026-03-22)

**Step 2b — Resolve trust levels:**
- VC 1: `adapters.propdata.org.uk:epc` → OpenID Federation trust resolution → `trusted_proxy` for the energy performance certificate instrument
- VC 2: `did:web:platform.example.com:people:4f7a2c91` → a person's DID, hosted by a trust-marked account provider ([04 §5.4](/specs/04-openid-federation/)) → credential level `assertion` ([04 §8.4](/specs/04-openid-federation/)), authorised by the seller's SellerCapacity ([04 §6.5](/specs/04-openid-federation/))
- VC 3: `adapters.propdata.org.uk:epc` → OpenID Federation trust resolution → `trusted_proxy` for the energy performance certificate instrument

**Step 2c — Conflict resolution:**
VC 1 and VC 3 both claim `energyEfficiency.certificate.*`. Same trust level (`trusted_proxy`), so latest validFrom wins. VC 3 supersedes VC 1 for all `energyEfficiency` paths.

**Step 2d — Deep merge (applied in sorted order):**

After VC 1:
```json
{
  "id": "urn:pdtf:uprn:100023456789",
  "energyEfficiency": {
    "certificate": {
      "certificateNumber": "1234-5678-9012-3456-7890",
      "currentEnergyRating": "D",
      "currentEnergyEfficiency": 58,
      "potentialEnergyRating": "C",
      "potentialEnergyEfficiency": 75,
      "lodgementDate": "2023-06-15"
    }
  }
}
```

After VC 2 (merge — no conflicts, different paths):
```json
{
  "id": "urn:pdtf:uprn:100023456789",
  "energyEfficiency": {
    "certificate": {
      "certificateNumber": "1234-5678-9012-3456-7890",
      "currentEnergyRating": "D",
      "currentEnergyEfficiency": 58,
      "potentialEnergyRating": "C",
      "potentialEnergyEfficiency": 75,
      "lodgementDate": "2023-06-15"
    }
  },
  "heating": {
    "heatingSystem": {
      "heatingType": "Central heating",
      "centralHeatingDetails": {
        "fuelType": "Mains gas",
        "boilerAge": "3-6 years old"
      }
    }
  },
  "address": {
    "line1": "42 Oak Lane",
    "town": "Ludlow",
    "postcode": "SY8 1AA"
  }
}
```

After VC 3 (merge — overwrites energyEfficiency from VC 1):
```json
{
  "id": "urn:pdtf:uprn:100023456789",
  "energyEfficiency": {
    "certificate": {
      "certificateNumber": "9876-5432-1098-7654-3210",
      "currentEnergyRating": "C",
      "currentEnergyEfficiency": 72,
      "potentialEnergyRating": "B",
      "potentialEnergyEfficiency": 84,
      "lodgementDate": "2026-03-21"
    }
  },
  "heating": {
    "heatingSystem": {
      "heatingType": "Central heating",
      "centralHeatingDetails": {
        "fuelType": "Mains gas",
        "boilerAge": "3-6 years old"
      }
    }
  },
  "address": {
    "line1": "42 Oak Lane",
    "town": "Ludlow",
    "postcode": "SY8 1AA"
  }
}
```

**Step 2e — Dependency pruning:**
Schema check: `heatingType` = "Central heating" → `centralHeatingDetails` is valid. No pruning needed.

**Step 2f — Provenance record:**
```json
{
  "energyEfficiency.certificate": {
    "vcId": "vc-3-id",
    "issuer": "did:web:adapters.propdata.org.uk:epc",
    "trustLevel": "trusted_proxy",
    "validFrom": "2026-03-22T09:00:00Z"
  },
  "heating": {
    "vcId": "vc-2-id",
    "issuer": "did:web:platform.example.com",
    "trustLevel": "assertion",
    "validFrom": "2026-03-20T14:30:00Z"
  },
  "address": {
    "vcId": "vc-2-id",
    "issuer": "did:web:platform.example.com",
    "trustLevel": "assertion",
    "validFrom": "2026-03-20T14:30:00Z"
  }
}
```

### 4.3 Deep Merge Semantics

The merge algorithm operates on sparse JSON objects:

```typescript
function deepMerge(target: object, source: object): object {
  for (const key of Object.keys(source)) {
    if (
      typeof source[key] === 'object' &&
      source[key] !== null &&
      !Array.isArray(source[key]) &&
      typeof target[key] === 'object' &&
      target[key] !== null &&
      !Array.isArray(target[key])
    ) {
      // Recursive merge for nested objects
      target[key] = deepMerge(target[key], source[key]);
    } else {
      // Scalar, array, or null: replace entirely
      target[key] = source[key];
    }
  }
  return target;
}
```

**Rules:**
- **Objects merge recursively** — keys from the source are applied into the target
- **Scalars replace** — a new value at a leaf path overwrites the old value
- **Arrays replace entirely** — arrays are treated as atomic values (no element-level merge)
- **`null` replaces** — explicitly setting a value to `null` clears it
- **Missing keys are preserved** — if the source doesn't mention a key, the target's value survives

**Why arrays replace:** Arrays in the PDTF schema are value lists (rooms, recommendations, fixtures), not entity collections. Entity collections are ID-keyed maps in v4. There is no meaningful element-level merge for value arrays — if the list changes, the whole list changes.

### 4.4 V4 Output Shape

The composed v4 state follows the structure defined in [Sub-spec 01 §6](/specs/01-entity-graph/). Identifiers are abbreviated for readability (`own-1`, `rep-1`). Real generated identifiers are UUID v4 ([03 §3.3](/specs/03-did-methods/)):

```json
{
  "transactionId": "did:web:platform.example.com:transactions:abc123",
  "status": "active",
  "saleContext": {
    "numberOfSellers": 2,
    "outstandingMortgage": "Yes",
    "existingLender": "Nationwide"
  },
  "milestones": { "..." : "..." },

  "properties": {
    "urn:pdtf:uprn:100023456789": {
      "address": { "line1": "42 Oak Lane", "town": "Ludlow", "postcode": "SY8 1AA" },
      "energyEfficiency": { "..." : "..." },
      "heating": { "..." : "..." },
      "searches": {
        "search-env-001": { "..." : "..." },
        "search-llc-002": { "..." : "..." }
      }
    }
  },

  "titles": {
    "urn:pdtf:titleNumber:AB12345": {
      "registerExtract": { "..." : "..." },
      "ownership": { "ownershipType": "Freehold" }
    }
  },

  "persons": {
    "did:key:z6Mkh...seller1": { "name": { "first": "Jane", "last": "Smith" } },
    "did:key:z6Mkh...seller2": { "name": { "first": "John", "last": "Smith" } },
    "did:key:z6Mkh...buyer":   { "name": { "first": "Alice", "last": "Brown" } }
  },

  "organisations": {
    "did:web:smithandco.law": { "name": "Smith & Co Solicitors", "type": "lawFirm" },
    "did:web:acmeestates.co.uk": { "name": "Acme Estates", "type": "estateAgency" },
    "did:web:joneslegal.co.uk": { "name": "Jones Legal", "type": "lawFirm" },
    "did:web:bigbank.co.uk": { "name": "Big Bank plc", "type": "lender" }
  },

  "participants": [
    { "participant": "did:key:z6Mkh...seller1", "participantId": "s1" },
    { "participant": "did:key:z6Mkh...seller2", "participantId": "s2" },
    { "participant": "did:key:z6Mkh...buyer",   "participantId": "b1" },
    { "participant": "did:key:z6Mkj...c1", "participantId": "c1", "organisation": "Smith & Co Solicitors", "organisationReference": "SC/118" },
    { "participant": "did:key:z6Mkj...a1", "participantId": "a1", "organisation": "Acme Estates" },
    { "participant": "did:key:z6Mkj...c2", "participantId": "c2", "organisation": "Jones Legal", "organisationReference": "JL/42" },
    { "participant": "did:web:bigbank.co.uk", "participantId": "l1" }
  ],

  "offers": {
    "o1": { "amount": 450000, "currency": "GBP", "status": "Accepted" }
  },

  "sellerCapacities": {
    "urn:pdtf:capacity:own-1": {
      "seller": "did:key:z6Mkh...seller1",
      "transaction": "did:web:platform.example.com:transactions:tx-789",
      "sellersCapacity": { "capacity": "Legal Owner" }
    },
    "urn:pdtf:capacity:own-2": {
      "seller": "did:key:z6Mkh...seller2",
      "transaction": "did:web:platform.example.com:transactions:tx-789",
      "sellersCapacity": { "capacity": "Legal Owner" }
    }
  },

  "offerCredentials": {
    "urn:pdtf:offer:off-1": {
      "buyers": ["did:key:z6Mkh...buyer"],
      "transaction": "did:web:platform.example.com:transactions:tx-789",
      "offerId": "o1",
      "amount": 450000,
      "currency": "GBP",
      "status": "Accepted"
    }
  },

  "gifts": {},

  "representations": {
    "urn:pdtf:representation:rep-1": {
      "representative": "did:key:z6Mkj...c1",
      "representedParty": "did:key:z6Mkh...seller1",
      "role": "Seller's Conveyancer",
      "transaction": "did:web:platform.example.com:transactions:tx-789"
    },
    "urn:pdtf:representation:rep-1b": {
      "representative": "did:key:z6Mkj...c1",
      "representedParty": "did:key:z6Mkh...seller2",
      "role": "Seller's Conveyancer",
      "transaction": "did:web:platform.example.com:transactions:tx-789"
    },
    "urn:pdtf:representation:rep-2": {
      "representative": "did:key:z6Mkj...a1",
      "representedParty": "did:key:z6Mkh...seller1",
      "role": "Estate Agent",
      "transaction": "did:web:platform.example.com:transactions:tx-789"
    },
    "urn:pdtf:representation:rep-3": {
      "representative": "did:key:z6Mkj...c2",
      "representedParty": "did:key:z6Mkh...buyer",
      "role": "Buyer's Conveyancer",
      "transaction": "did:web:platform.example.com:transactions:tx-789"
    }
  },

  "transactionRoles": {
    "urn:pdtf:role:tr-1": {
      "participant": "did:web:bigbank.co.uk",
      "role": "Lender",
      "transaction": "did:web:platform.example.com:transactions:tx-789"
    }
  },

  "enquiries": {},

  "_provenance": {
    "urn:pdtf:uprn:100023456789": {
      "energyEfficiency.certificate": {
        "vcId": "vc-epc-003",
        "issuer": "did:web:adapters.propdata.org.uk:epc",
        "trustLevel": "trusted_proxy",
        "validFrom": "2026-03-22T09:00:00Z",
        "termsOfUse": { "confidentiality": "public", "pii": false }
      }
    }
  }
}
```

### 4.5 The `_provenance` Sidecar

The provenance map is not part of the PDTF schema — it's metadata about the composition. It records, for each entity and path, which VC contributed that data. This enables:

- **Audit trail** — which adapter or user provided each piece of data
- **Trust display** — UI can show trust level badges per field
- **Conflict debugging** — when data seems wrong, provenance shows where it came from
- **Selective re-verification** — re-fetch only the VCs that contributed specific paths

The provenance map is keyed by entity ID, then by JSON path within that entity. Each entry records the VC ID, issuer, trust level, issuance timestamp, capture date ([14 §16.2](/specs/14-credential-revocation/)), and the contributing credential's access policy (`confidentiality`, `pii`, and `roleRestrictions`, `recipients` and `relyingParty` where present).

**The access policy travels with the composed state.** Composing state does not loosen any credential's `termsOfUse` ([02 §7](/specs/02-vc-data-model/)):

- A composer MUST compose a requester's view only from credentials that requester may see (02 §7.5). It MUST NOT compose first and filter afterwards, because a pruned or conflicting value could otherwise reveal a restricted one.
- Each path in the composed state MUST carry, in the provenance, the access policy of the credential that contributed it.
- A party that passes composed state on, whether as a copy, a cache, an export or a response to another party, MUST apply each path's access policy to the receiving party, as if it were serving the credentials themselves. Composed state is a view of the credentials, not a new source with its own looser policy.

**Acceptance windows.** Where the composer is given the requester's acceptance policy, each provenance entry also says whether the contributing credential is within that policy's window, and at which milestone it falls outside it. The composer flags an old value and never drops it. The rule is stated in [14 §16.4](/specs/14-credential-revocation/) (proposed).

---

## 5. V3 State Assembly (`composeV3StateFromGraph`)

### 5.1 Purpose

The v3 composer exists to maintain backward compatibility during migration. It produces the exact same `combined.json` shape that `composeStateFromClaims` produces, but from entity graph VCs instead of pathKey:value claims.

This is critical because:
- The diligence engine evaluates paths against v3 state
- All existing API consumers expect v3 shape
- Overlays and form mappings reference v3 paths
- The v3 composer validates the entire v4 pipeline — if v3 output matches, the entity decomposition and recomposition are correct

### 5.2 Algorithm

```
Input: VerifiableCredential[]
Output: CombinedStateV3

1. Compose v4 state: v4State = composeV4StateFromGraph(credentials, schemas)
2. Convert v4 → v3:
   a. Convert ID-keyed maps to arrays (§10)
   b. Reassign fields across entity boundaries (§5.4)
   c. Rebuild participants array from persons + organisations + relationships (§5.3)
   d. Flatten properties map to propertyPack (single property assumed for v3)
   e. Flatten titles map to propertyPack.titlesToBeSold array
3. Return v3 combined state
```

### 5.3 Participant Reconstruction

V4 decomposes v3's `participants[]` array into the Transaction roster, the Person entities, and five relationship credential types. The v3 composer reconstructs participants by walking the roster in order and attaching the role and relationship fields from whichever credential names each participant.

**V4 entities involved:**
- `participants[]` — the ordered roster: `participant` DID, `participantId`, `organisation`, `organisationReference`. No role.
- `persons{}` — identity data (name, contact, address, verification)
- `sellerCapacities{}` — `seller` → role `Seller`, `sellersCapacity`, `dateBecameOwnerOrAuthority`
- `offerCredentials{}` — each of `buyers[]` → role `Buyer` / `Prospective Buyer`, `offerId`
- `gifts{}` — `donor` → role `Giftor`, `offerId`, `giftDetails`
- `representations{}` — `representative` → `role`, `actingFor` (the represented parties' `participantId`s)
- `transactionRoles{}` — `participant` → `role`

**Joint buyers.** Each joint buyer issues their own OfferCredential about the same offer ([02 §3.7a](/specs/02-vc-data-model/)), so an offer may be stated by several credentials with one subject. The composer includes the offer once, under its subject identifier, with the provenance of every credential that states it. It reports an offer that some named buyer has not signed for, or on which the credentials differ, and does not resolve either by taking the latest.

**Reconstruction algorithm:**

```typescript
function reconstructParticipants(v4State: ComposedStateV4): Participant[] {
  const byDid = (coll: Record<string, any>, key: string) =>
    Object.values(coll).flatMap((c) => [c[key] ?? []].flat().map((did: string) => [did, c]))
      .reduce((m, [did, c]) => ((m[did] ??= []).push(c), m), {} as Record<string, any[]>);

  const capacities = byDid(v4State.sellerCapacities, "seller");
  const offers     = byDid(v4State.offerCredentials, "buyers");
  const gifts      = byDid(v4State.gifts, "donor");
  const reps       = byDid(v4State.representations, "representative");
  const roles      = byDid(v4State.transactionRoles, "participant");
  const localId    = (did: string) =>
    v4State.participants.find((p) => p.participant === did)?.participantId;

  // Walk the roster in order — the order is authoritative for v3.
  return v4State.participants.map((entry) => {
    const did = entry.participant;
    const person = v4State.persons[did] ?? {};
    const out: Participant = {
      ...person,
      did,
      participantId: entry.participantId,
      organisation: entry.organisation,
      organisationReference: entry.organisationReference
    };

    // Exactly one role-bearing credential per participant (01 §3.2).
    if (capacities[did]) {
      const [c] = capacities[did];
      Object.assign(out, { role: "Seller",
        sellersCapacity: c.sellersCapacity,
        dateBecameOwnerOrAuthority: c.dateBecameOwnerOrAuthority });
    } else if (offers[did]) {
      const [o] = offers[did];
      Object.assign(out, { role: o.status === "Accepted" ? "Buyer" : "Prospective Buyer",
        offerId: o.offerId });
    } else if (gifts[did]) {
      const [g] = gifts[did];
      Object.assign(out, { role: "Giftor", offerId: g.offerId, giftDetails: g.giftDetails });
    } else if (reps[did]) {
      // Several Representations (one per represented party) fold into one
      // participant with an actingFor list; they share the same role.
      Object.assign(out, { role: reps[did][0].role,
        actingFor: reps[did].map((r) => localId(r.representedParty) ?? r.representedParty) });
    } else if (roles[did]) {
      Object.assign(out, { role: roles[did][0].role });
    }
    // A participant named by no credential has no role — which is what
    // revocation of their credential should mean.

    return out;
  });
}
```

**Role mapping (v4 → v3):** none required. The `role` value carried on Representation and TransactionRole credentials *is* the v3 participant role enum (`Seller's Conveyancer`, `Estate Agent`, `Lender`, …), and the roles implied by SellerCapacity, Offer and Gift are `Seller`, `Buyer` / `Prospective Buyer` and `Giftor`.

### 5.4 Field Reassignment (V4 → V3)

Several fields moved between entities in the v4 restructuring. The v3 composer must move them back:

**Transaction → Property (v4 → v3):**
```
v4: transaction.saleContext.numberOfSellers
v3: propertyPack.ownership.numberOfSellers

v4: transaction.saleContext.numberOfNonUkResidentSellers
v3: propertyPack.ownership.numberOfNonUkResidentSellers

v4: transaction.saleContext.outstandingMortgage
v3: propertyPack.ownership.outstandingMortgage

v4: transaction.saleContext.existingLender
v3: propertyPack.ownership.existingLender

v4: transaction.saleContext.hasHelpToBuyEquityLoan
v3: propertyPack.ownership.hasHelpToBuyEquityLoan

v4: transaction.saleContext.isLimitedCompanySale
v3: propertyPack.ownership.isLimitedCompanySale
```

**Title → Property (v4 → v3):**
```
v4: titles[titleUrn].ownership.ownershipType
v3: propertyPack.ownership.ownershipsToBeTransferred[i].ownershipType

v4: titles[titleUrn].ownership.{leaseholdDetails}
v3: propertyPack.ownership.ownershipsToBeTransferred[i].{leaseholdDetails}

v4: titles[titleUrn].isFirstRegistration
v3: propertyPack.ownership.isFirstRegistration
```

**Transaction → Property (seller confirmations):**
```
v4: transaction.sellerConfirmations.accuracy
v3: propertyPack.confirmationOfAccuracyByOwners

v4: transaction.sellerConfirmations.saleReady
v3: propertyPack.saleReadyDeclarations

v4: transaction.completion
v3: propertyPack.completionAndMoving
```

### 5.5 Property Flattening

V4 wraps properties in an ID-keyed map. V3 expects a flat `propertyPack`:

```typescript
function flattenProperties(v4State: ComposedStateV4): object {
  const propertyIds = Object.keys(v4State.properties);

  if (propertyIds.length === 0) {
    return {};
  }

  // V3 assumes single property — take the first (or only)
  // Multi-property support is a v4-only concern
  const primaryProperty = v4State.properties[propertyIds[0]];
  const uprn = propertyIds[0].replace('urn:pdtf:uprn:', '');

  return {
    ...primaryProperty,
    uprn: uprn,
    // titlesToBeSold array injected separately (§5.6)
    // ownership fields injected from saleContext + titles (§5.4)
  };
}
```

### 5.6 Title Array Reconstruction

V4 titles are an ID-keyed map. V3 expects `propertyPack.titlesToBeSold[]`:

```typescript
function reconstructTitlesArray(v4State: ComposedStateV4): object[] {
  return Object.entries(v4State.titles).map(([titleUrn, title]) => {
    const titleNumber = titleUrn.replace('urn:pdtf:titleNumber:', '');
    return {
      titleNumber: titleNumber,
      titleExtents: title.titleExtents,
      registerExtract: title.registerExtract,
      additionalDocuments: title.additionalDocuments
      // ownership.ownershipType etc. → separate ownershipsToBeTransferred array
    };
  });
}
```

### 5.7 Validation: v3 Output Comparison

The critical correctness check:

```typescript
async function validateComposers(
  claims: VerifiedClaim[],
  credentials: VerifiableCredential[],
  schemas: EntitySchemaMap
): Promise<ValidationResult> {
  const v3FromClaims = composeStateFromClaims(claims);
  const v3FromGraph  = composeV3StateFromGraph(credentials, schemas);

  const diff = deepDiff(v3FromClaims, v3FromGraph);

  if (diff.length === 0) {
    return { valid: true };
  }

  return {
    valid: false,
    discrepancies: diff.map(d => ({
      path: d.path,
      fromClaims: d.left,
      fromGraph: d.right,
      analysis: classifyDiscrepancy(d)
    }))
  };
}
```

**Expected discrepancy categories:**
- **Pruning improvements** — v3-from-graph may correctly prune stale dependent data that v3-from-claims preserves (this is a feature, not a bug — but must be tracked)
- **Ordering differences** — array ordering may differ if v3-from-claims relies on claim insertion order
- **Null handling** — sparse object merge may handle absent-vs-null differently

During Phase 2, discrepancies are logged and triaged. The goal is zero *unexpected* discrepancies before Phase 3 cutover.

---

## 6. Dependency Pruning

### 6.1 The Problem

When a discriminator value changes, dependent branches become stale. With REPLACE semantics (v1/v3), stale data is never cleaned up — it persists silently in the composed state.

**Example — Heating:**

1. Seller fills in BASPI form: `heatingType` = "Central heating", plus `centralHeatingDetails` (fuel type, boiler age, etc.)
2. Seller later corrects: `heatingType` = "None" (the property has no heating)
3. In v1: both claims exist. The composed state has `heatingType: "None"` AND `centralHeatingDetails: { fuelType: "Mains gas", ... }`. These are contradictory but nothing cleans up the stale data.

**Example — Planning:**

1. Seller answers: `planningPermissionRequired` = "Yes"
2. Seller fills in: `planningPermissionDetails` = { ... }
3. Seller corrects: `planningPermissionRequired` = "No"
4. In v1: `planningPermissionRequired: "No"` coexists with `planningPermissionDetails: { ... }`

### 6.2 The Solution: Schema-Aware Pruning

After deep-merging all VCs for an entity, the composer performs a pruning pass that walks the entity schema and removes branches that are no longer valid given the current discriminator values.

**Definition:** A *discriminator* is a JSON Schema construct that makes the validity of one set of fields conditional on the value of another field. In JSON Schema, these are expressed through:

- `oneOf` / `anyOf` with discriminating properties
- `if` / `then` / `else` conditional schemas
- `dependencies` (property dependencies)
- `allOf` with conditional sub-schemas

### 6.3 Pruning Algorithm

```typescript
function applyDependencyPruning(
  entity: object,
  schema: JSONSchema
): object {
  // 1. Walk the schema to build a dependency graph
  const depGraph = buildDependencyGraph(schema);

  // 2. For each discriminator in the graph:
  for (const discriminator of depGraph.discriminators) {
    const currentValue = getValueAtPath(entity, discriminator.path);

    if (currentValue === undefined) continue;

    // 3. Find which branch is active for the current value
    const activeBranch = discriminator.branches.find(
      b => b.matchesValue(currentValue)
    );

    // 4. Prune all inactive branches
    for (const branch of discriminator.branches) {
      if (branch === activeBranch) continue;

      for (const dependentPath of branch.dependentPaths) {
        deleteAtPath(entity, dependentPath);
      }
    }
  }

  return entity;
}
```

### 6.4 Building the Dependency Graph

The dependency graph is extracted from the JSON Schema at startup (not per-request). It maps discriminator fields to their dependent branches:

```typescript
interface DependencyGraph {
  discriminators: Discriminator[];
}

interface Discriminator {
  /** Path to the discriminator field */
  path: string;
  /** The branches this discriminator controls */
  branches: Branch[];
}

interface Branch {
  /** Values that activate this branch */
  values: any[];
  /** Paths that are only valid when this branch is active */
  dependentPaths: string[];
  /** Check if a value matches this branch */
  matchesValue(value: any): boolean;
}
```

**Example — Heating schema structure:**

```json
{
  "heatingSystem": {
    "type": "object",
    "properties": {
      "heatingType": {
        "type": "string",
        "enum": ["Central heating", "Storage heaters", "Other", "None"]
      }
    },
    "allOf": [{
      "if": {
        "properties": { "heatingType": { "const": "Central heating" } }
      },
      "then": {
        "properties": {
          "centralHeatingDetails": {
            "type": "object",
            "properties": {
              "fuelType": { "..." : "..." },
              "boilerAge": { "..." : "..." }
            }
          }
        }
      }
    }]
  }
}
```

**Extracted dependency:**
```json
{
  "path": "heating.heatingSystem.heatingType",
  "branches": [
    {
      "values": ["Central heating"],
      "dependentPaths": ["heating.heatingSystem.centralHeatingDetails"]
    },
    {
      "values": ["Storage heaters"],
      "dependentPaths": ["heating.heatingSystem.storageHeaterDetails"]
    }
  ]
}
```

### 6.5 Detailed Pruning Example

**Before pruning:**
```json
{
  "heating": {
    "heatingSystem": {
      "heatingType": "None",
      "centralHeatingDetails": {
        "fuelType": "Mains gas",
        "boilerAge": "3-6 years old",
        "boilerMake": "Worcester Bosch",
        "lastServiced": "2025-01-15"
      }
    }
  }
}
```

**Pruning pass:**
1. Discriminator: `heating.heatingSystem.heatingType`
2. Current value: `"None"`
3. Active branch: none of the defined branches match "None"
4. Inactive branches: all — including the "Central heating" branch
5. Prune: `heating.heatingSystem.centralHeatingDetails` (dependent path of "Central heating" branch)

**After pruning:**
```json
{
  "heating": {
    "heatingSystem": {
      "heatingType": "None"
    }
  }
}
```

### 6.6 Another Example — SellerCapacity Type Discriminator

**Before pruning:**
```json
{
  "ownership": {
    "ownershipType": "Freehold",
    "leaseholdInformation": {
      "yearsRemaining": 85,
      "groundRent": 250,
      "serviceCharge": 1200,
      "managingAgent": "Premier Estates"
    }
  }
}
```

The schema has an `if/then` on `ownershipType`:
- If "Leasehold" → require `leaseholdInformation`
- If "Freehold" → `leaseholdInformation` is not applicable

**Pruning pass:**
1. Discriminator: `ownership.ownershipType`
2. Current value: `"Freehold"`
3. Active branch: Freehold (no dependent paths)
4. Prune: `ownership.leaseholdInformation` (dependent on "Leasehold" branch)

**After pruning:**
```json
{
  "ownership": {
    "ownershipType": "Freehold"
  }
}
```

### 6.7 Nested Discriminators

Discriminators can be nested. When a parent discriminator prunes a branch, any discriminators within that branch are also implicitly resolved:

```
alterationsAndChanges.planningPermission.required = "Yes"
  └── planningPermissionDetails.type = "Full planning"
        └── fullPlanningDetails.{ ... }
```

If `required` changes to "No", the pruning pass removes `planningPermissionDetails` entirely — which also removes `fullPlanningDetails` and any discriminators within it. The implementation handles this naturally because pruning deletes the entire subtree.

### 6.8 Pruning and the Diligence Engine

The diligence engine currently handles stale data by checking discriminator values in its rule definitions. With dependency pruning, the DE can rely on the composed state being clean — if a path exists, its discriminator conditions are satisfied.

**Impact on DE rules:**
- Rules that currently check `heatingType !== "None" && centralHeatingDetails` can simplify to just checking `centralHeatingDetails` (if it exists post-pruning, the heating type is compatible)
- Rules that flag contradictory state (discriminator says X but details say Y) become unnecessary — pruning prevents contradictions
- The DE migration path (Sub-spec 08) should document which rules simplify after pruning is enabled

### 6.9 Decision (D5)

MERGE with dependency pruning is decided ([02 §5.7](/specs/02-vc-data-model/), 00 Q1.1, December 2026). That covers the principle ("discriminator changes prune dependent branches"), the implementation (schema-walking at startup, pruning at composition time), and the validation (pruned state passes schema validation; unpruned state may not). v3-from-graph output differs from v3-from-claims where pruning applies; the differences are improvements, and §5 tracks them.

### 6.10 Assembler Pruning Obligation

A composer MUST apply the schema's dependency rules to prune stale paths after merging. Pruning rules are derived from the schema's `if/then/else` conditions and `oneOf` discriminators. Issuers are stateless and have no visibility of assembled state, so they cannot be expected to clear dependent paths. The assembler is the only component with full context to apply pruning correctly:

- Issuers assert what they know at the time of issuance — an issuer changing `heatingType` to `None` does not know that a previous credential asserted `centralHeatingDetails`
- Only the assembler sees all credentials for an entity and can evaluate which schema branches are active
- The schema's existing conditional constructs (`if/then/else`, `oneOf` discriminators) already define the dependency rules — the assembler applies them during composition

Pruning changes the composed view, not the credentials. A pruned credential remains valid, and the composer MUST record each pruned path in the provenance (§7.5), naming the credential that contributed it, with `reason: "pruned_by_discriminator"`.

---

## 7. Conflict Resolution

### 7.1 When Conflicts Occur

A conflict occurs when two or more VCs claim the same path on the same entity. For example:
- An EPC adapter VC claims `energyEfficiency.certificate.currentEnergyRating = "C"`
- A seller VC also claims `energyEfficiency.certificate.currentEnergyRating = "D"`

The composer must decide which value wins.

**Normative status.** PDTF does not prescribe how a relying party resolves a conflict ([00 §14.1 Q1.3](/specs/00-architecture-overview/)). Every contributing credential stays available for inspection, and the losing credentials are recorded in the provenance (§7.5), so a verifier can apply its own policy instead. This section is the single statement of the **reference composer's default**: higher trust level first (§7.2), then the later `validFrom` (§7.3). Other sub-specs defer to it.

**The default has a name.** The ordering of §7.2 to §7.4, including its tie-breaks, is the policy `pdtf-default-1`. A relying party is free to apply another. A system that serves composed state MUST say in the provenance which policy it used, so that two systems showing different values can be seen to differ by policy and not by mistake. Conformance tests for composition are run under `pdtf-default-1` ([15](/specs/15-conformance-testing/)), so every Composer can apply it, whatever else it offers.

### 7.2 Trust Level Ordering

The primary resolution mechanism is trust level. The taxonomy is defined in [04 §8](/specs/04-openid-federation/): three issuer levels resolved through OpenID Federation (from the Trust Mark's entry for the credential's instrument), and the credential-level `assertion`, read from `UserAttestation` evidence:

```
root_issuer > trusted_proxy > account_provider > assertion
```

| Trust Level | Description | Example Issuers |
|------------|-------------|-----------------|
| `root_issuer` | Primary data source — the authority itself | HMLR, MHCLG (EPC), Environment Agency, VOA |
| `trusted_proxy` | Adapter that fetches from the primary source and signs | PDTF HMLR adapter, PDTF EPC adapter |
| `account_provider` | Identity and onboarding data issued by an accredited account provider | The platform (identity binding) |
| `assertion` | A person's own statement, issued under the person's DID | Sellers and buyers, under DIDs their account provider hosts and signs for ([02 §3.2.1](/specs/02-vc-data-model/)) |

**Default rule:** In the reference composer, a credential from a higher trust level wins, regardless of timestamp.

### 7.3 Temporal Resolution (Same Trust Level)

When two VCs have the same trust level, the later `validFrom` wins. Values are compared as instants, so `2026-03-22T10:00:00+01:00` and `2026-03-22T09:00:00Z` are equal. Where they are equal, the credential whose `id` comes first in code point order wins. That choice has no meaning beyond giving every composer the same answer.

```typescript
function resolveConflict(vc1: VC, vc2: VC, federation: FederationResolver): VC {
  const trust1 = effectiveTrustLevel(vc1, federation);
  const trust2 = effectiveTrustLevel(vc2, federation);

  // Higher trust level wins
  if (trustRank(trust1) > trustRank(trust2)) return vc1;
  if (trustRank(trust2) > trustRank(trust1)) return vc2;

  // Same trust level: latest validFrom wins
  const t1 = Date.parse(vc1.validFrom), t2 = Date.parse(vc2.validFrom);
  if (t1 > t2) return vc1;
  if (t2 > t1) return vc2;

  // Absolute tie: the id that comes first in code point order
  return vc1.id < vc2.id ? vc1 : vc2;
}

// 04 §8.4: a credential issued under a person's DID (hosted by an account
// provider, 04 §5.4, or a self-custody did:key) is an assertion; otherwise
// use the trust level of the Trust Mark entry for the credential's instrument.
function effectiveTrustLevel(vc: VC, federation: FederationResolver): string {
  if (federation.isPersonDid(vc.issuer)) return 'assertion';
  return federation.getTrustLevel(vc.issuer);
}

function trustRank(level: string): number {
  switch (level) {
    case 'root_issuer': return 4;
    case 'trusted_proxy': return 3;
    case 'account_provider': return 2;
    case 'assertion': return 1;
    default: return 0;
  }
}
```

### 7.4 Path-Level vs VC-Level Resolution

Conflict resolution operates at the **path level**, not the VC level. A single VC may contain data at multiple paths, and different paths from that VC may have different conflict outcomes:

```
VC from EPC adapter (trusted_proxy):
  energyEfficiency.certificate.currentEnergyRating = "C"   ← wins (higher trust)

VC from seller (assertion):
  energyEfficiency.certificate.currentEnergyRating = "D"    ← loses
  address.postcode = "SY8 1AA"                             ← wins (no other credential states it)
```

Authority is settled before any conflict is. An instrument response whose issuer is not authorised for it is excluded whole ([04 §6.1](/specs/04-openid-federation/)) and never reaches this step. What follows is a comparison of facts: a fact keeps the trust level of the response that stated it, and one taken from a compiled response is never above `assertion` ([04 §6.2](/specs/04-openid-federation/)).

### 7.5 Provenance Tracking

Every path in the composed state is annotated with its provenance — which VC contributed it and why:

```json
{
  "path": "energyEfficiency.certificate.currentEnergyRating",
  "value": "C",
  "source": {
    "vcId": "urn:uuid:epc-vc-2026-03-22",
    "issuer": "did:web:adapters.propdata.org.uk:epc",
    "trustLevel": "trusted_proxy",
    "validFrom": "2026-03-22T09:00:00Z"
  },
  "superseded": [
    {
      "vcId": "urn:uuid:epc-vc-2026-03-18",
      "issuer": "did:web:adapters.propdata.org.uk:epc",
      "trustLevel": "trusted_proxy",
      "validFrom": "2026-03-18T10:00:00Z",
      "reason": "superseded_by_later_vc"
    }
  ]
}
```

The `superseded` array provides a full audit trail. For most paths, it will be empty (single source). For contested paths, it records every VC that attempted to claim that path and why it lost. A path removed by dependency pruning (§6.10) is recorded the same way, with `reason: "pruned_by_discriminator"`.

### 7.6 Conflict Alerting

Some conflicts should be flagged rather than silently resolved:

- **Trust level conflicts** — a seller claims a different EPC rating than the EPC adapter. The adapter wins, but the discrepancy should be logged.
- **Stale data** — a VC with `validFrom` more than N days old is superseded by a much newer VC. May indicate the old data was never updated.
- **Multi-issuer conflicts** — two different issuers at the same trust level claim the same path with different values. Several issuers may be authorised for the same data ([04 §6.4](/specs/04-openid-federation/)), for example competing search providers, so this is expected rather than an error; the discrepancy is surfaced, not silently resolved.

These alerts feed into the diligence engine's quality assessment layer.

---

## 8. Migration Path

### 8.1 Phase 1: `composeStateFromClaims` (Current)

**Status:** Production. No changes.

The existing composer continues to power all v3 endpoints. Claims flow in via the current OIDC verified claims pipeline, and the composer aggregates them with REPLACE semantics.

```
Claims DB → composeStateFromClaims() → v3 combined state → API / DE / UI
```

### 8.2 Phase 2: `composeV3StateFromGraph` (Parallel Validation)

**Goal:** Prove that the entity graph pipeline produces identical output to the claims pipeline.

```
Claims DB → composeStateFromClaims() → v3 state (primary) ──→ API / DE / UI
                                                              ↑ compare
Entity VCs → composeV3StateFromGraph() → v3 state (shadow) ──┘
```

**Steps:**
1. Deploy `composeV3StateFromGraph` in shadow mode — it runs but its output is not served
2. For each transaction state request, run both composers
3. Diff the outputs using `validateComposers()` (§5.7)
4. Log discrepancies, triage into:
   - **Pruning improvements** — expected, beneficial, track separately
   - **Ordering differences** — normalise and recheck
   - **Genuine bugs** — fix in the graph composer
5. Target: zero unexpected discrepancies for 30 days
6. Cutover: `composeV3StateFromGraph` becomes primary, `composeStateFromClaims` becomes shadow
7. Deprecate `composeStateFromClaims` after confidence period

**Duration estimate:** 2–4 months of parallel running, depending on discrepancy volume.

### 8.3 Phase 3: `composeV4StateFromGraph` (New Consumers)

**Goal:** Migrate internal consumers to v4 entity-based state.

```
Entity VCs → composeV4StateFromGraph() → v4 state ──→ New internal handlers
           ↘                                          
            composeV3StateFromGraph() → v3 state ──→ External API / legacy DE
```

**Steps:**
1. Identify internal consumers that can benefit from v4 state (entity-aware operations)
2. Migrate handlers one by one, starting with lowest-risk
3. External v3 API continues to use `composeV3StateFromGraph` until v1 is retired ([00 §14.1 Q6.1–Q6.3](/specs/00-architecture-overview/))
4. New API endpoints (v2 API, MCP) serve v4 state directly

**Consumer migration order (suggested):**
1. Transaction summary / dashboard (low risk, read-only)
2. Document generation (benefits from entity structure)
3. MCP API endpoints (new, designed for v4)
4. Diligence engine (highest impact, most complex — see Sub-spec 08)

### 8.4 Validation Strategy

```
┌─────────────────────┐     ┌──────────────────────┐
│ composeStateFromClaims │    │ composeV3StateFromGraph │
│ (pathKey:value input)  │    │ (entity VC input)       │
└──────────┬────────────┘    └──────────┬─────────────┘
           │ v3 output                   │ v3 output
           ▼                             ▼
     ┌─────────────────────────────────────┐
     │        Deep Diff Comparator         │
     │                                     │
     │  • Structural identity check        │
     │  • Path-level value comparison      │
     │  • Array ordering normalisation     │
     │  • Expected-discrepancy whitelist   │
     │  • Pruning-improvement tracking     │
     └──────────┬──────────────────────────┘
                │
                ▼
     ┌──────────────────────┐
     │   Discrepancy Log    │
     │                      │
     │  zero unexpected     │
     │  = ready for cutover │
     └──────────────────────┘
```

---

## 9. Existing Code

### 9.1 `decomposeSchema.js` (Branch 263)

The schema extraction utility (576 lines) on branch `263-extract-separate-entity-schemas-from-combinedjson-in-preparation-for-pdtf-20` handles the forward direction: extracting entity schemas from the combined schema.

**Key functions:**
- Schema walking and path extraction
- Entity boundary detection
- Reference resolution (`$ref` handling)
- Overlay-aware extraction (respects form-specific overlays)

This is the *schema* decomposition. State assembly is the *data* composition — the reverse direction operating on credential payloads rather than schemas.

### 9.2 `composeStateFromGraph.js` (To Be Built)

The implementation of the algorithms in this spec. Located in the `@pdtf/schemas` package alongside `decomposeSchema.js`.

**Planned modules:**

| Module | Description | Estimated Size |
|--------|-------------|---------------|
| `composeV4StateFromGraph.js` | Core v4 composer (§4) | ~300 lines |
| `composeV3StateFromGraph.js` | V3 bridge composer (§5) | ~400 lines |
| `dependencyPruning.js` | Schema-aware pruning (§6) | ~250 lines |
| `conflictResolution.js` | Trust-level and temporal resolution (§7) | ~150 lines |
| `collectionConversion.js` | Array↔map conversion rules (§10) | ~200 lines |
| `provenanceTracker.js` | Path-level provenance recording (§4.5) | ~100 lines |

**Total estimate:** ~1,400 lines of implementation code, plus tests.

### 9.3 Relationship to `decomposeSchema.js`

The two utilities are complementary:

```
decomposeSchema.js (existing)
  Input:  v4/combined.json (schema)
  Output: Entity JSON Schemas (Property.json, Title.json, etc.)
  Purpose: Define the shape of credentialSubject for each entity type

composeStateFromGraph.js (new)
  Input:  Verifiable Credentials (data instances conforming to entity schemas)
  Output: Composed state (v4 or v3 format)
  Purpose: Assemble data from multiple VCs into a single queryable state
```

The entity schemas generated by `decomposeSchema.js` are used by `composeStateFromGraph.js` for:
- Entity type resolution (which schema does this VC conform to?)
- Dependency graph extraction (which fields are discriminators?)
- Validation (does the composed state pass schema validation?)

---

## 10. Collection Conversion Rules

### 10.1 Overview

V4 uses ID-keyed maps for entity collections. V3 uses arrays. The v3 composer must convert between them. The v4 composer receives VCs targeting individual entities by ID, so maps are the natural output.

### 10.2 Collections Already ID-Keyed (No Conversion Needed)

These collections are already ID-keyed in v3 and remain so in v4:

| Collection | V3 Key Type | V4 Key Type | Notes |
|-----------|-------------|-------------|-------|
| `offers` | String key | `urn:pdtf:offer:{key}` | Wrap existing key in URN |
| `enquiries` | String key | Preserved | No change |
| `externalIds` | Pattern map | Pattern map | No change |

### 10.3 Collections Requiring Conversion

These collections change from arrays (v3) to ID-keyed maps (v4):

#### 10.3.1 Participants → Roster + Entities + Credentials

The most complex conversion. V3's `participants[]` becomes the Transaction roster, Person entities, and the relationship credentials that carry role:

```
V3: participants[] (mixed array of all participant types, each with a role)
    ↕
V4: participants[]       — ordered roster on the Transaction: DID, local id, firm. No roles.
    persons{}            — keyed by the person's DID
    organisations{}      — keyed by did:web (outside the round trip)
    sellerCapacities{}   — keyed by urn:pdtf:capacity:*       ⇒ Seller
    offerCredentials{}   — keyed by urn:pdtf:offer:*          ⇒ Buyer
    gifts{}              — keyed by urn:pdtf:gift:*           ⇒ Giftor
    representations{}    — keyed by urn:pdtf:representation:* (role: which kind)
    transactionRoles{}   — keyed by urn:pdtf:role:*           (role: which role)
```

**V3 → V4 (decomposition):**
```typescript
function decomposeParticipants(tx: V3Transaction, ids: IdFactory) {
  const participants = tx.participants;
  const result = {
    roster: [] as RosterEntry[],
    persons: {}, sellerCapacities: {}, offerCredentials: {},
    gifts: {}, representations: {}, transactionRoles: {}
  };
  const transaction = ids.transaction(tx);
  const didOf = (p: V3Participant, i: number) => p.did ?? ids.person(p, i);
  const byLocalId = (id: string) =>
    participants.find((q) => q.participantId === id || q.did === id);

  participants.forEach((p, i) => {
    const did = didOf(p, i);
    if (result.persons[did]) throw new Error(`duplicate participant ${did}`); // one party, one entry

    // 1. Roster entry — only what stays true regardless of any relationship
    result.roster.push({ participant: did, participantId: p.participantId,
      organisation: p.organisation, organisationReference: p.organisationReference });

    // 2. Person — the party fields
    result.persons[did] = extractPersonFields(p);

    // 3. Exactly one role-bearing credential, the most specific that applies
    if (p.role === "Seller" || p.sellersCapacity) {
      result.sellerCapacities[ids.sellerCapacity(p)] = { seller: did, transaction,
        sellersCapacity: p.sellersCapacity, dateBecameOwnerOrAuthority: p.dateBecameOwnerOrAuthority };
    } else if (p.giftDetails || p.role === "Giftor") {
      result.gifts[ids.gift(p)] = { donor: did, transaction, offerId: p.offerId, giftDetails: p.giftDetails };
    } else if (p.offerId) {
      // One Offer per offerId: joint buyers are added to the one already there
      const offer = (result.offerCredentials[ids.offer(p.offerId)] ??= { buyers: [], transaction,
        offerId: p.offerId, ...tx.offers?.[p.offerId] });
      offer.buyers.push(did);
    } else if (p.actingFor?.length) {
      // One Representation per represented party
      for (const target of p.actingFor) {
        const rep = byLocalId(target);
        result.representations[ids.representation(p, rep)] = { representative: did,
          representedParty: didOf(rep, participants.indexOf(rep)), role: p.role, transaction };
      }
    } else if (p.role) {
      result.transactionRoles[ids.transactionRole(p)] = { participant: did, role: p.role, transaction };
    }
    // No role, no actingFor → roster entry and Person only.
  });

  return result;
}
```

The roster order is the v3 `participants[]` order and is authoritative for recomposition. `organisation` and `organisationReference` stay on the roster rather than on any credential: where someone works does not stop being true when a representation ends.

**V4 → V3 (reconstruction):** See §5.3.

#### 10.3.2 Titles

```
V3: propertyPack.titlesToBeSold[] (array, indexed)
    ↕
V4: titles{} (keyed by urn:pdtf:titleNumber:{titleNumber})
```

**ID source:** `titleNumber` field within each title object. Natural key.

**Conversion:**
```typescript
// V3 → V4
const titles = {};
for (const title of v3State.propertyPack.titlesToBeSold) {
  const urn = `urn:pdtf:titleNumber:${title.titleNumber}`;
  titles[urn] = { ...title };
  delete titles[urn].titleNumber; // Now part of the key
}

// V4 → V3
const titlesToBeSold = Object.entries(v4State.titles).map(
  ([urn, title]) => ({
    titleNumber: urn.replace('urn:pdtf:titleNumber:', ''),
    ...title
  })
);
```

#### 10.3.3 Searches

```
V3: propertyPack.searches[] (array)
    ↕
V4: properties[uprn].searches{} (keyed by providerReference or generated ID)
```

**ID source:** `providerReference` if unique, otherwise `{providerName}:{providerReference}` composite, otherwise generated UUID.

#### 10.3.4 Documents

```
V3: propertyPack.documents[] (array)
    ↕
V4: properties[uprn].documents{} (keyed by generated ID)
```

**ID source:** Generated. Documents don't have a natural unique key. Use stable UUID generated from document content hash or upload timestamp.

#### 10.3.5 Surveys

```
V3: propertyPack.surveys[] (array)
    ↕
V4: properties[uprn].surveys{} (keyed by generated ID)
```

**ID source:** Generated, or `surveyReference` if available.

#### 10.3.6 Valuations

```
V3: propertyPack.valuations[] (array)
    ↕
V4: properties[uprn].valuations{} (keyed by valuationId)
```

**ID source:** `valuationId` — natural key already present in the schema.

#### 10.3.7 Contracts

```
V3: contracts[] (array)
    ↕
V4: contracts{} (keyed by generated ID)
```

#### 10.3.8 Chain

```
V3: chain.onwardPurchase[] (array)
    ↕
V4: chain.onwardPurchase{} (keyed by transactionId)
```

**ID source:** `transactionId` — natural key.

#### 10.3.9 Media

```
V3: propertyPack.media[] (array)
    ↕
V4: properties[uprn].media{} (keyed by generated ID)
```

**ID source:** Generated from URL hash or upload order.

### 10.4 Value Arrays (Remain as Arrays)

These are value lists within entities, not entity collections. They stay as arrays in both v3 and v4:

| Array | Location | Why it stays an array |
|-------|----------|----------------------|
| `rooms[]` | Property features | Value list, no individual identity |
| `fixtures[]` | Fixtures and fittings | Value list |
| `recommendations[]` | EPC recommendations | Value list |
| `localLandCharges[]` | LLC results | Value list |
| `conditions[]` | Offer conditions | Value list |
| `inclusions[]` | Offer inclusions | Value list |
| `exclusions[]` | Offer exclusions | Value list |
| `additionalDocuments[]` | Title supporting docs | Value list |
| Planning decision arrays | Alterations/changes | Value list |
| Environmental risk arrays | Environmental issues | Value list |

**Rule of thumb:** If items in the array don't have individual identity (no natural key, no DID, no URN), it stays an array. If items are independently addressable entities, it becomes a map.

### 10.5 Round-Trip Guarantee

For any transaction state, the following must hold:

```
v3State → decomposeToV4(v3State) → composeToV3(v4State) === v3State
```

This means the collection conversion must be lossless. Key concerns:

- **Array ordering** — v3 arrays have implicit ordering. V4 maps lose ordering. When converting back, a canonical ordering must be applied (e.g. by creation timestamp, or by key sort).
- **ID generation** — when converting v3 → v4, generated IDs must be deterministic (content-addressable or seeded from stable data) to ensure the same input always produces the same v4 keys.
- **Null vs absent** — a v3 field that is `null` must not be lost in the v4 conversion and must be `null` (not absent) when converting back.

---

## 11. Performance Considerations

### 11.1 Composition Cost

State assembly is the hot path for every read operation. Its performance characteristics:

| Operation | Complexity | Notes |
|-----------|-----------|-------|
| Credential grouping | O(n) | Single pass over VC list |
| Sorting by validFrom | O(n log n) per entity | Typically few VCs per entity |
| Deep merge | O(p) per entity | p = total paths across VCs |
| Dependency pruning | O(s) per entity | s = schema discriminator count (fixed, small) |
| Conflict resolution | O(c) per entity | c = conflicting paths (typically very few) |
| Collection conversion (v3) | O(e) | e = total entities across all types |

For a typical transaction with ~50 VCs and ~4,000 paths total: estimated <50ms for full composition.

### 11.2 Caching Strategy

Composed state should be cached because:
- Most reads are of the same state (VCs don't change between reads)
- Composition involves signature verification, OpenID Federation trust resolution, and deep merging
- Multiple consumers may request state for the same transaction concurrently

**Cache design:**

```typescript
interface StateCache {
  /** Cache key: transaction DID + hash of contributing VC IDs */
  key: string;
  /** Composed v4 state */
  v4State: ComposedStateV4;
  /** Composed v3 state (derived from v4) */
  v3State: CombinedStateV3;
  /** Provenance map */
  provenance: ProvenanceMap;
  /** Timestamp of last VC that contributed */
  lastVcTimestamp: string;
  /** Set of VC IDs that contributed (for invalidation) */
  contributingVcIds: Set<string>;
}
```

### 11.3 Cache Invalidation

The cache is invalidated when:

1. **New VC arrives** — any new credential for any entity in the transaction
2. **VC revoked** — a credential in `contributingVcIds` is revoked
3. **Trust Mark updated** — trust levels may change, affecting conflict resolution
4. **TTL expiry** — background refresh after configurable TTL (e.g. 5 minutes)

**Invalidation strategy:** Event-driven. When a new VC is stored, emit an event that invalidates the cache for the affected transaction. Don't recompose eagerly — wait for the next read.

### 11.4 Incremental Recomposition

For performance optimisation (future), the composer could support incremental updates:

- When a single new VC arrives, only recompose the affected entity
- Deep merge the new VC's `credentialSubject` into the cached entity state
- Re-run dependency pruning for that entity only
- Re-run conflict resolution for affected paths only
- Update provenance for affected paths

**Complexity:** O(p_new) where p_new is the number of paths in the new VC, vs O(p_total) for full recomposition.

**Risk:** Incremental recomposition may produce different results than full recomposition if there are ordering-dependent interactions between VCs. Must be validated: `incremental(state, newVC) === fullRecompose(allVCs)`.

**Recommendation:** Implement full recomposition first. Add incremental as an optimisation only if composition latency becomes a bottleneck in production.

---

## 12. Open Questions

### 12.1 For Implementer Discussion

1. **Pruning semantics agreement** — *Decided ([02 §5.7](/specs/02-vc-data-model/), D5):* discriminator changes prune dependent branches (§6.10).

2. **Array ordering guarantee** — Should the v3-from-graph composer guarantee the same array ordering as the v3-from-claims composer? If so, what ordering convention? Insertion order is fragile.

3. **Multi-property transactions** — When a transaction has multiple properties (e.g. house + garage), how does the v3 composer flatten `properties{}` to `propertyPack`? Options:
   - Primary property only (lose data)
   - Merge all properties (conflicts)
   - Array of property packs (v3 schema change)

4. **Conflict visibility** — Should trust-level conflicts be visible to transaction participants? E.g., should a seller see "The EPC adapter says your energy rating is C, but you claimed D"? Or is this internal only? *Resolved by [00 Q2.2](/specs/00-architecture-overview/):* how a conflict is shown is a verifier and interface concern; a Level 2 composer records every losing credential in the provenance (§7.5).

### 12.2 Internal (Platform)

5. **Dependency graph extraction from real schemas** — The pruning algorithm requires walking the actual PDTF JSON Schemas to identify discriminators. How complete are the current schemas' use of `if/then/else` and `oneOf`? Are there discriminator patterns that aren't expressed in the schema today?

6. **Provenance storage** — Where does the `_provenance` sidecar live? Options:
   - In the composed state object (convenient, but bloats responses)
   - Separate endpoint/query (cleaner, but extra fetch)
   - Only in the cache (lost on cache eviction)

7. **Testing strategy** — How to generate realistic VC sets for testing? Options:
   - Convert existing claims to VCs (automated migration script)
   - Manual VC creation for test cases
   - Snapshot real transaction claims and convert

8. **Incremental recomposition correctness** — How to prove that incremental recomposition always matches full recomposition? Formal proof or extensive fuzzing?

---

## 13. Implementation Notes

### 13.1 Implementation Order

1. **`dependencyPruning.js`** — Start here. It's the most novel component and needs the most validation. Build the schema walker, extract discriminators from real PDTF schemas, write extensive tests.

2. **`conflictResolution.js`** — Trust level lookup and temporal ordering. Depends on the Trust Mark `pdtf_authority` claim format being stable (Sub-spec 04).

3. **`composeV4StateFromGraph.js`** — Core composer. Once pruning and conflict resolution are solid, this is straightforward deep merging with orchestration.

4. **`collectionConversion.js`** — Array↔map conversion. Well-defined transformation rules, mostly mechanical.

5. **`composeV3StateFromGraph.js`** — Bridge composer. Depends on all above components plus field reassignment rules.

6. **`provenanceTracker.js`** — Can be added incrementally. Doesn't affect correctness, only observability.

### 13.2 Test Strategy

**Unit tests:**
- Deep merge: various sparse object combinations, null handling, array replacement
- Dependency pruning: every discriminator pattern in the PDTF schema
- Conflict resolution: trust level ordering, temporal ordering, tie-breaking
- Collection conversion: round-trip for every collection type

**Integration tests:**
- Full composition from realistic VC sets
- V3 comparison: `composeV3StateFromGraph` output matches `composeStateFromClaims` for known transactions
- Round-trip: v3 → v4 → v3 identity check

**Property-based tests (recommended):**
- Generate random sparse objects → merge → verify all paths present
- Generate random discriminator values → prune → verify schema validity
- Generate random VC sets → compose v4 → compose v3 → compare with claims-based v3

### 13.3 Error Handling

| Error | Handling |
|-------|---------|
| VC with unknown entity type | Log warning, skip VC, continue composition |
| VC with invalid `credentialSubject.id` | Log error, skip VC |
| Schema not found for entity type | Log error, skip entity (cannot prune without schema) |
| Federation trust resolution failure | Exclude the credential: it fails the §3.3 trust check, and only credentials passing all five checks are composed. Log it as unauthorised. Never assign it a fallback trust level |
| Merge produces invalid state (fails schema validation) | Log error, return last valid state, alert |
| Collection conversion loses data | Fatal error — this should never happen in production |

### 13.4 Logging and Observability

State assembly is a critical path. Every composition should log:

- Transaction ID
- Number of input VCs (total and per entity type)
- Number of VCs filtered (invalid, revoked, expired, unauthorised)
- Number of conflicts resolved (and resolution reasons)
- Number of paths pruned (dependency pruning)
- Composition duration (ms)
- Cache hit/miss
- Discrepancies (Phase 2 validation)

### 13.5 Key Decision Dependencies

| Decision | This Spec Depends On | Status |
|----------|---------------------|--------|
| D5 — Sparse objects + pruning | §6 (pruning algorithm), §8 (migration) | ✅ Decided ([02 §5.7](/specs/02-vc-data-model/)) |
| D10 — Dual state assembly | §2 (three composers), §8 (migration phases) | ✅ Confirmed |
| D15 — ID-keyed collections | §10 (conversion rules), §4.4 (v4 output shape) | ✅ Confirmed |
| D36 — Trust Marks name instruments (replaces D20) | §7 (conflict resolution), §3.3 (pre-assembly filtering) | Working assumption |
| D27 — Logbook test | §5.4 (field reassignment) | ✅ Confirmed |

---

## Appendix A: Deep Merge Walkthrough

### A.1 Simple Merge (No Conflicts)

**Base state:**
```json
{
  "address": {
    "line1": "42 Oak Lane",
    "postcode": "SY8 1AA"
  }
}
```

**Incoming sparse object:**
```json
{
  "address": {
    "town": "Ludlow",
    "county": "Shropshire"
  },
  "heating": {
    "heatingSystem": {
      "heatingType": "Central heating"
    }
  }
}
```

**Result:**
```json
{
  "address": {
    "line1": "42 Oak Lane",
    "postcode": "SY8 1AA",
    "town": "Ludlow",
    "county": "Shropshire"
  },
  "heating": {
    "heatingSystem": {
      "heatingType": "Central heating"
    }
  }
}
```

### A.2 Overwrite at Leaf

**Base state:**
```json
{
  "energyEfficiency": {
    "certificate": {
      "currentEnergyRating": "D",
      "currentEnergyEfficiency": 58
    }
  }
}
```

**Incoming (new EPC):**
```json
{
  "energyEfficiency": {
    "certificate": {
      "currentEnergyRating": "C",
      "currentEnergyEfficiency": 72
    }
  }
}
```

**Result:**
```json
{
  "energyEfficiency": {
    "certificate": {
      "currentEnergyRating": "C",
      "currentEnergyEfficiency": 72
    }
  }
}
```

Both leaf values overwritten. Structure preserved.

### A.3 Array Replacement

**Base state:**
```json
{
  "energyEfficiency": {
    "recommendations": [
      { "measure": "Loft insulation", "rating": "A" },
      { "measure": "Double glazing", "rating": "B" }
    ]
  }
}
```

**Incoming (updated recommendations):**
```json
{
  "energyEfficiency": {
    "recommendations": [
      { "measure": "Solar panels", "rating": "A" },
      { "measure": "Heat pump", "rating": "A" },
      { "measure": "Loft insulation", "rating": "A" }
    ]
  }
}
```

**Result:**
```json
{
  "energyEfficiency": {
    "recommendations": [
      { "measure": "Solar panels", "rating": "A" },
      { "measure": "Heat pump", "rating": "A" },
      { "measure": "Loft insulation", "rating": "A" }
    ]
  }
}
```

Entire array replaced. No element-level merge.

### A.4 Explicit Null

**Base state:**
```json
{
  "heating": {
    "heatingSystem": {
      "heatingType": "Central heating",
      "centralHeatingDetails": {
        "fuelType": "Mains gas"
      }
    }
  }
}
```

**Incoming (explicitly null out details):**
```json
{
  "heating": {
    "heatingSystem": {
      "centralHeatingDetails": null
    }
  }
}
```

**Result:**
```json
{
  "heating": {
    "heatingSystem": {
      "heatingType": "Central heating",
      "centralHeatingDetails": null
    }
  }
}
```

The `null` is an explicit signal: "this field has been cleared." Dependency pruning may also remove it if the schema discriminator makes it invalid, but the explicit null takes effect first.

---

## Appendix B: Full Composition Example

A complete worked example showing composition of a realistic transaction from VCs through to v4 and v3 state. VC 1 answers no instrument and is shown as issued. For VCs 2 to 5, the facts their responses give are shown at their paths (step 0 of §4.1).

### B.1 Input: Five VCs for a Transaction

**VC 1 — Transaction metadata (the platform):**
```json
{
  "type": ["VerifiableCredential", "TransactionCredential"],
  "issuer": "did:web:platform.example.com",
  "validFrom": "2026-03-15T10:00:00Z",
  "credentialSubject": {
    "id": "did:web:platform.example.com:transactions:tx-42",
    "status": "active",
    "saleContext": {
      "numberOfSellers": 1,
      "outstandingMortgage": "Yes",
      "existingLender": "Nationwide"
    }
  }
}
```

**VC 2 — Property information form (the seller):**
```json
{
  "issuer": "did:key:z6Mkh...seller",
  "validFrom": "2026-03-16T14:00:00Z",
  "facts": {
    "id": "urn:pdtf:uprn:100023456789",
    "address": {
      "line1": "42 Oak Lane",
      "town": "Ludlow",
      "postcode": "SY8 1AA"
    },
    "heating": {
      "heatingSystem": {
        "heatingType": "Central heating",
        "centralHeatingDetails": {
          "fuelType": "Mains gas",
          "boilerAge": "3-6 years old"
        }
      }
    },
    "buildInformation": {
      "propertyType": "Detached",
      "approximateAge": "1900-1929"
    }
  }
}
```

**VC 3 — EPC data (trusted proxy):**
```json
{
  "issuer": "did:web:adapters.propdata.org.uk:epc",
  "validFrom": "2026-03-17T09:00:00Z",
  "facts": {
    "id": "urn:pdtf:uprn:100023456789",
    "energyEfficiency": {
      "certificate": {
        "certificateNumber": "1234-5678-9012-3456-7890",
        "currentEnergyRating": "C",
        "currentEnergyEfficiency": 72,
        "lodgementDate": "2026-03-15"
      }
    }
  }
}
```

**VC 4 — Title data (HMLR proxy):**
```json
{
  "issuer": "did:web:adapters.propdata.org.uk:hmlr",
  "validFrom": "2026-03-17T10:00:00Z",
  "facts": {
    "id": "urn:pdtf:titleNumber:AB12345",
    "registerExtract": {
      "titleNumber": "AB12345",
      "tenure": "Freehold",
      "proprietorship": {
        "owners": [{ "name": "Jane Smith", "address": "42 Oak Lane, Ludlow" }]
      },
      "priceHistory": [
        { "date": "2018-05-14", "price": 320000 }
      ]
    },
    "titleExtents": "{\"type\":\"Feature\",\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[]}}",
    "ownership": {
      "ownershipType": "Freehold"
    }
  }
}
```

**VC 5 — Person's own details (the seller):**
```json
{
  "issuer": "did:key:z6Mkh...seller",
  "validFrom": "2026-03-15T09:00:00Z",
  "facts": {
    "id": "did:key:z6Mkh...seller",
    "name": {
      "first": "Jane",
      "last": "Smith"
    },
    "contact": {
      "email": "jane@example.com",
      "phone": "07700900000"
    }
  }
}
```

### B.2 Composition Steps

**Step 1 — Group by entity:**

| Entity ID | VCs |
|-----------|-----|
| `did:web:platform.example.com:transactions:tx-42` | VC 1 |
| `urn:pdtf:uprn:100023456789` | VC 2, VC 3 |
| `urn:pdtf:titleNumber:AB12345` | VC 4 |
| `did:key:z6Mkh...seller` | VC 5 |

**Step 2 — Compose each entity group:**

Property (VC 2 + VC 3, sorted by validFrom):
- Apply VC 2 (the seller's form): address, heating, buildInformation
- Apply VC 3 (EPC proxy): energyEfficiency
- No conflicts (different paths)
- Dependency pruning: heatingType = "Central heating" → centralHeatingDetails valid ✓

Transaction (VC 1 only): direct use of credentialSubject.

Title (VC 4 only) and Person (VC 5 only): the facts as they stand.

**Step 3 — Assemble v4 state:** See §4.4 for the output shape (this example produces a subset of that structure).

### B.3 V3 Conversion

From the v4 state, the v3 composer:

1. Flattens `properties["urn:pdtf:uprn:100023456789"]` → `propertyPack`
2. Converts `titles["urn:pdtf:titleNumber:AB12345"]` → `propertyPack.titlesToBeSold[0]`
3. Moves `transaction.saleContext.numberOfSellers` → `propertyPack.ownership.numberOfSellers`
4. Moves `titles[...].ownership.ownershipType` → `propertyPack.ownership.ownershipsToBeTransferred[0].ownershipType`
5. Reconstructs `participants[]` by walking the roster and attaching `role: "Seller"` and `sellersCapacity` from each SellerCapacity credential (no representations or offers in this example)
6. Adds `propertyPack.uprn = "100023456789"`

**Result:** A v3 `combined.json` that matches what `composeStateFromClaims` would produce from the equivalent pathKey:value claims.

---

## Appendix C: Dependency Graph for Common PDTF Discriminators

A non-exhaustive list of discriminator patterns in the PDTF schema that the pruning pass must handle:

| Discriminator Path | Values | Dependent Branches |
|-------------------|--------|-------------------|
| `heating.heatingSystem.heatingType` | "Central heating" | `centralHeatingDetails` |
| | "Storage heaters" | `storageHeaterDetails` |
| | "Other" | `otherHeatingDetails` |
| | "None" | *(no dependents)* |
| `ownership.ownershipType` | "Leasehold" | `leaseholdInformation` |
| | "Commonhold" | `commonholdInformation` |
| | "Freehold" | *(no dependents)* |
| `waterAndDrainage.waterSupplyType` | "Mains" | `mainsWaterDetails` |
| | "Private" | `privateWaterDetails` |
| `electricity.electricitySupplyType` | "Mains" | `mainsElectricityDetails` |
| | "Off-grid" | `offGridDetails` |
| `alterationsAndChanges.planningPermission.required` | "Yes" | `planningPermissionDetails` |
| | "No" | *(no dependents)* |
| `alterationsAndChanges.buildingRegulations.required` | "Yes" | `buildingRegulationsDetails` |
| | "No" | *(no dependents)* |
| `insurance.buildingInsurance.hasInsurance` | "Yes" | `insuranceDetails` |
| | "No" | `noInsuranceReason` |
| `parking.parkingArrangements` | "Garage" | `garageDetails` |
| | "Driveway" | `drivewayDetails` |
| | "Allocated space" | `allocatedSpaceDetails` |

**Note:** This table is illustrative. The authoritative list comes from walking the actual JSON Schemas. The implementation must discover discriminators dynamically, not from a hardcoded list.

---


