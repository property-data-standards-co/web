---
title: "11 Exchange and API Design"
description: "PDTF 2.0 specification document."
---


**Version:** 0.4 (Draft)
**Date:** 2 January 2027
**Author:** Ed Molyneux
**Status:** Draft. The exchange model is a working assumption, held open by consultation Q-EXCHANGE
**Parent:** [00 — Architecture Overview](/specs/00-architecture-overview/)

**Changes in v0.4:** What an offer opens is described by each credential's terms of use and not by kinds of data (§4.3), and a deposit without a usable access policy is refused (§6.1), following [02 §7.1](/specs/02-vc-data-model/) (D46). §4.3.1 (new) proposes that an offer opens restricted data once its buyer is identified (D45, not decided). §7.4 (new) limits bulk copying, and leaves a party's access to its own sale without a limit (D44). §7.1: a read from a repository outside a transaction names a subject. §9.3, §11 and §14 follow.

**Changes in v0.3:** §4.2 says which key signs a role presentation, by reference to [02 §9](/specs/02-vc-data-model/), and sets its longest life. §13 points to the roles of [15 §1](/specs/15-conformance-testing/).

**Changes in v0.2:** The record of a transaction has one home, which may be a repository and not the orchestrator (§3.1, D41), and can move (§8.1). An account holder can give their provider a standing permission to read for them (§4.8, D42). `/parties` moves from the transaction's endpoint to the orchestrator's (§8). §7.3 says how copies for several parties are kept apart.

---

## 1. Purpose

This sub-spec states how credentials are requested, delivered, read and kept up to date between the systems that take part in a sale. It answers three questions: which protocol serves which exchange (§2), what each role offers (§3), and how each operation works (§4 to §10).

### 1.1 Scope

It covers the interface between systems: orchestrators, repositories, data providers, account providers and relying parties ([00 §6.6](/specs/00-architecture-overview/)). It defers to:

- [02 §7](/specs/02-vc-data-model/) for who may read a credential. This sub-spec says how a requester shows who it is and what its role reaches, not what each credential's policy then allows.
- [03 §6.5](/specs/03-did-methods/) for subject discovery.
- [04](/specs/04-openid-federation/) for whether an issuer is authorised.
- [14](/specs/14-credential-revocation/) for status, refresh triggers and the rule that an event is never a source of truth.

It does not cover encrypted replication between platforms ([00 §12.4](/specs/00-architecture-overview/)), which stays a target for sub-spec 12, or the price and terms on which a provider supplies data.

### 1.2 Normative References

