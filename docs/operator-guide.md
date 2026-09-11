# Operator Guide

## First Deployment

1. Confirm the client already uses (or has completed the equivalent of)
   `cloud-itonami-iso3166-jpn` for general Japan market-entry; this repo is
   an agency-specific supplement, not a substitute.
2. Register the client's intake: business type, the specific
   MLIT-regulated activity involved, prior filing/compliance
   history in Japan if any.
3. Run the advisor in read-only mode against Ministry of Land, Infrastructure, Transport and Tourism's
   (国土交通省) published guidance. The sources it is allowed to rely on are
   the ones in `facts.edn`; run `kbb --backend sci scripts/verify-facts.cljk` first and do
   not start on a run that exits non-zero. Exit `2` means the run could not
   answer — treat it as unverified, not as verified.
4. Compare the checklist against the client's current documentation.
5. Enable gated filing/compliance-draft assistance once the
   Construction-Licensing Compliance Governor contract is trusted; actual submission always
   requires human sign-off.

## Minimum Production Controls

- client-owned data store for compliance documents
- clear provenance (official MLIT source citation) for every requirement
  surfaced, resolving to a `:source/id` in `facts.edn`. A requirement with no
  entry there has no spec-basis in this repository — extend the register and
  re-verify rather than citing a URL inline
- `:coverage/not-covered` in `facts.edn` read before promising anything the
  register does not establish: no article text, no licence categories or
  terms, no PDF forms, and no fees are asserted by it
- approval workflow for any filing, registration, or compliance-program
  submission
- named referral relationship with Japan-licensed counsel or a registered
  agent for anything beyond checklist/draft assistance
- monthly audit export

## Certification

Certified operators must prove data provenance, audit traceability, that
automated actions cannot bypass the Construction-Licensing Compliance Governor, and a working
referral relationship with Japan-licensed counsel or a registered agent for
whatever licensed representation Japanese law requires for actual
MLIT filings.
