---
title: Choose Terms of Use
description: How an issuer decides who can read a credential, names particular readers, and lets a professional share it more widely later.
---

Every PDTF2 credential says who may read it. The issuer signs that statement with the data, and every system that holds the credential applies it. Nothing else decides access: not the kind of data, the source or the form it came from.

That puts the responsibility on the issuer. If the terms are too open, every system downstream repeats the mistake, and nobody checks for it. This guide is for a data provider setting up an instrument, or a software team asking a person to sign.

:::note[Draft and provisional]
The levels are a working assumption, open for consultation in [Q-ACCESS-CONTROL](/consultation/#q-access-control). The full rules are in [02 §7](/specs/02-vc-data-model/#7-terms-of-use), and the guidance on choosing is a proposal in [02 §7.9](/specs/02-vc-data-model/#79-choosing-the-terms-of-use).
:::

## Pick the level

Picture the widest group that could read the credential, not the reader you have in mind.

| Level | Who can read it | Ask yourself |
|---|---|---|
| `public` | Anyone, for any purpose, without saying who they are | Would this be acceptable on a public website, for every property? |
| `transactionParticipants` | Every party to the sale and those acting for them, including everyone who has made an offer | Would it be acceptable for an unsuccessful bidder to have read it? |
| `roleRestricted` | Holders of the roles you list, on either side of the sale | Does each role need it for its work? |
| `partyOnly` | The people or organisations you name, or the person the data concerns if you name nobody | Is everyone who needs it named? |

If you are unsure, choose the tighter level. Widening access later is easy. Narrowing it doesn't recall what has been read.

An [instrument](/architecture/instruments/) can suggest terms and give its reason. The suggestion is a starting point, and has no effect on a credential until you sign those terms.

## Look for personal data in the answers

A harmless question can get an answer that names somebody. Check:

- free text, such as a seller describing a dispute with a neighbour
- names in an otherwise open record, such as an owner or an applicant
- indirect details, such as when a home stands empty
- the evidence, including the names of files

If you find any, set `pii` to `true`. The credential then can't be `public`.

Terms cover a whole credential. Where part of a response can be open and part can't, issue them as separate credentials if the instrument has sections. Otherwise the whole takes the level its most sensitive part needs.

The level also doesn't give you the right to share. Your source's licence has to allow it, and you need a lawful basis for disclosing personal data.

## Name particular readers

`recipients` lists readers by their DID. What it does depends on the level:

| Level | Effect of `recipients` |
|---|---|
| `public` | Not allowed |
| `transactionParticipants`, `roleRestricted` | Narrows the group. A reader must belong to it and be on the list |
| `partyOnly` | Is the complete list of readers. They need no role in the sale |

For example, a buyer commissions a survey and wants nobody else to see it:

```json
{
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "partyOnly",
    "pii": true,
    "recipients": ["did:web:accounts.example.com:people:4f7a2c91"]
  }]
}
```

A `partyOnly` credential about a property or title must name its readers, because nothing else says whose it is. The person the data concerns isn't added to a list automatically, so name them too if they should read it.

### When a representative needs to read it

A conveyancer may need a report that names only their client. The client decides, separately for each representative, by setting `mayReadPartyOnly` to `true` in the [`RepresentationCredential`](/docs/reference/credential-types/) they sign. It ends when the representation is revoked. Without it, a representative can't read what is addressed to the client alone.

## Share it more widely later

Some answers should be seen by one party first. A seller completes a property information form, their conveyancer reviews it, and only then should the buyer's side read it.

The seller's terms can allow for that from the start:

```json
{
  "termsOfUse": [{
    "type": "PdtfAccessPolicy",
    "confidentiality": "roleRestricted",
    "pii": true,
    "roleRestrictions": ["Seller's Conveyancer"],
    "mayBeReleased": {
      "by": ["Seller's Conveyancer"],
      "confidentiality": "transactionParticipants"
    }
  }]
}
```

1. The seller signs the form. Only their conveyancer can read it.
2. The conveyancer reviews it and signs a **release**: a short `ReleaseCredential` that identifies the form by its `id` and digest, and says who may now read it.
3. The buyer's side can read the form. It is still the seller's own signed statement, so it traces back to the seller. The conveyancer has approved the sharing, and hasn't vouched for the answers.

A release can't go further than `mayBeReleased` allows, and can never make a credential public. Without `mayBeReleased`, nobody can widen access. The conveyancer can withdraw a release by revoking it, which stops further reading but doesn't recall copies.

If an answer changes, the seller signs a new response, which needs a release of its own. The rules for each case are in [02 §7.10](/specs/02-vc-data-model/#710-sharing-more-widely-later).

## Check before signing

Run these checks in software every time, and refuse to sign if one fails:

1. There is exactly one policy, and every field it needs is present. A credential with missing or unclear terms is refused on deposit.
2. `public` was chosen on purpose for this instrument, and never because a value was left out.
3. If `pii` is `false`, the response holds no personal data. Treat free text as personal data unless it has been checked.
4. Terms looser than the instrument suggests have a recorded reason.
5. Source documents are held at least as tightly as the credential.

When a person signs, show them in plain words who will be able to read it, and who can release it.

## If you got it wrong

Revoke the credential and issue it again with the right terms. That stops further reading, but it doesn't recall copies. If personal data was involved, consider whether you have a data breach to report.
