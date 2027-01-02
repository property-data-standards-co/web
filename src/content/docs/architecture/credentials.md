---
title: Credentials
description: How PDTF2 uses W3C Verifiable Credentials as the signed envelope around an instrument's answers.
---

PDTF2 represents property data as **W3C Verifiable Credentials (VCs)**. Each credential is a signed, portable statement about an entity in the PDTF graph (Property, Title, Transaction, or a relationship entity).

## Why credentials

A credential carries its own cryptographic proof. A recipient can verify integrity and issuer identity without trusting the API or database that delivered the JSON.

In PDTF, signatures are necessary but not sufficient. Verifiers also consult the **OpenID Federation** (Trust Anchors, Entity Statements, and [Property Trust Marks](/trust-marks/) such as `pdtf-verified-issuer`) to confirm the issuer is authorised for the **instrument** the credential responds to: the certificate, register entry, search or report.

## What is inside

A credential is the signed envelope. What is inside depends on its kind:

- **Data about a property, title or person** is always the answers to one [instrument](/architecture/instruments/). An energy performance certificate is a `PropertyCredential` whose instrument is the certificate. The credential names the instrument in `credentialSchema`, so the question that was asked is never lost.
- **A relationship or the sale itself** has a fixed shape of its own, because access to data depends on it.

A long form can be issued section by section, with each section signed when it is finished.

## From answers to a composed view

State assembly turns each answer into facts about the property, title or person, using the [published meaning](/architecture/meaning/) of the question. It then combines the facts from many credentials into one view, and removes details that a later answer has made irrelevant.

## Credential types

Credential types align with the entity graph:

- `PropertyCredential` and `TitleCredential` for the answers to an instrument about those entities.
- Relationship credentials (`SellerCapacityCredential`, `OfferCredential`, `GiftCredential`, `RepresentationCredential`, `TransactionRoleCredential`) to express each party's role and authority.
- `TransactionCredential` for sale-specific lifecycle state.
- `PersonCredential` (proposed) for a person's own details, or the results of a check of them ([02 §3.10](/specs/02-vc-data-model/#310-personcredential)).

## Access control

Every PDTF credential must include `termsOfUse`, which states who may read it. Access follows that statement, whatever kind of data the credential holds. The vocabulary is `public`, `transactionParticipants`, `roleRestricted` and `partyOnly`, with `roleRestrictions`. It is provisional and stated in [02 §7.2–7.4](/specs/02-vc-data-model/#7-terms-of-use) (consultation [Q-ACCESS-CONTROL](/consultation/#q-access-control)). A third party such as a lender is tied to the transaction by its `TransactionRoleCredential`; how a scoped consent should sit on top of that is an open consultation question.

## Revocation

Every PDTF credential carries a revocation reference so verifiers can check whether it is still valid. This is a W3C **Bitstring Status List** `credentialStatus` entry, the provisional mechanism stated in [Sub-spec 14 §1](/specs/14-credential-revocation/#1-purpose), and the one the current libraries implement. The status list is signed by its issuer.

## Where to go next

- See the protocol specs for the VC data model and revocation.
- Read [Instruments](/architecture/instruments/) for what goes in a credential, and who can publish one.
- See [Credential Types](/docs/reference/credential-types/) for examples of each.
