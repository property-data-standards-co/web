---
title: Industry Consultation
description: Open architectural questions for the PDTF2 specification.
sidebar:
  order: 1
---

PDTF2 represents a significant architectural shift from the first iteration of the framework. As we transition from a monolithic data structure relying on central platforms to a distributed, cryptographic graph of Verifiable Credentials, we are consulting the industry on several key design decisions.

The page opens with the design basis of the specification: Verifiable Credentials, and the entity graph. Everything else in PDTF2 is built on these two choices, so they are not offered for consultation. They are set out here, with the alternatives that were weighed, so that the reasoning is on the record.

Each open question then presents the problem, the viable options, our current recommendation, and the specific question we are seeking feedback on. Each has an identifier, such as `Q-CREDENTIAL-FORMAT`, which the specifications use to cite it. The identifiers name the subject of a question and are not numbered, so questions can be added, merged or closed without renumbering the rest.

None of the open questions is settled. Where the specification needs an answer in order to proceed, it states a **working assumption** once, in the sub-spec that owns the question, and marks it provisional. Every other document defers to that statement. Each question below links to it.

---

## Design Basis

### Verifiable Credentials as the Data Structure

**The Problem:** 
Currently, property data is exchanged via proprietary API integrations. Each integration requires custom mapping, bilateral agreements, and brittle point-to-point connections. PDTF v1 solved the mapping problem with a common schema, but the data remained bound to the platform that served it.

**Alternatives Considered:**
- **Option A (Status Quo):** Continue building bilateral API integrations.
- **Option B (OIDC Claims):** Use standard OAuth/OIDC to verify claims against a central property identity provider.
- **Option C (Verifiable Credentials):** Issue data as W3C Verifiable Credentials (VCs). Data becomes cryptographically verifiable, independent of the platform that issued it, and highly portable.

**Why Verifiable Credentials:** 
Verifiable Credentials are the globally adopted standard for digital trust. Aligning with VCs prepares the UK property market for interoperability with GOV.UK One Login, the EU Digital Identity Architecture, and Smart Data initiatives.


---

### The Entity Graph

**The Problem:** 
PDTF v1 represents a property transaction as a single JSON document (around 4,000 data paths). If an EPC rating updates, the entire transaction document is conceptually altered. Furthermore, data collected during a failed transaction is locked inside that transaction's context, rather than surviving alongside the property for the next buyer.

**Alternatives Considered:**
- **Option A (Unified Document):** Retain a single, comprehensive transaction document covering all data paths. *Benefits:* Extremely simple to query, transmit, and store (one API call gets everything), avoids the complexity of graph traversal, and perfectly matches the mental model of a traditional assembled property "pack".
- **Option B (Entity Graph):** Decompose the schema into ten distinct, independently credentialed entities: `Property` (physical facts), `Title` (legal facts), `Transaction` (this-sale facts), `Person`, `Organisation`, and relationship credentials that embody each party's role (`SellerCapacity`, `Offer`, `Gift`, `Representation`, `TransactionRole`). *Benefits:* Enables genuine data reuse across aborted transactions (facts survive the transaction context), reduces payload sizes for targeted updates, and aligns cleanly with disparate authoritative sources.

**Why the Entity Graph:** 
The entity graph follows the "Logbook Test" — facts that belong to the property (EPCs, flood risks) stay with the property entity and survive the transaction. Facts that belong to the title stay with the title. This enables genuine data reuse across aborted transactions.

Where particular facts and relationships sit within the graph is still open, and is asked about in Section 4.

---

## Identity & Wallets

<a id="q-firm-identity"></a>

### Q-FIRM-IDENTITY: Pragmatic Identity for Firms

**The Problem:** 
To issue or present Verifiable Credentials, an entity needs a Decentralised Identifier (DID). Expecting every conveyancing firm and high-street estate agent to manage their own cryptographic keys and host a DID document (`did:web`) is an unrealistic barrier to adoption in the near term.

**The Options:**
- **Option A:** Require all participating firms to self-host `did:web` infrastructure.
- **Option B:** Mandate a central registry that generates and holds keys for everyone.
- **Option C (Provider-Managed Identity):** Allow firms to use provider-managed identifiers: a `did:web` that their technology provider (e.g., their case management system or another platform they use) hosts under its own domain and holds the key for. The DID document names the provider as `controller`, so the custody is visible. Only tech-forward firms and major platforms are expected to self-host `did:web` at their own domain.

**Our Recommendation (Option C):** 
We must support account-provider-managed identity for the vast majority of firms. It drastically lowers the barrier to entry while maintaining cryptographic integrity.

**Consultation Question:**
> *Do you agree with the assumption that the majority of participating organisations will rely on their technology providers for DID management, rather than self-hosting?*

---

<a id="q-consumer-wallet"></a>

### Q-CONSUMER-WALLET: The Consumer Wallet Gap

**The Problem:** 
Consumers (buyers and sellers) do not currently possess digital wallets capable of receiving, holding, and presenting Verifiable Credentials.

**The Options:**
- **Option A:** Build a proprietary, property-specific wallet app that consumers must download.
- **Option B:** Force integration with early-stage, generic commercial wallets (fragmented market, high UX friction).
- **Option C (Delayed Consumer Wallets):** In Phase 1, consumer identity is managed by their account provider, which hosts the consumer's DID and holds its key. We delay direct consumer wallet integration until GOV.UK One Login or EU DI wallets reach critical mass.

**Our Recommendation (Option C):** 
Property is too high-friction an environment to act as the wedge for consumer wallet adoption. We should abstract the cryptography away from the consumer entirely in Phase 1.

