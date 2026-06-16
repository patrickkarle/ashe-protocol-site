# ASHE — Authorization & Accountability Layer (demo site)

The demonstration / proof site for **ASHE**, the authorization-and-accountability
layer beneath the agent economy. ASHE governs *what an agent is permitted to do,
within what bounded scope, for how long* — and produces an unforgeable record of
what it did, across every payment rail, the same way.

**Status:** `ASHE 0.1.0-draft` (pre-1.0; the version is earned, not assumed).

## What this site is

A single-page **logical derivation** of why ASHE must exist: ground state → forced
refutations of weaker approaches → the surviving primitive (scoped capability lease
+ signed receipt). Every visible claim traces to a committed artifact — oracle
output, a signed conformance receipt, or a cited source page. Nothing is asserted
that cannot be verified.

## Run locally

Prerequisites: Node.js.

```bash
npm install
npm run dev      # Vite dev server
npm run build    # static production build -> dist/
```

No API key is required — the site is fully static (it renders committed evidence;
it makes no LLM calls at runtime).

## Deploy

Built as static assets (`npm run build`). Hosted on Google Cloud Run; the public
surface is mapped to a custom domain. See the protocol's deployment notes in the
ASHE repository.

## Provenance

Evidence rendered on this site is drawn from the ASHE conformance suite and cage
oracle runs (e.g. `assets/continuum-phase-3a.receipt.json`, a signed Ed25519
conformance receipt over JCS-canonicalized content). The canonical protocol
artifacts live in the ASHE repository under `infrastructure/protocols/ashe/`.

## License

TBD (recommended: Apache-2.0, matching the open-protocol ecosystem ASHE composes with).
