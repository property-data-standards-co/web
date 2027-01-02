---
title: Authentication & Exchange
description: How PDTF2 credentials are ordered, delivered, read and kept up to date between systems, and how access is decided.
---

A credential can be checked by anyone who holds it. This page explains how it gets to them: how systems ask for credentials, deliver them and read them, how each system proves who it is, and how the entity graph decides what it may see.

:::note[Draft and provisional]
The exchange model is a working assumption in [sub-spec 11](/specs/11-api-design/), open for consultation in [Q-EXCHANGE](/consultation/#q-exchange). How access is decided is open in [Q-ACCESS-CONTROL](/consultation/#q-access-control). Nobody has yet built against sub-spec 11.
:::

## Two kinds of exchange

| Exchange | Protocol |
|---|---|
| Between systems: a data provider, a conveyancer's software, a lender, a data hub | One small property API |
| With a person's wallet, or an identity from another framework | OpenID4VCI to issue, OpenID4VP to present |

The OpenID protocols were designed for a wallet that receives credentials about its holder and presents them with the holder's approval. That suits a person. It suits few exchanges in a sale, where a property has no wallet, both ends are servers, and a search can take days to come back.

The credential is the same on every route. Its signature, issuer authority, status and access policy are checked in the same way, so the choice of protocol never changes what can be trusted.

## The property API

Seven operations cover the exchanges between systems. Identity, authorisation, events and errors use existing standards.

| Operation | What it does |
|---|---|
| **Find** | Learn which repositories hold something about a property or title |
| **Prove** | Show who you are and, where needed, your role, in exchange for a short-lived access token |
| **Order** | Ask a data provider for a certificate, register entry or report, new or refreshed |
| **Deposit** | Deliver a signed credential to the system holding the record |
| **Read** | Fetch credentials, or state composed from them |
| **Run** | Open a transaction, and admit or remove parties |
| **Watch** | Be told when something changes |

An organisation offers only the operations its roles need. A relying party, such as a lender, offers none. Each endpoint is listed in a DID document, so no address has to be agreed in advance ([03 §6](/specs/03-did-methods/#6-service-endpoints)).

### Example: a local search

1. A conveyancer's software **orders** the search from a provider, naming the instrument, the property and the transaction to deliver to.
2. The provider accepts the order. Days later it has the results, signs the credential and **deposits** it with the transaction.
3. The system running the transaction checks the signature, the issuer's authority and the status, and stores it.
4. Every system **watching** the transaction receives a signed event. It names the new credential and carries no data from it.
5. Each system **reads** the credential under its own access rights, and verifies it for itself.

## How access is decided

OAuth carries the answer on each call. Signed credentials and their terms of use decide it.

1. **Who is calling?** The caller signs its OAuth login with the key in its DID document. There are no API keys to share.
2. **What is its role in this sale?** That comes from a relationship credential, such as a `Representation`, `TransactionRole` or `Offer`. A system that holds the transaction checks the credentials it already has. Anywhere else, the caller presents them once and receives a token that lasts about five minutes and works only with its own key.
3. **What does the role reach?** That transaction, its property and titles, and the parties to it. Nothing else.
4. **What may that role read?** Each credential's `termsOfUse` says, and it is checked on every read ([02 §7](/specs/02-vc-data-model/#7-terms-of-use)). The kind of data never decides it. A credential with missing or unclear terms is refused.

When a relationship credential is revoked, the access ends with it. A conveyancer's access also ends when their client's role does.

Terms can also name particular readers by their DID, whether or not they have a role. What is addressed to a person alone is closed to their representatives, unless that person says otherwise when they appoint them.

### Example: a seller's answers, reviewed first

1. A seller completes a property information form and signs it. Its terms let only their conveyancer read it, and let that conveyancer release it to the parties to the sale.
2. The conveyancer reviews the answers and signs a release.
3. The buyer's conveyancer is told that something new is available, and reads the form. It is still the seller's own signed statement.

Issuers choose these terms, so the choice matters. [Choose Terms of Use](/docs/guides/terms-of-use/) explains how.

### Example: a lender reads the title

A lender wants to read a title credential held by a separate repository.

1. The buyer's offer is accepted, and the orchestrator issues the lender a `TransactionRole` credential.
2. The lender presents that credential to the repository's authorisation server, with the transaction credential that names the property and titles.
3. The server checks both signatures and statuses, and issues a token limited to that sale's property and titles.
4. The repository applies the title credential's terms of use to the role `Lender`, and returns the credential.
5. The lender verifies it, including that its issuer is authorised for title registers.

### When an offer opens the data

A buyer's offer gives them the role of Prospective Buyer as soon as they make it, without waiting for the seller to accept. A serious bidder can then read early every credential whose terms of use admit that role, and nobody stands between a buyer and a sale.

The cost is that anyone willing to sign an offer can read every credential whose issuer opened it to transaction participants. Offers are signed, reads can be recorded, and an issuer can restrict anything more sensitive to named roles or recipients. Whether this is the right balance, and whether a buyer should be identified first, is part of [Q-ACCESS-CONTROL](/consultation/#q-access-control).

## Finding a sale

The transaction's identifier leads to its record, so it should travel with the sale: in the instruction to a conveyancer, in the memorandum of sale and, once the property is marketed, in the listing. Having it gives no access by itself.

A party that knows only the UPRN or title number asks the repositories, which the framework's registry lists. What they answer depends on whether the property is on the market:

- **Being marketed:** the repository confirms the sale to anyone who asks, and gives its identifier and nothing more about it. The listing has already made the sale public.
- **Not being marketed:** the repository confirms it only to someone already entitled to read something restricted in it. Anyone else gets the same answer as if there were no sale.

This is a working assumption under [Q-SUBJECT-DISCOVERY](/consultation/#q-subject-discovery), set out in [03 §6.5](/specs/03-did-methods/#65-subject-discovery).

### Protection against bulk copying

Looking up one property is easy, and copying the whole market is not offered. Each question names one property or title, nothing lists what a repository holds, and there is a published limit on how many properties one person or firm can look up in a period. There is also a limit on how many sales one person's unaccepted offers can open.

Buyers and sellers are never limited in reading about their own sale, whether they do it themselves or through software acting for them. These measures make copying slow and visible. They can't make it impossible ([11 §7.4](/specs/11-api-design/#74-bulk-copying)).

## AI agents

An AI agent uses the same operations through the Model Context Protocol (MCP). It acts under the identity and roles of the party it works for, and gains no access of its own. See [AI Agents & MCP](/docs/concepts/agents/).

## One home for each record

The record of a transaction has one home at a time, named in the transaction's DID document. The home is the system running the sale, or a repository it has chosen. Every party reads the record there, so access is decided in one place, and systems don't mirror each other's records. The cost is dependence on the home while it is unavailable. This is a working assumption under [Q-EXCHANGE](/consultation/#q-exchange), set out in [11 §3.1](/specs/11-api-design/#31-one-home-for-each-record).

A system that serves several parties can still keep its own copy by watching the record and reading what changed. It receives only what its parties may see, and keeps each party's access separate.

An account holder can give their provider a standing permission to read and watch while they are away. It never lets the provider make a statement in their name ([11 §4.8](/specs/11-api-design/#48-reading-while-a-person-is-away)).

Encrypted replication, in which systems also hold credentials they cannot read, is a target design and is not yet specified ([00 §12.4](/specs/00-architecture-overview/)).