**Working assumption in the spec:** [Sub-spec 02 §3.2.1](/specs/02-vc-data-model/#321-issuer-of-a-persons-assertion). A person's statements are issued under the person's own DID, by default a `did:web` their account provider hosts. The provider holds the key and signs for the person, and the DID document names the provider as `controller`. A person holding their own key may use `did:key` and issue directly, under the same rules. (02 §13.3 Q10 raises the same question internally.)

**Consultation Question:**
> *Is delaying direct consumer wallet integration in favour of provider-managed identity the most viable strategy for Phase 1 adoption?*

---

## Trust & Governance

<a id="q-federation"></a>

### Q-FEDERATION: OpenID Federation

**The Problem:** 
If anyone can issue a Verifiable Credential, how does a relying party (like a lender) know if the issuer is actually authorised to provide that data? (e.g., How do we know this DID belongs to a legitimate EPC assessor?)

**The Options:**
- **Option A (Proprietary Whitelists):** Every platform maintains its own list of trusted issuers.
- **Option B (Centralised Issuer Registry):** A bespoke, git-hosted or API-driven Trusted Issuer Registry (the PDTF v0.8 approach). *Benefits:* Extremely simple for developers to implement, provides a fully transparent audit trail (if git-backed), and allows for immediate, synchronous issuer revocation without dealing with complex JWT trust chains.
- **Option C (OpenID Federation):** Adopt the OpenID Federation standard, using Trust Anchors, Entity Statements, and Trust Marks to cryptographically prove an issuer's authority. *Benefits:* Decentralised, aligns with wider government identity initiatives, and prevents any single registry from becoming a commercial bottleneck.

**Our Recommendation (Option C):** 
OpenID Federation is an established standard designed exactly for this problem. It allows dynamic trust resolution without relying on a bespoke registry format.

**Consultation Question:**
> *Does OpenID Federation provide the correct framework for governing trust and issuer authorisation, or do the simplicity and immediate revocation benefits of a Centralised Issuer Registry outweigh the decentralisation benefits?*

---

<a id="q-trust-anchor"></a>

### Q-TRUST-ANCHOR: Trust Anchor Governance

**The Problem:** 
OpenID Federation relies on a root "Trust Anchor" — a cryptographic key that issues the ultimate Trust Marks to participating organisations. Someone has to hold this key and govern the policy for issuing Trust Marks.

**The Options:**
- **Option A:** A government regulator (authoritative, but likely years away from implementation).
- **Option B:** A new joint-venture consortium of major industry players (neutral, but slow to establish).
- **Option C (Interim Project Governance):** This project operates an interim, proof-of-concept Trust Anchor (`https://propdata.org.uk`) to bootstrap the ecosystem, with a roadmap to transition to a formal industry consortium or regulator once proven.

**Our Recommendation (Option C):** 
To maintain momentum and prove the architecture works in practice, an interim Trust Anchor is required. Governance can be formalised as the network scales.

**Working assumption in the spec:** [Sub-spec 04 §3](/specs/04-openid-federation/#3-trust-anchor) and [§10.1](/specs/04-openid-federation/#10-governance). In Phase 1, the platform operator runs the interim Trust Anchor at `https://propdata.org.uk`.

**Consultation Question:**
> *Is an interim, project-led Trust Anchor acceptable for bootstrapping the ecosystem, provided there is a clear transition path to formal industry or regulatory governance?*

---

<a id="q-trust-marks"></a>

### Q-TRUST-MARKS: Trust Mark Granularity

**The Problem:** 
Trust is rarely binary. A provider authorised to issue an EPC credential is not necessarily authorised to issue a Title credential.

**The Options:**
- **Option A:** Blanket trust. If an issuer is in the federation, they can issue any property credential.
- **Option B (Path Delegation):** Trust Marks include a claim that explicitly authorises the issuer for specific data paths (e.g., `Property:/energyEfficiency/*`). Validators reject credentials issued outside this scope.
- **Option C (Instrument Delegation):** Trust Marks name the **instruments** the issuer may issue: which certificates, register entries, searches or reports, each with its own trust level and the source it stands in for. Validators reject a response to an instrument the mark does not name.

**Our Recommendation (Option C):** 
Granular delegation is essential for a diverse ecosystem containing specialist data providers. An instrument is the unit an issuer answers for: a search provider vouches for a search, made on a date, that asked a known set of questions, not for a path in a schema. The cost is that each source needs an [instrument](/architecture/instruments/) written and kept up to date before it can issue anything.

**Working assumption in the spec:** [Sub-spec 04 §5](/specs/04-openid-federation/#5-trust-marks) is the single trust mark catalogue: `pdtf-verified-issuer`, `account-provider` and `regulated-conveyancer`. Authority to issue is carried by the instruments named in `pdtf_authority.authorised_instruments` inside `pdtf-verified-issuer`, stated in [04 §6](/specs/04-openid-federation/#6-authority-to-issue). See [Property Trust Marks](/trust-marks/).

**Consultation Question:**
> *Do you agree that Trust Marks must explicitly name the instruments an issuer is authorised to issue?*

---

<a id="q-smart-data"></a>

### Q-SMART-DATA: The Federated Smart Data Model

**The Problem:**
The Department for Business and Trade (DBT) has outlined a vision for a "Federated Smart Data Governance Model" across the UK economy, involving a central Smart Data Coordination Entity (SDCE) and Sector-Specific Implementation Entities. How should the property sector align with this impending regulation?

**The Options:**
- **Option A:** Ignore cross-sector alignment and build a property-only governance model.
- **Option B (Federated Alignment):** Design PDTF2 specifically to act as the prototype "Sector-Specific Implementation Entity" for property. Our Trust Anchor (`https://propdata.org.uk`) is built on standard OpenID Federation so it can seamlessly subordinate to a future government-run SDCE.

**Our Recommendation (Option B):**
Aligning with the DBT's Smart Data framework ensures PDTF2 is future-proofed against incoming legislation and interoperable with other sectors (like finance and energy). HM Land Registry is identified as the likely lead regulator for property in this model.

**Consultation Question:**
> *Does the proposed governance framework (aligning PDTF2 as a Sector-Specific Implementation Entity under the DBT's Smart Data model) provide a robust foundation for industry adoption? What elements of governance or accreditation are missing from this model?*

---

<a id="q-wallet-binding"></a>

### Q-WALLET-BINDING: GOV.UK Wallet Identity Binding

**The Problem:**
PDTF2 introduces a `Person` entity represented as a Verifiable Credential. In Phase 2, consumers will hold verified digital identities in their GOV.UK Wallet. How should a person's government-verified identity be linked to their PDTF Person entity?

**The Options:**
- **Option A:** Platform-managed identity only. Each platform verifies identity independently and issues its own Person credentials with no cross-platform binding.
- **Option B (Identity Binding Credential):** When a consumer's identity is verified from a GOV.UK Wallet credential, or another identity credential from a certified service, the account provider that procured the check issues an `IdentityBindingCredential` to the person's PDTF DID. It asserts that the DID and the identity credential belong to the same person, references the identity credential by type, issuer and digest without copying its attributes, and records the check as evidence. Subsequent PDTF credentials (SellerCapacity, Offer, Representation) are issued to the same DID, so they inherit the binding.

**Our Recommendation (Option B):**
A binding credential creates a single, reusable identity anchor across the transaction. The buyer or seller verifies their identity once and can carry that verification to every party — conveyancer, lender, estate agent, Land Registry — without presenting the identity credential again. Its weakness is that the binding is the account provider's assertion, not a cryptographic link, so it is only as strong as that provider's account security, and whether a party may rely on it for its own anti-money-laundering obligations is a regulatory question ([Q-IDENTITY-REUSE](#q-identity-reuse)).

**Working assumption in the spec:** [Sub-spec 02 §3.9](/specs/02-vc-data-model/#39-identitybindingcredential) for the credential and [§15.3](/specs/02-vc-data-model/#153-several-formats-in-one-wallet) for how it sits alongside presentation-based and attribute-based binding.

**Consultation Question:**
> *Should PDTF2 use an account provider's identity binding credential as the mechanism for linking government-verified identities to PDTF Person entities?*

---

<a id="q-identity-reuse"></a>

### Q-IDENTITY-REUSE: Cross-Party Identity Reuse

**The Problem:**
Today, a buyer undergoes separate AML/KYC checks with their conveyancer, their mortgage lender, and sometimes their estate agent. Each check costs money, takes time, and produces inconsistent results. If a consumer holds a verified identity — whether via a GOV.UK Wallet or platform-managed identity verification — should a single verified presentation be accepted by all parties?

Beyond the policy question of *whether* to accept cross-party identity, there is an architectural question: *how* does a person construct a trusted relationship assertion ("this is my identity that I want to share into this transaction"), and how does the receiving party verify it?

**The Options:**

**Part 1 — What does a second party get from the first check?**
- **Option A:** Each party continues to run independent AML/KYC checks regardless of prior verification.
- **Option B (Cross-Party Acceptance):** A verified identity credential (at the appropriate assurance level) is accepted as sufficient AML/KYC evidence by all parties in the transaction. Each party can independently verify the credential's validity and revocation status without trusting the platform that first received it.
- **Option C (Fact-Based Credential):** The result of the check is issued as a credential of facts: who was checked, by whom, by what method, to what level and when. It is shared with every authorised party, each of which can verify it and use it as evidence in its own due diligence. Each firm decides whether the facts are enough.
- **Option D (Fact-Based Credential, and a Version Made Out to One Firm):** As Option C, and a firm that wants the provider of the check to stand behind it can ask for a version made out to that firm. That credential names the firm as `relyingParty` and states the terms and the kind of commitment. The provider may charge for it. The two routes are equal. This is [Q-RELIANCE](#q-reliance) applied to identity checks.

**Part 2 — How is the identity assertion trusted?**
- **Option A (Bearer VC Presentation):** The person holds an identity Verifiable Credential and presents it directly to the new party. The receiving firm verifies the signature and checks the issuer in the Federated Registry. Simple, but without holder-binding the credential is a bearer token — anyone with a copy can present it. Requires additional anti-replay measures (audience restriction, nonce binding).
- **Option B (Firm-to-Firm Transfer with Consent):** The person authorises their current firm to share the identity credential with the new firm. The platform brokers the handoff. No key management for the person, but they have no independent control — reuse is tied to the originating firm's willingness to share.
- **Option C (DID-Bound Credential with Proof of Control):** The person's identity VC is bound to their DID via `credentialSubject.id`. When entering a new transaction, the platform proves DID control on their behalf (signing a challenge with the person's platform-managed key) and presents the credential. The receiving firm verifies: credential signature valid, DID binding matches, challenge signature proves control, issuer in Federated Registry, credential not revoked. Cryptographically clean — the assertion "this is my identity" is provable, not just claimed. Forward-compatible with self-sovereign wallets.

**Our Recommendation (Part 1: Option D, Part 2: Option C):**
Every party learns from one check that the person's identity has been verified. A firm can use that evidence in its own due diligence, or ask for a version made out to it under terms that name it. In both, the firm keeps its own regulatory duty. Option B treats one check as enough for every party, which is not for a data standard to decide. Part 1 is [Q-RELIANCE](#q-reliance) asked for identity, and the two are answered together. For the trust mechanism, DID-bound credentials with platform-managed proof of control provide the strongest guarantees: the identity assertion is cryptographically provable (not just claimed), the person doesn't need to manage keys (the platform does it on their behalf via KMS), and the format is identical whether the key is platform-managed today or wallet-held in the future. See [Sub-spec 03 §10.5](/specs/03-did-methods/#105-cross-party-identity-reuse) for the full verification flow.

**Working assumption in the spec:** [Sub-spec 03 §10.5](/specs/03-did-methods/#105-cross-party-identity-reuse) for presentation; [Sub-spec 02 §7.8](/specs/02-vc-data-model/#78-reliance) for reliance.

**Consultation Questions:**
> *Should an identity check be shared as evidence that each firm uses in its own due diligence, with a version made out to one firm available as an equal route (Option D), or should one verified identity credential be accepted as sufficient AML/KYC evidence by every party (Option B)?*

> *Is DID-bound proof of control (Option C) the right default mechanism for cross-party identity presentation, or does the industry prefer a simpler bearer model or firm-to-firm delegation?*

---

## Schema Decomposition & Relationships

<a id="q-multi-title"></a>

### Q-MULTI-TITLE: Single Property, Multiple Titles

**The Problem:**
A single property can be held under multiple legal titles — a freehold house with a separate leasehold garage, or a property with both a freehold and a long lease. How should the schema model this?

**The Options:**
- **Option A (Multi-Property):** Allow a transaction to reference multiple `Property` entities, each with their own titles.
- **Option B (Single Property, Multi-Title):** Constrain a transaction to exactly one `Property` entity, but allow multiple `Title` entities. This reflects the reality that forms like TA6 and BASPI assume a single physical property.

**Our Recommendation (Option B):**
Single property, multiple titles. This keeps form mapping straightforward and aligns with how conveyancing actually works. Multi-property transactions (e.g., land assembly) are a future extension, not a Phase 1 requirement.

**Working assumption in the spec:** [Sub-spec 01 §9.1 Q2](/specs/01-entity-graph/#9-open-questions). A Transaction references exactly one Property and one or more Titles.

**Consultation Question:**
> *Is the constraint of one Property per Transaction (with multiple Titles) appropriate for Phase 1, or are there common transaction types that require multiple Properties?*

---

<a id="q-title-interest"></a>

### Q-TITLE-INTEREST: The Title Entity as Legal Interest

**The Problem:**
The v3 schema stored ownership details (freehold/leasehold, shared ownership terms, lease length) inside a nested `ownership` wrapper. With the entity graph, we need to decide what the `Title` entity fundamentally represents.

**The Options:**
- **Option A:** Title is a thin reference to HMLR data. Tenure details live elsewhere.
- **Option B (Title IS the Legal Interest):** The Title entity represents the legal interest being conveyed. `legalInterestType` (Freehold, Leasehold, Commonhold), `freeholdDetails`, and `leaseholdDetails` sit at the top level of the Title entity alongside `registerExtract`.

**Our Recommendation (Option B):**
The Title entity is fundamentally the legal interest. The register extract is *evidence* of that interest, the title number is the *identifier* for it, and the tenure details *describe* it. They all belong together.

**Consultation Question:**
> *Does the framing of Title as the legal interest (with legalInterestType as a top-level discriminator) correctly model how conveyancers think about titles?*

---

<a id="q-relationships"></a>

### Q-RELATIONSHIPS: Relationship Credentials and the Two Intents

**The Problem:**
In v3, all parties are stored in a flat `participants[]` array with a `role` string. This loses the semantic richness of the relationships: a seller's conveyancer represents the seller's *intent to sell*, while a buyer's conveyancer supports the buyer's *intent to buy*. These are fundamentally different trust relationships.

**The Options:**
- **Option A (Flat Participation):** Retain a single `Participation` entity with role strings.
- **Option B (Intent-Based Relationship Credentials):** Decompose participation into typed relationship credentials that orbit the relevant intent:
  - `Representation` credentials for the Estate Agent and Seller's Conveyancer are instructed by the **seller**, whose `Transaction` carries the intent to sell.
  - `Representation` credentials for the Buyer's Conveyancer and Mortgage Broker are instructed by the **buyer**, whose `Offer` carries the intent to buy.
  - `SellerCapacity` credentials assert a person's right to sell a specific title.
  - Parties with a role but no instructing party, such as the lender, hold a `TransactionRole` credential. Role lives only on these credentials, so revoking one removes the role with it.

**Our Recommendation (Option B):**
Typed relationship credentials provide precise, revocable, auditable authority chains. They also enable the graph itself to function as the access control model — no central ACL required.

**Consultation Question:**
> *Does the decomposition of flat participation into typed relationship credentials (SellerCapacity, Offer, Gift, Representation, TransactionRole) accurately model the authority chains in a property transaction? Are there relationship types we have missed?*

---

<a id="q-sale-context"></a>

### Q-SALE-CONTEXT: Transaction Sale Context

**The Problem:**
The v3 schema stored sale-specific financial details (outstanding mortgage, Help to Buy equity loan, number of sellers, limited company sale) inside the `ownership` object alongside legal interest details. These are distinct concerns.

**The Options:**
- **Option A:** Keep financial sale details on the Property or Title entity.
- **Option B (Transaction.saleContext):** Move sale-specific financial details to a `saleContext` object on the `Transaction` entity, since they describe *this particular sale*, not the property or the title.

**Our Recommendation (Option B):**
These fields fail the "Logbook Test" — they are irrelevant to the next buyer. They belong on the Transaction.

**Consultation Question:**
> *Is `Transaction.saleContext` the correct location for sale-specific financial details (outstanding mortgage, Help to Buy, etc.)?*

---

<a id="q-evolving-ids"></a>

### Q-EVOLVING-IDS: Evolving Identifiers (Unregistered Titles and Missing UPRNs)

**The Problem:**
Some properties lack a UPRN (new builds). Some titles are unregistered. Over the course of a transaction, these identifiers may be allocated. How does the graph handle an entity whose permanent identifier didn't exist when the entity was first created?

**The Options:**
- **Option A:** Reissue all credentials with the new identifier and revoke the old ones.
- **Option B (alsoKnownAs):** Use the W3C `alsoKnownAs` property on the Verifiable Credential. The new VC uses the permanent identifier as its `credentialSubject.id`, but lists the old synthetic identifier in `alsoKnownAs`. Graph traversal resolves both to the same entity.

**Our Recommendation (Option B):**
`alsoKnownAs` is a standard mechanism designed for exactly this purpose. It avoids mass credential revocation and reissuance.

**Consultation Question:**
> *Is `alsoKnownAs` a sufficient mechanism for handling identifier evolution, or are there edge cases (e.g., title splits, mergers) that require a different approach?*

---

<a id="q-document-ids"></a>

### Q-DOCUMENT-IDS: Search and Document Identifiers

**The Problem:**
Local authority searches, environmental reports, and other third-party documents need stable identifiers within the graph. Some providers issue their own reference numbers; others (especially PDF-based results) have no native identifier at all.

A central registry of search products is not proposed. Searches and reports come from many providers, in many formats, and no single body issues or indexes them all. The question is how identifiers are minted without one.

**The Options:**
- **Option A (Random IDs Where None Exists):** Providers mint their own globally unique identifiers (URNs or UUIDs). Where a document has no native ID, the platform that ingests it mints a random UUID. Simple, but two platforms ingesting the same PDF give it two identifiers.
- **Option B (Provider-Minted IDs, Deterministic Synthetic IDs):** Providers mint their own globally unique identifiers. For documents extracted from PDFs without a native ID, the platform synthesises a deterministic identifier (e.g., a hash of search type + provider + date), so the same document receives the same identifier wherever it is ingested.

**Our Recommendation (Option B):**
Every credential has a stable, unique subject identifier, and the same document is recognised as the same wherever it enters the graph.

**Consultation Question:**
> *Is provider-minted identification, with deterministic synthetic IDs for documents that have none, sufficient? Which fields should a synthetic ID be derived from so that it is stable but does not collide?*

---

## Access & Exchange

<a id="q-access-control"></a>

### Q-ACCESS-CONTROL: Intent-Based Access Control

**The Problem:** 
Property data is highly sensitive. How do we ensure that only authorised parties (e.g., a mortgage lender) can access the data?

**The Options:**
- **Option A (Centralised Hub ACL):** A designated platform or "transaction hub" acts as the data custodian for a specific property transaction. The hub maintains a dynamic Access Control List (ACL) and enforces role-based access rules via secure API gateways. *Benefits:* Immediate certainty of access revocation (no waiting for credential status lists to sync), far simpler to implement for data consumers (standard API keys rather than presenting credentials), and provides a clear single point of accountability for data governance.
- **Option B (Intent-based Graph Traversal):** The graph itself dictates access. A `Transaction` represents the intent to sell; an `Offer` represents the intent to buy. A lender holding a `TransactionRole` credential on a transaction whose buyer holds an accepted `Offer` is cryptographically authorised to traverse the graph and read the property data directly from the issuers; a scoped, time-limited consent credential could be layered on top of that for finer control. *Benefits:* Removes the need for central API gatekeepers and prevents vendor lock-in around access routing.

**Our Recommendation (Option B):** 
Using relationship credentials (`Representation`, `TransactionRole`, `Offer`) as capability tokens aligns with the distributed nature of Verifiable Credentials and removes central bottlenecks.

**Working assumption in the spec:** [Sub-spec 11 §4](/specs/11-api-design/#4-proving-identity-and-role) says how a system proves its identity and role, when a role counts and what it reaches. A buyer's offer gives access as soon as it is made, before the seller accepts. Bidders can then read early whatever an issuer's terms of use open to the parties to a sale. The cost is that anyone willing to sign an offer can read it too. Access is decided by each credential's own terms of use, never by the kind of data it holds. [Sub-spec 02 §7.2–7.5](/specs/02-vc-data-model/#7-terms-of-use) covers the `termsOfUse` classification (`public`, `transactionParticipants`, `roleRestricted`, `partyOnly`), the role identifiers and query-time filtering. [§7.7](/specs/02-vc-data-model/#77-named-recipients) adds named recipients: a `partyOnly` credential can list its readers by DID, a list narrows the two middle levels, and a requester must prove control of a listed DID. [§7.9](/specs/02-vc-data-model/#79-choosing-the-terms-of-use) guides issuers in choosing terms, and [§7.10](/specs/02-vc-data-model/#710-sharing-more-widely-later) lets an issuer name who may release a credential to more readers later. [Sub-spec 11 §7.4](/specs/11-api-design/#74-bulk-copying) limits bulk copying.

**A proposal for views: an identified buyer.** [Sub-spec 11 §4.3.1](/specs/11-api-design/#431-an-identified-buyer) proposes that an offer opens restricted data only once a verified identity is linked to the buyer who signed it. Anyone could still make an offer, and the seller would see it. One check would serve every offer that buyer makes, and the seller would learn only that the buyer is identified. *For:* sellers' data would be open only to people who can be held to account, and limits on copying would be harder to get round with new identities. *Against:* it puts a step between a buyer and a sale, and shuts out someone who can't prove their identity by an accepted means. It is not part of the working assumption, under which any signed offer counts.

**Consultation Questions:**
> *Does the framing of Transaction (Intent to Sell) and Offer (Intent to Buy) provide a robust enough foundation for distributed access control, or are the practical simplicity and immediate revocation benefits of a Centralised Hub ACL more appropriate for the property industry? Should an offer open restricted data as soon as it is made, once the system running the sale has admitted the buyer, or only once it is accepted?*

> *Should a buyer have to be identified before their offer opens restricted data? If so, what proof should be enough, and how recent should it be?*

> *Is a release signed by a professional the right way to share a person's answers after review, or should the person sign them again?*

---

<a id="q-exchange"></a>

### Q-EXCHANGE: Standardised Exchange Protocols

**The Problem:** 
Once a credential exists, how is it requested and delivered between different platforms?

**The Options:**
- **Option A (Custom Property REST API):** Define a bespoke, property-specific REST API specification for exchanging data packets. *Benefits:* Can be tailored exactly to conveyancing workflows (e.g., `/fetch-property-pack`, `/submit-enquiries`), uses standard web patterns familiar to all property tech teams, and avoids the steep learning curve of generic credential protocols.
- **Option B (OID4VCI / OID4VP):** Adopt OID4VCI (OpenID for Verifiable Credential Issuance) and OID4VP (OpenID for Verifiable Presentations). *Benefits:* Standardised, heavily vetted by the global identity community, and ensures interoperability with non-property wallets and infrastructure.
- **Option C (Property API between systems, OpenID protocols for wallets):** Systems order, deposit, read and watch credentials through one small property API, built on existing standards for identity, authorisation and events. OID4VCI and OID4VP serve exchanges with a person's wallet and identities from other frameworks. *Benefits:* Uses each protocol where it fits. The credential is the same on every route.

**Our Recommendation (Option C):** 
The OpenID protocols assume a wallet presenting credentials about its holder. They have no standard way to name the property a credential should be about, or to deliver a result days later, and most exchanges in a sale are between servers. The strongest argument against Option C is that a sector API can cut property data off from the wider credential ecosystem, and every change to it needs coordination. Keeping the credential itself standard limits that cost and does not remove it.

**Working assumption in the spec:** [Sub-spec 11 §2](/specs/11-api-design/#2-which-protocol-serves-which-exchange) states the division, its reasons and what would change it.

**Consultation Question:**
> *Is a small property API between systems, with OID4VCI and OID4VP kept for wallets, the right division? Or should the OpenID protocols serve every exchange?*

---

<a id="q-subject-discovery"></a>

### Q-SUBJECT-DISCOVERY: Finding Who Holds Data About a Property

**The Problem:**
A party newly instructed on a sale may know only a UPRN or a title number. Nothing tells it which systems hold credentials about that property or title, so today it depends on being told, out of band, where to look. Any mechanism that answers the question also reveals something: that a property is in a transaction is itself information about the seller, often before it is marketed.

**The Options:**
- **Option A (Central Index):** One register maps each UPRN and title number to the systems holding data about it. Simple to query and complete by construction, but one body sees every query and every holding, and sits in the path of every discovery.
- **Option B (Federated Query):** Each repository (a system that holds credentials about properties and titles on behalf of others) answers for itself. A querier asks every repository that holds the relevant trust mark, which the federation already lists, and each returns the holdings the querier may learn of and any `public` credentials. Answering is a conformance obligation on every repository, which is what makes the query complete. No body sees every query.
- **Option C (No Discovery):** Parties continue to be told where the data is, by the seller, the agent or the other side's conveyancer. Nothing new to build or govern, but reuse then depends on prior arrangement.

**Our Recommendation (Option B):**
It removes the dependence on being told without creating a body that sees every query or holding. Its weakness is disclosure, so what a repository confirms depends on whether the property is on the market. It confirms a sale that is being marketed to anyone who asks about that property, because the listing has already made it public. It confirms any other sale only to a requester entitled to read something restricted in it, which limits what a party instructed before marketing can find.

**Working assumption in the spec:** [Sub-spec 03 §6.5](/specs/03-did-methods/#65-subject-discovery). [Sub-spec 18](/specs/18-architecture-alternatives/) compares these options with a single shared repository, under which discovery becomes a query with one respondent.

**Consultation Questions:**
> *Is a federated query, answered by each repository for itself, the right model for finding who holds data about a property or title?*

> *To whom, and on what evidence of instruction, may a repository confirm that it holds a transaction for a property before the property is marketed?*

---

<a id="q-file-access"></a>

### Q-FILE-ACCESS: File Handling and Evidence Access

**The Problem:** 
Conveyancers rely heavily on source documents (e.g., title register PDFs, search reports). Verifiable Credentials must not embed large files directly. While we use standard W3C `digestMultibase` properties to hash and reference these files via URLs, how should downstream parties (who did not issue the credential) negotiate access to these protected URLs?

**The Options:**
- **Option A (Standard HTTP 401 Challenge):** Keep the Verifiable Credential clean. When a system attempts to fetch the file URL, the server returns a standard `401 Unauthorized` with a `WWW-Authenticate` header pointing to the authorisation server. *Benefits:* Decouples the VC data model entirely from the transport/access layer, adhering strictly to web standards.
- **Option B (Explicit Routing Hint in VC):** Include a bespoke `pdtf:access` hint directly inside the VC's evidence object, specifying the exact mechanism (e.g., `OID4VP`) and the `authorizationServer` URL. *Benefits:* Massively simplifies implementation for client software (like a conveyancer's CMS) by telling them exactly how to authenticate before they even make the request, saving round-trips and ambiguity.

**Our Recommendation (Option B):** 
An explicit routing hint embedded in the credential makes integrations substantially more developer-friendly, which is critical for early ecosystem adoption.

**Working assumption in the spec:** [Sub-spec 02 §6.6](/specs/02-vc-data-model/#66-source-documents). Source documents use the same classification and `roleRestrictions` as credentials (§7.2), retrieved through the Transaction DID's `PdtfDocumentEndpoint`.

**Consultation Question:**
> *Should access mechanisms for protected files be explicitly encoded into the Verifiable Credential, or should we rely on standard HTTP negotiation (401 Challenges) to keep the credential transport-agnostic?*

---

<a id="q-credential-format"></a>

### Q-CREDENTIAL-FORMAT: Credential Format & Securing Mechanism

**The Problem:**
A verifiable credential can be serialised and secured in several ways, and the choice decides which wallets and verifiers PDTF can work with and whether a credential carries the meaning of its fields with it. An earlier draft provisionally adopted SD-JWT VC, for its alignment with the EU Digital Identity Wallet and the OpenID4VC High Assurance Interoperability Profile (HAIP), and its native selective disclosure. Since then, PDTF's interoperability model has come to rest on semantic grounding: every answer linked to a published meaning, so that data from different forms and schemas can be understood together ([Q-GROUNDING](#q-grounding)). That needs the JSON-LD `@context` inside the signed credential, which SD-JWT VC does not carry. This question is therefore narrower than before: the data model is the working assumption, and the open choices are how it is secured and whether a second form is also needed.

**The costs, stated first:**
- **Selective disclosure is not native.** PDTF meets data minimisation by issuing fine-grained credentials, each covering a few paths on one entity. The cryptographic options for JSON-LD are either linkable (`ecdsa-sd-2023`) or not yet a W3C Recommendation (`bbs-2023`).
- **Wallet reach.** HAIP requires SD-JWT VC or mdoc, and the EU wallet's qualified tier is limited to those two. A W3C-format PDTF credential will not be held by every HAIP-only wallet.
- **Protocol profiling.** OpenID4VP 1.0 does not yet define a format identifier for a JSON-LD VCDM 2.0 credential secured as a JWT, so PDTF needs a profile note.

**The Options:**
- **Option A (W3C VCDM 2.0 in JSON-LD, secured as `vc+jwt` — working assumption, recommended):** Credentials are VCDM 2.0 documents with a required `@context` and `credentialSchema`, secured by an enveloping JOSE signature. The same JOSE stack already serves OpenID Federation and OpenID4VP. Every issuer MUST produce the `vc+jwt` form, so a verifier needs only one signature path to read any PDTF credential. An issuer MAY also provide an embedded Data Integrity proof alongside it, never instead. Revocation uses the W3C Bitstring Status List.
- **Option B (W3C VCDM 2.0 in JSON-LD, secured with embedded Data Integrity proofs):** The previous-but-one draft, and what the current reference libraries implement. `ecdsa-rdfc-2019` signs the RDF graph, so it protects meaning directly, at the cost of JSON-LD processing and RDF canonicalisation on every verification.
- **Option C (Option A, plus an SD-JWT VC form of person-centric credentials):** Adds a second issuance form, for example of SellerCapacity or Representation, for wallets that hold only HAIP formats. Two forms of one credential to keep in step.
- **Option D (SD-JWT VC primary — earlier draft):** Native selective disclosure and the widest wallet reach, but no `@context`, so fields are grounded only by an out-of-band mapping that the signature does not cover.

**Our Recommendation (Option A, with Option C kept open):**
Grounding is what makes schema neutrality and cross-schema interoperability work, and it is the decisive requirement. Option A keeps grounding inside the signed credential while sharing one JOSE toolchain with the rest of the architecture. Making `vc+jwt` mandatory, rather than one of two permitted forms, means no verifier has to support both to be sure of reading any credential; parties that want integrity over the RDF graph can still have it through the optional Data Integrity addition. Identity credentials in mdoc and SD-JWT VC are not lost: they are accepted as first-class in their own formats ([Q-OTHER-FORMATS](#q-other-formats)), rather than PDTF re-issuing them.

**Working assumption in the spec:** [Sub-spec 02 §2.4](/specs/02-vc-data-model/#24-credential-format--securing-mechanism) for the data model and securing mechanism, with the decision record and open items in [§13.4](/specs/02-vc-data-model/#134-credential-format--securing-mechanism), and [Sub-spec 14 §1](/specs/14-credential-revocation/#1-purpose) for the status mechanism. The current reference libraries implement Data Integrity only; they are moving to `vc+jwt` for issuing and verifying, with Data Integrity kept as the optional addition ([13 §3](/specs/13-reference-implementations/#3-vc-validator-pdtfvc-validator)).

**Consultation Questions:**
> *Do you agree that PDTF's own credentials should use the W3C VC Data Model 2.0 in JSON-LD, so that each field's meaning travels inside the signed credential?*

> *Do you agree that every issuer should produce the `vc+jwt` form, with an embedded Data Integrity proof permitted only as an addition? Or should Data Integrity not be permitted at all?*

> *Should PDTF also define an SD-JWT VC form of its person-centric credentials, for wallets that hold only HAIP formats?*

---

<a id="q-grounding"></a>

### Q-GROUNDING: Semantic Grounding & Schema Neutrality

**The Problem:**
Property data arrives in many forms, registers and schemas, and two that look alike can mean different things. If everyone had to restate their data in the PDTF schemas, PDTF would become a gatekeeper, and the question each source actually asked would be lost. Interoperability depends on agreeing what an answer *means*, not on everyone adopting one schema.

**The Options:**
- **Option A (One schema):** Issue and accept only claims in the PDTF schemas. Simple to verify; asks every source to translate its own record first, and excludes everyone else.
- **Option B (Bilateral mappings):** Accept other schemas through mappings agreed pair by pair. Familiar; grows quadratically and puts meaning outside the credential.
- **Option C (Instruments with shared grounding — recommended):** Each form, register and report is described once in its own words, as an [instrument](/architecture/instruments/). Every answer is linked to a published term, or the publisher says why it states nothing. Anyone can publish an instrument, and terms of their own, under their own domain. Terms are built from parts. A legal concept is anchored in the law of England and Wales. Any other part is anchored in a standards-body term, then a UK statute or register, and only then a provisional term in a namespace that names its publisher.

**Our Recommendation (Option C):**
Each source keeps its own words, the question asked survives as evidence, and facts from different sources can still be compared. A new edition of a form is a new instrument, and credentials already issued stand.

The costs are real. Every source needs an instrument before it can issue. Most of the terms in the draft are PDTF's own, and nobody outside the project has reviewed them, so there is a risk of replacing one schema with one ontology ([20 §5](/specs/20-meaning/#5-one-ontology-instead-of-one-schema)). No second organisation has yet published an instrument this way.

**Working assumption in the spec:** [Sub-spec 19](/specs/19-instruments/) for instruments, who can publish them and versioning; [Sub-spec 02 §10](/specs/02-vc-data-model/#10-json-ld-context--semantic-grounding) for grounding; and [Sub-spec 07 §3.5](/specs/07-state-assembly/#35-composing-grounded-facts) for what a reader does with the facts. [Meaning and the knowledge graph](/architecture/meaning/) explains the idea.

**Consultation Questions:**
> *Should every credential about a property, title or person answer a published instrument, or should an issuer also be able to sign data directly in a shared schema?*

> *Should anyone be able to publish an instrument with terms of their own, and is it enough that a reader makes no automated decision on a term it has not accepted?*

> *Is the order of preference for anchors the right one?*

---

<a id="q-other-formats"></a>

### Q-OTHER-FORMATS: Other Credential Formats & Multi-Format Wallets

**The Problem:**
A property transaction needs identity as well as property facts. The strongest identity credentials will not be PDTF credentials: GOV.UK Wallet's mobile driving licence is an ISO/IEC 18013-5 mdoc, due from 2027 and verifiable only by certified digital verification services, and EU wallets carry person identification data as mdoc and SD-JWT VC. Wallets increasingly hold credentials of several formats side by side. No standard yet proves that credentials of different formats belong to the same holder.

**The Options:**
- **Option A (PDTF formats only):** Re-issue identity as a PDTF credential after checking the original. Simple for verifiers; loses the original issuer's signature and adds a trusted intermediary.
- **Option B (Other formats first-class — recommended):** Accept mdoc, SD-JWT VC and W3C credentials from other ecosystems in their own formats. Each is verified natively and completely, trusted through its own framework, accepted for stated purposes, and its data elements are grounded through the same mappings as PDTF fields. Credentials of different formats are requested together with OpenID4VP's DCQL and bound to one holder by presentation (one response, the same nonce and audience) and by matching attributes, recorded as evidence. The account provider that procured an identity check can record the binding in an `IdentityBindingCredential`, so that later parties can rely on it without the identity credential being presented again ([Q-WALLET-BINDING](#q-wallet-binding)).
- **Option C (Wait for a cross-format standard):** Defer until a standard mechanism for cross-format holder binding exists.

**Our Recommendation (Option B):**
It uses the strongest available identity evidence without re-issuing it. A custodial cloud wallet can hold PDTF credentials but not a UK mobile driving licence, which is bound to the person's device, so a combined presentation may come from two wallets.

**Working assumption in the spec:** [Sub-spec 02 §15.2](/specs/02-vc-data-model/#152-credentials-in-other-formats) for accepting other formats and [§15.3](/specs/02-vc-data-model/#153-several-formats-in-one-wallet) for multi-format presentation and holder binding. External trust frameworks in the federation are [Sub-spec 04](/specs/04-openid-federation/) open question Q7.

**Consultation Questions:**
> *Should PDTF verifiers accept identity and other credentials in mdoc and SD-JWT VC as first-class evidence, in their own formats and under their own trust frameworks?*

> *Are presentation-based and attribute-based binding, with an account provider's identity binding credential to record the result, sufficient until a cross-format holder-binding standard exists?*

> *Which external trust frameworks should the PDTF Trust Anchor recognise, and for which purposes?*

---

<a id="q-reliance"></a>

### Q-RELIANCE: Reliance on Shared Credentials

**The Problem:**
Once a check has been done, such as an identity check or a source-of-funds check, its result can be shared with every authorised party as a credential. Sharing tells a party what was found. A firm with its own anti-money-laundering duties then has to decide what to do with it. Some firms will assess the evidence themselves. Others want the provider of the check to make them a promise about it.

Three things are easily confused. A firm may use another's evidence in its own due diligence. A firm may rely on another regulated firm under regulation 39 of the Money Laundering Regulations 2017, which covers only certain firms and certain measures, and not scrutiny of the source of funds. Or a provider may promise a named firm, by contract, that its result can be relied on. In all three the firm keeps its own regulatory duty.

**The Options:**
- **Option A (Shared evidence only):** Each firm uses the shared credential in its own due diligence. A firm that wants a promise from the provider arranges it outside the framework.
- **Option B (Reliance receipts):** Any party may rely on the shared credential, and records that it has done so by sending the issuer a signed receipt. The issuer learns who relied, but the terms are the same for every party and are set before the reliant party is known.
- **Option C (Shared evidence and reliance credentials, as equal routes):** A firm uses the shared credential in its own due diligence, or asks the provider for a credential made out to it, possibly at a cost. That credential is either the same result reissued or a report with the provider's conclusion, such as a source-of-funds report. It names the firm as `relyingParty`, states the terms and the kind of commitment, and identifies the evidence it rests on. It is withdrawn on its own, and is not accepted if its status cannot be checked.

**Our Recommendation (Option C):**
Firms differ in what their policies and insurers ask for, and neither route serves them all. Shared evidence saves repeating a check. A credential made out to one firm shows who was promised what, and from when. The cost is a second kind of credential for providers to issue and firms to check. The specification defines the mechanisms only. Who may rely on what, and with what liability, is a legal and regulatory matter outside it.

[Q-IDENTITY-REUSE](#q-identity-reuse) Part 1 asks this question for identity checks, where it arises most often, and the two are answered together.

**Working assumption in the spec:** [Sub-spec 02 §7.8](/specs/02-vc-data-model/#78-reliance), with worked examples of an identity check reissued for a lender and the terms of a source-of-funds report. Named recipients are [§7.7](/specs/02-vc-data-model/#77-named-recipients).

**Consultation Questions:**
> *Should shared evidence and credentials made out to one firm be equal routes (Option C), or is shared evidence enough (Option A)?*

> *What would a firm need to see in a shared check, such as the method, the period covered or the underlying documents, to use it in its own due diligence?*

> *Are there checks, such as source of funds, for which a party needs to record reliance on a credential it did not request, so that receipts are needed after all?*
