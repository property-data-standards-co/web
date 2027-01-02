---
title: "Credential Exchange"
description: "How PDTF credentials move between systems and wallets: the property API, OpenID4VCI, OpenID4VP and FAPI 2.0"
---

PDTF credentials are **W3C Verifiable Credentials** in JSON-LD, secured as **`vc+jwt`** under the spec's provisional securing mechanism ([02 §2.4](/specs/02-vc-data-model/#24-credential-format--securing-mechanism), consultation [Q-CREDENTIAL-FORMAT](/consultation/#q-credential-format)). This page covers how they move.

:::note[Draft and provisional]
[Sub-spec 11](/specs/11-api-design/) owns this subject. Its exchange model is a working assumption, open in consultation [Q-EXCHANGE](/consultation/#q-exchange). The PDTF libraries do not implement it yet.
:::

## Which protocol, when

| You want to | Use |
|---|---|
| Ask a data provider for a certificate, register entry or report | Property API: order |
| Deliver a credential to a transaction or repository | Property API: deposit |
| Fetch credentials or composed state | Property API: read |
| Learn that something changed | Property API: watch |
| Issue a credential into a person's wallet | OpenID4VCI |
| Receive a credential from a person's wallet | OpenID4VP |

## Between systems: the property API

### Order

Send an order to the `/orders` path of a provider's `VcIssuanceEndpoint`:

```json
{
  "requestId": "6b0f7c1e-3f0e-4a53-9a5e-0d6b6b2f7c11",
  "instrument": "https://trust.propdata.org.uk/schemas/instruments/con29r.json",
  "subject": "urn:pdtf:uprn:100023456789",
  "transaction": "did:web:platform.example.com:transactions:abc123",
  "deliverTo": "did:web:platform.example.com:transactions:abc123"
}
```

The provider returns the credential at once, or `202 Accepted` with an order you can follow. `deliverTo` is always a DID and never a URL. The provider delivers only to an endpoint that DID advertises.

Ordering again is how a credential is refreshed. If the source has nothing newer, the order ends as `unchanged` ([11 §5](/specs/11-api-design/#5-orders)).

### Deposit

Send a signed credential to the `/credentials` path of the transaction or repository, as `application/vc+jwt`. The receiving system checks its signature, schema, status and issuer. It must not refuse a valid credential because of who issued or deposited it ([11 §6](/specs/11-api-design/#6-deposits)).

### Read

`GET /credentials` returns the credentials you may see, and `GET /state/v4` returns state composed from them. See [Retrieve Credentials](/docs/guides/retrieve-credentials/).

### Watch

Events follow the OpenID Shared Signals Framework. Each is signed, says what changed and where to look, and carries no data from the credential. You can have events pushed to you or collect them by polling ([11 §9](/specs/11-api-design/#9-events)).

## With a wallet: OpenID4VCI and OpenID4VP

A person may hold their own key in a wallet. They may also hold an identity credential from another framework, such as a mobile driving licence. These exchanges use the OpenID protocols.

- [OpenID4VCI](https://openid.net/specs/openid-4-verifiable-credential-issuance-1_0.html) issues a credential into the wallet. The ones worth holding there concern the person's own part in a sale, such as SellerCapacity, Offer and Representation. Supporting it is optional.
- [OpenID4VP](https://openid.net/specs/openid-4-verifiable-presentations-1_0.html) asks the wallet to present credentials, using a DCQL query. One query can ask for credentials in several formats:

```json
{
  "dcql_query": {
    "credentials": [
      {
        "id": "identity",
        "format": "mso_mdoc",
        "meta": { "doctype_value": "org.iso.18013.5.1.mDL" }
      }
    ]
  }
}
```

OpenID4VP 1.0 has no format identifier for a JSON-LD credential secured as `vc+jwt`, so presenting a PDTF credential this way needs a profile note ([02 §13.4](/specs/02-vc-data-model/#134-credential-format--securing-mechanism)).

A credential from a wallet reaches the sale by deposit, once the person has agreed. From then on it is read and watched like any other.

### People without a wallet

Most people in a sale will not have one. Their **account provider** hosts their DID, holds their key and signs when they act, for example when a seller completes a TA6. They sign in as usual and need no app.

The person is still the issuer of their own statements, under their own DID ([02 §3.2.1](/specs/02-vc-data-model/#321-issuer-of-a-persons-assertion), provisional, consultation [Q-CONSUMER-WALLET](/consultation/#q-consumer-wallet)).

## Security: FAPI 2.0

Every authorised call uses OAuth 2.0 under the [FAPI 2.0 Security Profile](https://openid.net/specs/fapi-security-profile-2_0-final.html). PDTF narrows its choices so that two systems agree without negotiation:

- **No shared secrets.** A client signs its login with the key in its DID document (`private_key_jwt`). Its `client_id` is its DID.
- **Tokens that can't be reused by others.** Each access token is bound to the client's key with DPoP.
- **A presentation is not an access token.** A caller presents its role credential once, in exchange for a short-lived token. It doesn't send credentials with each request.

Two of the OAuth grants this uses fall outside the security analysis published for FAPI 2.0, and need an independent review before production use ([11 §4.10](/specs/11-api-design/#410-review-needed)).