| Reference | Used for |
|---|---|
| [FAPI 2.0 Security Profile](https://openid.net/specs/fapi-security-profile-2_0-final.html) | Security of every authorised call (§4) |
| [RFC 7523](https://www.rfc-editor.org/rfc/rfc7523) JWT client authentication and authorisation grants | Proving who a system is, and presenting a role credential for a token (§4) |
| [RFC 9449](https://www.rfc-editor.org/rfc/rfc9449) DPoP | Tokens usable only by the system they were issued to (§4) |
| [RFC 9728](https://www.rfc-editor.org/rfc/rfc9728) Protected Resource Metadata | Finding the authorisation server for an endpoint (§4) |
| [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457) Problem Details | Errors (§11) |
| [OpenID Shared Signals Framework 1.0](https://openid.net/specs/openid-sharedsignals-framework-1_0-final.html), with [RFC 8417](https://www.rfc-editor.org/rfc/rfc8417), [RFC 8935](https://www.rfc-editor.org/rfc/rfc8935), [RFC 8936](https://www.rfc-editor.org/rfc/rfc8936) and [RFC 9493](https://www.rfc-editor.org/rfc/rfc9493) | Events (§9) |
| [OpenID4VCI 1.0](https://openid.net/specs/openid-4-verifiable-credential-issuance-1_0.html) and [OpenID4VP 1.0](https://openid.net/specs/openid-4-verifiable-presentations-1_0.html) | Exchanges with a wallet (§10) |

An OpenAPI description of the operations PDTF defines is in `api/openapi.yaml` in the specification repository. Where it and this text differ, this text governs.

---

## 2. Which Protocol Serves Which Exchange

:::caution[Working assumption: provisional, consultation Q-EXCHANGE]
This section is the single statement of the exchange model. It is held open by consultation [Q-EXCHANGE](/consultation/#q-exchange). [00 §4.5](/specs/00-architecture-overview/) and every other sub-spec defer to it.
:::

> **Decision D37:** Systems exchange credentials through one small property API. OpenID4VCI and OpenID4VP serve exchanges with a wallet: a person who holds their own key, or an identity from another framework.

The credential is the same on every route. Its signature, issuer authority, status and access policy are checked in the same way whichever protocol delivered it, so the choice of protocol never changes what can be trusted.

### 2.1 The Division

| Exchange | Protocol | Section |
|---|---|---|
| A system reads credentials, or state composed from them | Property API | §7 |
| A system asks a data provider for data about a property or title | Property API | §5 |
| A provider delivers a credential to whoever holds the record | Property API | §6 |
| A system learns that something changed | Shared Signals events | §9 |
| A system proves its role to another system | OAuth, with a `vp+jwt` as the grant | §4 |
| A person presents an identity credential from another framework | OpenID4VP | §10 |
| A person holding their own key presents a PDTF credential | OpenID4VP | §10 |
| A credential is issued into a person's wallet | OpenID4VCI | §10 |

### 2.2 Reasons

The OpenID protocols were designed for a wallet that receives credentials about its holder and presents them with the holder's approval. That fits a person. It does not fit most exchanges in a sale, where a property has no wallet, the credential's subject is often not its holder ([02 §9](/specs/02-vc-data-model/)), and both ends are servers. In OpenID4VCI 1.0:

- a request selects one of the credential configurations an issuer publishes, with no standard field for the property or title the credential is to be about;
- a result that takes days is collected by the wallet polling a deferred endpoint, with no callback;
- an issuer cannot deliver a credential, only offer one for the wallet to collect;
- the notification endpoint runs from wallet to issuer, and how an issuer signals that a credential needs refreshing is out of scope.

Each gap could be closed by an extension, but the result would be a PDTF protocol carried inside OpenID4VCI, and a general-purpose wallet would not implement it.

What PDTF defines itself is kept to the calls that are specific to property. Identity, authorisation, events, errors and trust all use existing standards.

### 2.3 Strongest Counter-Argument

A sector API can cut property data off from the wider credential ecosystem, and every change to it has to be coordinated across the sector (R-ALIGNMENT, R-EXTENSION). Three things limit that here. The credential stays a standard one, so any account provider can place it in a wallet through §10. The API carries credentials and does not describe their contents, so a new instrument needs no change to it. And no data provider or relying party has to support OpenID4VCI or OpenID4VP to take part, while none is prevented from doing so.

### 2.4 What Would Change It

- OpenID4VCI, or a published profile of it, gains a standard way to name a subject and to deliver a credential later. Ordering and delivery would then move to it.
- Implementers show that OpenID4VP works between servers at sector volumes with no extension.
- A general protocol for exchanging credentials between organisations matures. Two were considered. The Eclipse Decentralized Claims Protocol has the closest shape, a request that is acknowledged and later answered by delivery into the holder's store, and §5 and §6 follow that pattern. It is designed to establish who a participant is, and has no way to name a property. W3C VCALM is a Working Draft.

---

## 3. What Each Role Offers

Seven operations cover the exchanges between systems.

| Operation | Purpose | Section |
|---|---|---|
| **Find** | Learn which repositories hold something about a property or title | [03 §6.5](/specs/03-did-methods/) |
| **Prove** | Obtain an access token by proving identity and, where needed, role | §4 |
| **Order** | Ask a provider for a response to an instrument, new or refreshed | §5 |
| **Deposit** | Deliver a signed credential to the system holding the record | §6 |
| **Read** | Fetch credentials, or composed state | §7 |
| **Run** | Open a transaction, admit and remove parties | §8 |
| **Watch** | Be told when something changes | §9 |

An organisation offers the operations of the roles it holds.

| Role | Offers | Optional |
|---|---|---|
| **Relying party** | Nothing | An address to receive events; it can poll instead |
| **Data provider**, primary source | A signing key, a status list and its federation entry | Order, Watch |
| **Data provider**, proxy | As a primary source, and Order | Watch |
| **Account provider** | Hosted DIDs, sign-in and signing for the people and firms it serves | OpenID4VCI and OpenID4VP for their wallets |
| **Orchestrator** | Prove and Run for its transactions. Deposit, Read and Watch too, unless a repository is the home of the record (§3.1) | OpenID4VP, for a person who joins with a wallet |
| **Repository** | Prove, Find, Deposit, Read and Watch for what it holds | |

- An orchestrator, and a repository, MUST offer every operation listed for its role.
- A proxy MUST offer Order, because it holds data only when asked to fetch it.
- A system MUST advertise each operation it offers through the service types of [03 §6](/specs/03-did-methods/), so that no address has to be agreed in advance.

### 3.1 One Home for Each Record

:::caution[Working assumption: provisional, consultation Q-EXCHANGE]
This section is the single statement of where the record of a transaction is held. It is part of the exchange model held open by consultation [Q-EXCHANGE](/consultation/#q-exchange).
:::

> **Decision D41:** The record of a transaction has one home at a time, named in the Transaction DID document. Every party reads it there. Systems do not mirror each other's records.

The home is the system that holds every credential deposited for the transaction. It is the orchestrator, or a repository the orchestrator has chosen. Different transactions can have different homes, and one repository can be the home for the transactions of many orchestrators.

- The Transaction DID document MUST list exactly one `PdtfTransactionEndpoint`, and it MUST be the home's. Where the home is not the orchestrator, the service entry MUST name the home's DID in `heldBy` ([03 §6.1](/specs/03-did-methods/)).
- The home MUST offer Prove, Deposit, Read and Watch for the record. The orchestrator MUST offer Run, whoever holds the record.
- A home other than the orchestrator MUST hold the `repository` Trust Mark ([04 §5](/specs/04-openid-federation/)).
- The home decides access under §4.3 and §4.4 from the credentials it holds. It does not admit parties, and the orchestrator does not decide what the home may serve.
- The home MUST return each credential exactly as it was deposited, including a response to an instrument it does not recognise. There is no other complete copy to correct it from.

**Running a sale gives no right to read its record.** Where the home is elsewhere, an orchestrator reads as any other system does, for the parties it serves. It receives the evidence it needs to admit a party with the request (§8). An orchestrator MUST NOT issue a TransactionRole credential to itself.

**Why not mirror.** Two complete copies have to be kept in step, and each system then holds credentials that none of its own parties may read, so the receiving system and not the home decides what is shown (R-COPIES, R-MINIMISATION). With one home, a party's access is decided in one place, each time it asks.

**The cost** is dependence on the home. While it is unavailable, a party has only what it has already read, and a credential lost there is lost to everyone but its issuer. A depositor SHOULD keep each credential it deposits until it has read it back, and can retry safely, because depositing twice is harmless (§6.2).

---

## 4. Proving Identity and Role

### 4.1 Security Profile

Every call that needs authorisation uses OAuth 2.0 under the FAPI 2.0 Security Profile. Where FAPI 2.0 offers alternatives, PDTF fixes one, so that two implementations agree without negotiation:

- A client MUST authenticate with `private_key_jwt`. Its `client_id` is its DID, and the key is one listed under `authentication` in its DID document ([03 §5.2](/specs/03-did-methods/)). Nothing is registered in advance and no secret is shared.
- Access tokens MUST be sender-constrained with DPoP.
- An endpoint that refuses a call for want of a token MUST identify its authorisation server as RFC 9728 describes.

Where a firm's account provider holds its key, the provider signs the client assertion and the DPoP proof key stays with the firm's own software.

A DID proves identity and nothing else. Any DID can authenticate, and one with no role can read only `public` credentials, and any `partyOnly` one that names it in `recipients` ([02 §7.7](/specs/02-vc-data-model/)). That keeps entry open without opening the data.

### 4.2 Two Kinds of Token

**Identity token.** The client uses the client credentials grant. The token says which DID is calling. It is enough wherever the system being called can work out the caller's role from relationship credentials it already holds, which is the ordinary case for an orchestrator or a repository holding the transaction. The system checks those credentials, and their status, when it answers each call.

**Role token.** Where the system being called does not hold them, for example a data provider or a repository outside the transaction, the client presents its relationship credentials in the token request:

```http
POST /token HTTP/1.1
Host: auth.search-provider.example.com
Content-Type: application/x-www-form-urlencoded
DPoP: eyJ0eXAiOiJkcG9wK2p3dCIs...

grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer
&assertion={vp+jwt holding the role credential}
&client_assertion_type=urn:ietf:params:oauth:client-assertion-type:jwt-bearer
&client_assertion={JWT signed by the client's key}
```

- The assertion MUST be a `vp+jwt` ([02 §9](/specs/02-vc-data-model/)) whose `holder` is the party the relationship credentials name, signed with the key that [02 §9](/specs/02-vc-data-model/) requires, and with the authorisation server as `aud`. Its `exp` MUST be no more than five minutes after its `iat`.
- It MUST carry the `nonce` the authorisation server supplied. The server supplies it in the `DPoP-Nonce` header of [RFC 9449 §8](https://www.rfc-editor.org/rfc/rfc9449#section-8), and the same value serves both proofs.
- The authorisation server MUST verify each presented credential in full: signature, issuer authority, validity and status, failing closed if status cannot be checked ([14 §13](/specs/14-credential-revocation/)).
- The token MUST be limited to the transactions that the presented credentials reference, and to what the caller's role reaches in them (§4.4).
- A role is counted only on the conditions of §4.3, whether its credentials are presented or already held. A representative therefore also presents the credential that gives its client a role. That one names the client and not the caller, and serves only as evidence.

### 4.3 When a Role Counts

:::caution[Working assumption: provisional, consultation Q-ACCESS-CONTROL]
§4.3 and §4.4 state how a system decides that a caller holds a role and what that role reaches. They follow the graph-based option of consultation [Q-ACCESS-CONTROL](/consultation/#q-access-control). What the role may then read is decided by [02 §7](/specs/02-vc-data-model/).
:::

A system MUST count a role for access when both of these hold:

1. **The relationship.** The caller is the party named in a relationship credential that references the transaction, was issued by the party its type requires ([02 §3](/specs/02-vc-data-model/)), and is valid and unrevoked.
2. **The client.** Where the role is to act for someone, under a Representation, the represented party also holds a role in the transaction that counts under this section. A representative's access therefore ends when their client's does.

A caller that fails either is treated as holding no role. It can still read `public` credentials, and any `partyOnly` one that names it in `recipients` ([02 §7.7](/specs/02-vc-data-model/)).

**An offer counts as soon as it is made.** A buyer issues their own Offer ([02 §3.7a](/specs/02-vc-data-model/)), and it gives them the role of Prospective Buyer without waiting for the seller or the orchestrator to agree (D38). A serious bidder can then read what issuers have shared with the parties to the sale before the offer is accepted, and no one stands between a buyer and a sale (R-PARTICIPATION).

**The cost** is that anyone willing to sign an offer can read every credential about the sale whose issuer set `transactionParticipants`. What that amounts to depends wholly on the terms each issuer chose, and no kind of data is opened as such. Three things limit that. The offer is signed under the buyer's DID, so there is a record of who made it. Each read can be recorded against that DID (§13). And an issuer that wants a fact kept from bidders makes it `roleRestricted` or `partyOnly`, or names its `recipients` ([02 §7.3, §7.7, §7.9](/specs/02-vc-data-model/)).

#### 4.3.1 An Identified Buyer

:::caution[Proposed: not decided]
This section is a proposal in this draft, held open by consultation [Q-ACCESS-CONTROL](/consultation/#q-access-control). Without it, any signed offer opens restricted data.
:::

> **Decision D45 (proposed):** An offer opens restricted data once its buyer is identified: a verified identity is linked to the DID that signed it. For a buyer who is already identified, that is as soon as the offer is made.

**It gates the data, not the offer.** Here and below, restricted data means any credential whose issuer did not mark it `public`, and being identified opens only what the credential's own terms allow a Prospective Buyer. Anyone can make an offer, and the seller sees it. Until the buyer is identified the role of Prospective Buyer reaches only `public` credentials. When proof arrives the rest opens, with no further step and nobody's approval.

**What counts as identified.** The system holding the record accepts either of these about the buyer's DID, if it is valid, unrevoked and from an issuer authorised for it:

- an IdentityBinding credential ([02 §3.9](/specs/02-vc-data-model/)), which SHOULD be used where there is one, because it says that a check was made and shows none of its results;
- a check credential answering the identity check instrument ([02 §3.10](/specs/02-vc-data-model/)), if it reports the person's identity as confirmed.

The buyer, or their account provider for them, sends it with the offer or later. The system uses it only for this test. It MUST NOT pass it to another party on the strength of the offer. The seller learns that the buyer is identified, and not who checked or what was found.

**One check serves many offers.** The proof is about a person and names no sale, so a buyer is checked once and can use it for every offer until it expires or is revoked. Nobody pays for a check for each property.

**Joint buyers.** Each signs a credential of their own about the offer ([02 §3.7a](/specs/02-vc-data-model/)), and each reads under their own DID. Each is therefore identified separately, and one who is not yet identified does not hold up the other.

**Companies.** Where the buyer is an organisation, two things are needed: an account provider, or a registration in the organisation's DID document that the system can confirm, establishes which organisation it is; and the person who signs for it is identified as above. The offer records the organisation as buyer and not that person.

**It is not a due diligence check.** It establishes that a real, traceable person stands behind the offer. Whether a firm can rely on it for its own obligations is a separate question ([02 §7.8](/specs/02-vc-data-model/)).

**The cost** falls on a buyer with no check, who has to complete one before reading anything an issuer shared with the parties to the sale. That is a step between a buyer and a sale, and it excludes someone who cannot prove their identity by the accepted means. Against that, sellers' restricted data is open only to people who can be held to account, and the limit per person in §7.4 has real effect.

### 4.4 What a Role Reaches

A role gives a party a way into one transaction. From there it can follow the graph, and each credential's policy is checked at every step. A role in a transaction reaches credentials about:

- the Transaction itself;
- the Property and the Titles of that Transaction;
- the relationships that reference it;
- the Persons and Organisations that hold those relationships.

It reaches nothing else. A person's other sales, and another property a firm also acts on, are outside it, even where the same system holds them.

A system outside the transaction cannot work out the second of these from a relationship credential, which names the sale and not the property. It needs the TransactionCredential, whose `property` and `titlesToBeSold` are signed by the orchestrator. It may already hold it, or the caller presents it beside the relationship credential. The system MUST refuse a subject that the TransactionCredential does not name.

A party can present only what it may read, so an orchestrator SHOULD set the access policy of the TransactionCredential to admit every role that will need to read from other systems. A party that cannot read it reads through the orchestrator instead.

**Example: a lender reads a title held by a separate repository.**

1. The buyer's offer is accepted. The orchestrator issues the lender a TransactionRole credential, and the lender reads the TransactionCredential.
2. The lender asks the repository for credentials about the title, is refused for want of a token, and learns which authorisation server to use.
3. It presents both credentials in a token request (§4.2), authenticated with the key in its DID document. The server checks both signatures and statuses, that both name the same transaction, and that the orchestrator controls its DID.
4. It receives a token that works for five minutes, only with its own key, and only for that sale's property and titles.
5. The repository applies the title credential's access policy to the role `Lender`, and returns the credential or `404 Not Found`.
6. If the sale falls through, the orchestrator revokes the lender's role credential, and the lender's next token request fails.

### 4.5 Lifetime

A role can end at any time, and a token must not outlive it. A role token MUST expire no later than the cached status it was issued on, which is five minutes by default ([14 §5](/specs/14-credential-revocation/)), unless the system checks the role credential's status again on each call. A client obtains a new token by presenting again.

### 4.6 A Presentation Is Not an Access Token

A client MUST NOT send a presentation with each data request in place of a token, and a system MUST NOT accept one there. A presentation is long, is replayable unless every request has a fresh nonce, and discloses the credentials it holds to every endpoint that sees it. The OpenID4VP 1.1 working draft says the same of its own VP Token.

### 4.7 People

A person does not call these operations directly. They act through software, in one of two ways:

- **Through their account provider.** The person signs in to the provider with the authorization code flow under FAPI 2.0. The provider then signs what the person does, or obtains tokens under the person's DID ([02 §3.2.1](/specs/02-vc-data-model/)).
- **With their own wallet.** The system asks for the relationship credential with OpenID4VP (§10) and, having verified it, starts a session for that person, which lasts no longer than §4.5 allows a token.

### 4.8 Reading While a Person Is Away

:::caution[Working assumption: provisional, consultation Q-ACCESS-CONTROL]
This section is the single statement of how an account provider may read for a person who is not signed in. It is held open with the access rules by consultation [Q-ACCESS-CONTROL](/consultation/#q-access-control).
:::

> **Decision D42:** An account holder can give their account provider a standing permission to read and watch on their behalf. It never extends to making a statement in their name.

A provider may sign a person's statements only when that person acts ([06 §3.2](/specs/06-key-management/)). Moving a sale forward for them also means reading at other times. For example, a provider fetches a new search result overnight, runs its review of the sale again, and alerts the seller that something needs their attention. That needs a permission the account holder controls.

- The account holder gives the permission in an authenticated session. For a firm, a person authorised to act for the firm gives it. The provider MUST show them whether it is in force.
- It covers the transactions the holder names, or all those they take part in, and the provider MUST say which.
- It allows the provider to obtain identity tokens (§4.2) under the holder's DID, and to use them only to read (§7) and watch (§9). It does not allow a deposit, an order, a presentation or a request to join in the holder's name. What the provider does with what it has read, such as reviewing it or sending an alert, it does as itself.
- It gives no access the holder does not have, and ends for a transaction when their role in it ends (§4.3).
- The holder can withdraw it at any time. The provider MUST then stop reading and remove the holder's event subscriptions.
- The provider MUST record each use, and MUST show the holder that record on request.

A system that receives the call cannot tell whether the person is present, so these duties rest on the account provider, and are for the policy of the `account-provider` Trust Mark ([04 §5.4](/specs/04-openid-federation/)) to enforce (§14, question 11).

### 4.9 Public Credentials

A system MUST serve `public` credentials without a token. It MAY limit the rate at which it does so.

### 4.10 Review Needed

The FAPI 2.0 profile permits other grants, and notes that only the authorization code and CIBA flows had received detailed security analysis when it was written. The two grants of §4.2, client credentials and the JWT bearer grant with a presentation as its assertion, are outside that analysis. They need a security review before production use (§14, question 2).

---

## 5. Orders

An order asks a data provider for a response to an instrument ([02 §4.4](/specs/02-vc-data-model/)) about one subject. It serves a first request and a refresh alike, and a proxy and a primary source alike.

### 5.1 Request

A provider advertises its order endpoint as `VcIssuanceEndpoint`, listing the instruments it accepts ([03 §6.3](/specs/03-did-methods/)).

```json
{
  "requestId": "6b0f7c1e-3f0e-4a53-9a5e-0d6b6b2f7c11",
  "instrument": "https://trust.propdata.org.uk/schemas/instruments/con29r.json",
  "subject": "urn:pdtf:uprn:100023456789",
  "transaction": "did:web:platform.example.com:transactions:abc123",
  "deliverTo": "did:web:platform.example.com:transactions:abc123",
  "reference": "SMITH-0042"
}
```

| Field | Required | Meaning |
|---|---|---|
| `requestId` | Yes | A UUID the client chooses. Repeating it returns the same order and never creates a second |
| `instrument` | Yes | The instrument to be answered |
| `subject` | Yes | The entity it is to be about |
| `transaction` | No | The sale it is for, where it is for one |
| `deliverTo` | No | The DID to deliver to. Without it, the client collects the result |
| `recipients` | No | Parties to name in `termsOfUse.recipients` ([02 §7.7](/specs/02-vc-data-model/)) |
| `relyingParty` | No | The party that asks to rely on the result ([02 §7.8](/specs/02-vc-data-model/)) |
| `refreshes` | No | The `id` of a credential this order would bring up to date |
| `reference` | No | The client's own reference, returned unchanged |

- `deliverTo` is a DID and never a URL. The provider MUST resolve it and deliver only to an endpoint its DID document advertises. That prevents an order from directing data to an address nobody has vouched for.
- A provider MUST state the evidence it needs before it accepts an order, such as a role credential or a person's agreement to a check, and MUST NOT require more than it has stated.

### 5.2 Answer

| Response | When |
|---|---|
| `200 OK`, with the credential | The provider can answer at once |
| `202 Accepted`, with the order and its `Location` | The answer will take time |
| An error (§11) | The order is not accepted |

An order has one of these states:

| State | Meaning |
|---|---|
| `accepted` | Being worked on. `expectedBy` MAY say when it is likely |
| `fulfilled` | The credential has been issued. `credentials` lists its `id` |
| `unchanged` | A refresh found that the source has nothing newer. No credential is issued |
| `declined` | The provider will not answer it. `reason` says why |
| `cancelled` | Withdrawn by the client before it was fulfilled |

A provider MUST let the client that placed an order read its state, collect its result and, until it is fulfilled, cancel it. Where the client watches the provider's events (§9), the provider MUST send one when the state changes.

### 5.3 Fulfilment

1. The provider obtains the data, answers the instrument, and signs the credential. A proxy names its source in the evidence ([02 §6](/specs/02-vc-data-model/)).
2. Where the order has `deliverTo`, the provider deposits the credential there (§6). If the deposit cannot be completed, the client can still collect it.
3. The order becomes `fulfilled`.

Price, payment and service levels are agreed outside this interface. A provider that cannot accept an order until they are agreed declines it with a reason.

Any party may order from any provider whose evidence it can meet. An orchestrator can order on a party's behalf, but a provider MUST NOT require an order to come through one.

---

## 6. Deposits

A deposit hands a signed credential to a system that holds the record: an orchestrator for its transactions, or a repository. Data providers, account providers and parties all use it. It is how a seller's answers, a search result and an offer each reach a sale.

The credential is sent in its secured form, as `application/vc+jwt`, to the `/credentials` path of the transaction's `PdtfTransactionEndpoint`, the repository's `PdtfRepositoryEndpoint`, or a firm's `PdtfOrganisationEndpoint`.

### 6.1 Checks on Receipt

Before storing a credential, the receiving system MUST:

1. verify it as a relying party would: structure, including exactly one usable access policy ([02 §7.1](/specs/02-vc-data-model/)), signature, pinned contexts, schema, validity and status ([02 §9](/specs/02-vc-data-model/));
2. confirm that its issuer is authorised for what it states ([04 §7](/specs/04-openid-federation/));
3. confirm that it belongs to the record: its subject is an entity in the transaction's graph or one the repository holds, or it is a relationship that references the transaction, or a release of a credential it holds, which is checked as [02 §7.10](/specs/02-vc-data-model/) says.

The depositor need not be the issuer, because the checks are on the credential. A receiving system's checks do not replace those of a relying party, which MUST verify what it reads for itself.

### 6.2 Answer

| Response | When |
|---|---|
| `201 Created` | Stored |
| `200 OK` | The same credential was already held. Depositing twice is harmless |
| `409 Conflict` | A different credential with the same `id` is held |
| `422 Unprocessable Content` | A check failed. The error names it |

### 6.3 Duty to Accept

An orchestrator or repository that holds a record MUST NOT refuse a credential for it that passes §6.1 because of who issued it or who deposited it. Without that rule the system holding the record would decide whose data counts, and would be the point of refusal that R-PARTICIPATION tests for. It can limit size and rate, and it applies its own composition policy to what it has stored ([07 §7](/specs/07-state-assembly/)).

---

## 7. Reading

### 7.1 Credentials

`GET /credentials` returns the credentials the caller may read, in their secured form. It can be narrowed by `subject`, `instrument`, `type` or `issuer`.

- A read at a `PdtfRepositoryEndpoint` MUST name a `subject`. A repository MUST refuse one that does not, because the answer would be everything it holds.
- The system MUST apply [02 §7.5](/specs/02-vc-data-model/) and [§7.7](/specs/02-vc-data-model/) before any other filter.
- Where a credential exists that the caller may not read, the system MUST NOT say so. A request for it by `id` gets the same `404 Not Found` as one that does not exist.
- Results come in pages, and `next` leads to the following one. Each answer also carries a `cursor` marking where the read ended, which can be kept and passed later as `after`. The answer then holds only what has been added, or released to the caller ([02 §7.10](/specs/02-vc-data-model/)), since, and the identifiers of credentials whose status has changed since.

The `after` cursor is how a system recovers from missed events. It asks what has changed since it last looked, and needs no record of which events it received.

### 7.2 State

`GET /state/v4` and `GET /state/v3` return state composed from the same credentials under the same rules ([07](/specs/07-state-assembly/)), with provenance on request. `GET /entities/{entityType}/{id}` returns one entity of it. Composed state is a convenience. It is not signed by the issuers, so a party that needs to rely on a fact reads the credential behind it, which the provenance names.

### 7.3 Keeping Copies

A system that serves several parties to a sale can keep its own copy by watching (§9) and reading what changed. It receives only what its parties may see, so no credential is replicated to a system with no right to read it. Where it reads for a person who is not signed in, §4.8 applies. [02 §7](/specs/02-vc-data-model/) continues to apply to the copy. Encrypted replication ([00 §12.4](/specs/00-architecture-overview/)) is needed only where a system is to store credentials it may not read.

- Such a system MUST apply each party's access separately. What it read for one party MUST NOT be shown to another unless that party may read it too, for example where one system serves both the seller and the buyer.
- It MUST NOT offer its copy to others as the record. A party that asks is referred to the home (§3.1).
- When a party's access ends, its copy is no longer kept up to date. What was already read may be kept under that party's own retention duties ([14 §7.5](/specs/14-credential-revocation/)).

### 7.4 Bulk Copying

:::caution[Working assumption: provisional, consultation Q-ACCESS-CONTROL]
This section is the single statement of how a system guards against its contents being copied wholesale. It is held open with the access rules by consultation [Q-ACCESS-CONTROL](/consultation/#q-access-control).
:::

> **Decision D44:** Access to one property at a time is easy. Access to everything at once is not offered. A party's access to its own sale has no limit.

That a property is for sale, and the facts classified `public` about it, can be seen by anyone. A copy of the whole collection is different: it serves whoever takes it, and puts the details of every seller's home in a place they cannot see or control.

**What is never limited.** A system MUST NOT limit how much a party with a role reads about its own sale, or how often within reason, and this holds whether the party reads in person, through its account provider, or with any other software or agent acting for it. A seller preparing a pack for their own property has the Seller role from the start, and the whole of §4.4 with it.

**No way to list.** A system MUST NOT offer an operation that lists the transactions, properties or titles it holds to a caller that has no role on them. Find takes one identifier in full ([03 §6.5](/specs/03-did-methods/)), with no partial match, range or area. A Transaction DID is not guessable ([03 §4.3](/specs/03-did-methods/)).

**Limits count properties, not calls.** A system MUST limit the number of different properties and titles that one caller without a role on them can find, read or watch in a period. Someone looking for a home looks at dozens. A system copying the market looks at thousands.

- The caller counted is the person or firm, by DID, and not the account provider or software they use. Otherwise a provider serving many buyers would reach the limit on their behalf.
- A caller whose DID an accredited account provider hosts, or that is itself in the federation, has the standard limit. Calls with no token, or from a DID nobody has checked, MAY have a lower one, because such DIDs cost nothing to make.
- Limits MUST be published, and the same for every caller of the same kind. A system MUST NOT use them to disadvantage a competitor (R-PARTICIPATION).
- A caller that reaches a limit receives `limit-reached` (§11) and is told when it can ask again. It is slowed, and not shut out.

**Offers.** An offer opens a sale's restricted data as soon as it is made (§4.3, D38), or as soon as its buyer is identified under the proposal in §4.3.1, so offers made only to collect what issuers shared with the parties would be the most valuable route for a copier. A system MUST also limit the number of different sales that one person's unaccepted offers open in a period. An offer beyond the limit is still a valid offer. It is deposited, and the seller sees it. The access it would give waits until the period has passed, an earlier offer ends, or this one is accepted. The limit SHOULD be set where no genuine buyer would meet it.

**Use of what is read.** A system SHOULD publish terms for what it serves, which allow use for a sale, a purchase or the reader's own property, and rule out building a copy of the collection. Terms cover the service only. They cannot restrict a fact that its source publishes for reuse, and anyone may still obtain it from that source (R-PUBLIC).

**Consequences.** A system that finds a pattern of copying records the evidence, and MAY suspend that caller's access to sales in which it has no role. It gives the caller the reason and a way to challenge it. Where the caller holds a Trust Mark, the system reports it to the mark's issuer, and the mark's policy states when copying is a ground for withdrawal ([04 §10.5](/specs/04-openid-federation/)).

**What this does not stop.** A patient copier, or one using many identities, can still collect data slowly. These measures make that expensive and visible, and do not make it impossible. They rest most on how hard an identity is to obtain, which is the reason for the proposal in §4.3.1.

---

## 8. Running a Transaction

These operations are offered by the orchestrator ([00 §6.6.2](/specs/00-architecture-overview/)).

- **Open.** An authenticated party asks for a transaction about a property, at `/transactions` on the orchestrator's `PdtfOrchestratorEndpoint`. The orchestrator mints the Transaction DID, issues the TransactionCredential and returns the DID.
- **Join by credential.** A seller, a buyer, a giftor or a representative joins when the relationship credential that makes them one is deposited (§6). No separate request is needed.
- **Join by admission.** A party whose role rests on a TransactionRole credential, such as a lender, asks for it at `/parties` on the same endpoint, naming the transaction, with the evidence the orchestrator has published for that role. The orchestrator is the `controller` of the Transaction DID document. It issues the credential and deposits it at the home of the record (§3.1), or refuses with its reason and records the refusal.
- **Leave.** The credential that gave the role is revoked by its issuer ([14 §7](/specs/14-credential-revocation/)). Access ends with it, and so do that party's events.
- **Milestones.** The orchestrator records a change of status or a milestone by issuing a new TransactionCredential, which is read and watched like any other.

### 8.1 Moving the Record

The home of a record (§3.1) can change without changing the Transaction DID, because the DID belongs to the orchestrator and the home is an entry in its document.

1. The orchestrator instructs the old home, naming the new home's DID. The old home MUST confirm that the instruction comes from the `controller` of the Transaction DID.
2. The old home stops accepting deposits and answers them with `record-moved` (§11). It goes on answering reads.
3. The new home collects every credential in the record, including those that have been revoked. This is the one case in which a system reads a whole record without a role in the sale. It MUST be limited to the new home's DID and to that transaction.
4. The new home checks each credential as in §6.1, and both homes confirm that they hold the same set.
5. The orchestrator changes the `PdtfTransactionEndpoint` and `PdtfChangeNotification` entries to the new home's.
6. The old home answers reads until cached copies of the DID document have expired ([03 §7.3](/specs/03-did-methods/)), and `record-moved` after that. It then deletes its copy, except for what it holds for its own parties under §7.3 or must keep by law.

Cursors and event subscriptions belong to one home and do not move. A system that receives `record-moved` resolves the Transaction DID again, subscribes at the new home, and reads from the beginning.

The calls for steps 1 to 4 are not yet defined (§14, question 12). A change of orchestrator is a different matter, and remains open ([00 §6.6.2](/specs/00-architecture-overview/)).

---

## 9. Events

An event tells a system that something has changed and where to look. It carries no claims.

### 9.1 Mechanism

A system that offers Watch is a transmitter under the OpenID Shared Signals Framework 1.0, advertised as a `PdtfChangeNotification` service ([03 §6.4](/specs/03-did-methods/)). Events about a transaction come from the home of its record (§3.1), and the Transaction DID document lists that service. The framework supplies the rest: a receiver creates a stream, adds the subjects it wants to follow, and receives each event as a signed Security Event Token, either pushed to an address it gives (RFC 8935) or collected by polling (RFC 8936).

- A transmitter MUST support both push and polling. Polling lets a small firm take part without running a public endpoint.
- A transmitter MUST sign events with a key listed under `assertionMethod` in its DID document, so that no secret is exchanged to check them.
- A transmitter MUST NOT add a subject by default. A receiver hears only about what it asked for.

The subject is a transaction, a property or title, one credential, or an order, given as a `did` or `uri` identifier (RFC 9493).

### 9.2 Event Types

Event type identifiers begin `https://trust.propdata.org.uk/events/`.

| Event type | Sent when | Carries |
|---|---|---|
| `credential-available` | A credential about the subject has been issued or stored | Its `id` |
| `credential-status-changed` | A credential has been revoked, suspended or reinstated | Its `id` and new status |
| `parties-changed` | A party has joined or left | The `id` of the credential that did it |
| `order-changed` | An order has changed state | The order's identifier and new state |
| `access-ended` | The receiver can no longer read the subject, and its subscription has ended | Nothing further |

```json
{
  "iss": "https://platform.example.com",
  "jti": "0d0c9a4e-6a53-4c0f-8a3e-2b8f5d7f1b20",
  "iat": 1798761600,
  "aud": "did:web:lender.example.com",
  "sub_id": {
    "format": "did",
    "url": "did:web:platform.example.com:transactions:abc123"
  },
  "events": {
    "https://trust.propdata.org.uk/events/credential-available": {
      "credential": "urn:pdtf:vc:4f1d8f0e-7b7e-4d7c-8a55-2f0a4f6b9c31"
    }
  }
}
```

### 9.3 Who Is Told

- A transmitter MUST accept a subject only from a receiver that holds a role on it, or may read a credential about it.
- Subscriptions to properties and titles on which the receiver holds no role count towards the limits of §7.4.
- It MUST NOT send an event about a credential to a receiver that may not read that credential. An event would otherwise reveal that it exists.
- It MUST end a subscription when the receiver's access ends, and send `access-ended`.
- When a release opens a credential to a receiver ([02 §7.10](/specs/02-vc-data-model/)), it sends `credential-available` for the original. When the release is withdrawn, the receiver hears no more about that credential.
- A receiver that serves several parties subscribes once for each, so that each subscription can end on its own.

### 9.4 What an Event Is Worth

[14 §16.6](/specs/14-credential-revocation/) governs: an event is a prompt to look and never a source of truth. Events can be lost, repeated or arrive out of order. A receiver MUST ignore an event whose `jti` it has already handled, and SHOULD read with its `after` cursor (§7.1) at intervals, whether or not events arrive.

---

## 10. Wallets

OpenID4VCI and OpenID4VP serve people who hold credentials in a wallet, and credentials from other frameworks ([02 §15](/specs/02-vc-data-model/)).

**Presentation.** A system that needs a credential from a person's wallet asks with OpenID4VP 1.0 and a DCQL query. One query can ask for an identity credential in another format together with a PDTF relationship credential ([00 §4.5](/specs/00-architecture-overview/)).

**Issuance.** An account provider or data provider that issues into a person's wallet uses OpenID4VCI 1.0, with `/.well-known/openid-credential-issuer` metadata. The credentials worth holding in a wallet are those about the person's part in a sale, such as SellerCapacity, Offer and Representation. Supporting it is optional.

**Formats.** OpenID4VCI 1.0 offers `jwt_vc_json-ld`. OpenID4VP 1.0 has no identifier for a JSON-LD credential secured as `vc+jwt`, and the 1.1 working draft of 21 December 2026 adds none, so PDTF's profile note is still needed ([02 §13.4](/specs/02-vc-data-model/)).

**Into the sale.** A credential a person holds in a wallet reaches the sale by deposit (§6), once the person has agreed. From then on it is read and watched like any other.

---

## 11. Errors

Errors use Problem Details (RFC 9457). The `type` begins `https://trust.propdata.org.uk/problems/`.

| Type | Status | Meaning |
|---|---|---|
| `evidence-required` | 403 | The caller has not shown a role or other evidence the operation needs. The error lists what would satisfy it |
| `not-found` | 404 | Nothing by that identifier that the caller may see |
| `credential-conflict` | 409 | A different credential has that `id` |
| `record-moved` | 409 on a deposit, 410 on a read | The record has another home, or is moving to one (§8.1). Resolve the Transaction DID again |
| `order-closed` | 409 | The order is already fulfilled or declined, and cannot be cancelled |
| `credential-rejected` | 422 | A deposited credential failed a check, which the error names |
| `instrument-not-offered` | 422 | The provider does not answer that instrument |
| `limit-reached` | 429 | The caller has reached a limit of §7.4. `Retry-After` says when it can ask again |
| `subject-not-covered` | 422 | The provider has no source for that subject |

An error MUST NOT reveal that a restricted credential exists (§7.1).

---

## 12. Other Bindings and Version 1

### 12.1 AI Agents

The MCP binding of [00 §12.2](/specs/00-architecture-overview/) exposes the same operations. An MCP server accepts the tokens of §4 and applies the same access rules. An agent acts under the identity and roles of the party it works for, and gains no access of its own.

### 12.2 From the Version 1 API

| PDTF v1 (API 1.2.0) | PDTF 2.0 | What changes |
|---|---|---|
| `POST /transactions` | Open (§8) | Returns a DID |
| `GET /transactions/search` | Find ([03 §6.5](/specs/03-did-methods/)) | Asked of each repository |
| `GET /transactions/{id}` | `GET /state/v3` or `/state/v4` (§7.2) | Filtered by role |
| `GET /transactions/{id}/claims` | `GET /credentials` (§7.1) | Signed credentials; `after` cursor |
| `POST /transactions/{id}/claims` | `POST /credentials` (§6) | Checked on receipt, with a duty to accept |
| `POST /transactions/{id}/subscribe` | Watch (§9) | Events are signed and carry no claims |
| `DELETE /transactions/{id}/subscribe` | Remove the subject from the stream (§9.1) | |
| None | Order (§5) | New |
| None | Prove (§4) | New. Version 1 defines no security scheme |

A v1 webhook posts each new claim in full to the subscriber. An event here names the credential, and the subscriber reads it under its own access rules. That costs one more call, and means that a subscriber can never be sent something it may not read.

---

## 13. Privacy, Security and Conformance

**Records.** A system SHOULD record who read which credential and when, so that a data subject can be told ([16 §8.5](/specs/16-framework-ontology/)).

**Event traffic.** An event shows its receiver that something happened in a sale. Transmitters MUST use TLS, and SHOULD NOT include anything beyond the fields of §9.2.

**Orders.** An order tells a provider that a property is in a sale, where it names the transaction. A client SHOULD omit `transaction` where the provider does not need it.

**Conformance.** Each operation is testable separately, and an organisation claims conformance for the roles it holds ([15 §1](/specs/15-conformance-testing/)). Tests for this sub-spec have not been written. Those with priority are the refusals, which are the easiest to get wrong: a token that outlives its role, an event about a credential its receiver may not read, a restricted credential revealed by an error, a valid deposit refused because of its issuer, and a representative whose access outlives their client's.

---

## 14. Open Questions

| # | Question | Notes |
|---|---|---|
| 1 | Is the division of §2 right? | Consultation Q-EXCHANGE |
| 2 | Are the two grants of §4.2 sound under the FAPI 2.0 attacker model? | Needs an independent security review |
| 3 | Is the Shared Signals Framework proportionate for a small supplier? | To be tested by implementation. The simpler alternative is a signed webhook without stream management |
| 4 | Does the duty to accept (§6.3) need a limit, for example for a credential that is valid but plainly irrelevant? | Subject matching in §6.1 is the only test today |
| 5 | How does a person's agreement to a check travel with an order? | Related to scoped consent, [01 §9.2](/specs/01-entity-graph/) |
| 6 | Should a repository have to offer composed state, or only credentials? | Composition is the harder half to implement consistently |
| 7 | Should an offer open `transactionParticipants` data as soon as it is made? | Consultation Q-ACCESS-CONTROL. The alternatives are to wait for the orchestrator to admit the buyer, or for the seller to accept |
| 8 | How is the seller's answer to an offer recorded? | The buyer signs the offer and so its `status`. Nothing signed by the seller's side shows that an offer was accepted or rejected, so a system cannot confirm the step from Prospective Buyer to Buyer, or a rejection that should end access |
| 9 | Does a role in this sale reach facts about the property recorded in an earlier one? | §4.4 lets it, because Property and Title outlive a sale. An earlier seller's statements may need a narrower policy |
| 10 | How does a party outside the transaction gain access with a person's consent, for one purpose and a limited time? | Not specified. [01 §9.2](/specs/01-entity-graph/) |
| 11 | Should the home be able to see that a call rests on a standing permission (§4.8)? | It could be a signed credential from the account holder, which the home checks. That is stronger evidence than the provider's word, at the cost of another credential type |
| 12 | Which calls move a record from one home to another? | §8.1 states the rules. The instruction, the one-off read and the confirmation need operations of their own |
| 13 | What happens to a record whose home fails or closes without handing over? | Issuers can deposit again what they issued. Whether an encrypted spare copy should be required is open ([00 §12.4](/specs/00-architecture-overview/)) |
| 14 | Should an offer open restricted data only for an identified buyer (§4.3.1, D45)? | Proposed. Without it, a buyer who made their own `did:key` may have been checked by nobody, and can make another at no cost, so a limit per person does not bind them. Also to settle: the lowest level of assurance accepted, how old a check may be, and how a company's signatory shows authority to act for it |
| 15 | Who sets the limits of §7.4? | If each system sets its own, the strictest decides what a buyer can do. A floor set for the framework, for the `repository` and `orchestrator` marks, would prevent that |

---

## Appendix A: Decision Log

| ID | Decision | Status |
|----|----------|--------|
| **D37** | One property API between systems; OpenID4VCI and OpenID4VP for exchanges with a wallet | Working assumption (consultation Q-EXCHANGE) |
| **D38** | A buyer's Offer gives the role of Prospective Buyer, and the access that goes with any role, as soon as it is issued | Working assumption (consultation Q-ACCESS-CONTROL) |
| **D41** | The record of a transaction has one home at a time, the orchestrator or a repository it chooses, and is not mirrored | Working assumption (consultation Q-EXCHANGE) |
| **D42** | An account holder can give their provider a standing permission to read and watch, and never to sign statements | Working assumption (consultation Q-ACCESS-CONTROL) |
| **D44** | One property at a time is open to anyone it is public to; the whole collection is not offered; a party's access to its own sale is not limited | Working assumption (consultation Q-ACCESS-CONTROL) |
| **D45** | An offer opens restricted data once a verified identity is linked to the buyer who signed it | Proposed, not decided (consultation Q-ACCESS-CONTROL) |
