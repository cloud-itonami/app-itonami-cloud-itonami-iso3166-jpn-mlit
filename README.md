# cloud-itonami-iso3166-jpn-mlit

Open ISO 3166 Agency Blueprint for **JPN-MLIT**: Ministry of Land, Infrastructure, Transport and Tourism
(国土交通省, MLIT) — a Japan-agency-level LEAF under
the `cloud-itonami-iso3166-jpn` country-level coordinator.

This repository designs a forkable OSS business for an independent
compliance consultant: an already-incorporated operator (typically one
already using `cloud-itonami-iso3166-jpn` for general Japan market entry)
gets a Compliance Advisor + independent **Construction-Licensing Compliance Governor** to
navigate construction-business licensing (建設業許可) under the Construction Business Act (建設業法) for an operator bidding on public-works infrastructure contracts, and building-code (建築基準法) compliance for a delivered structure.

## No robotics premise — digital/data service exemption

Agency-specific compliance navigation is a pure data/software service with
no physical-domain work — the same exemption class as `cloud-itonami-6310`
and `cloud-itonami-gtin-*`. `blueprint.edn` sets
`:itonami.blueprint/robotics false` and `:required-technologies` lists only
real capabilities (`:identity`, `:forms`, `:dmn`, `:bpmn`, `:audit-ledger`),
no `:robotics`.

## Core Contract

```text
operator intake + prior filing/compliance history
        |
        v
Compliance Advisor -> Construction-Licensing Compliance Governor -> compliance draft, or human sign-off
        |
        v
gated filing / registration / compliance-program submission + audit ledger
```

No automated proposal can submit a filing or registration the governor
refuses, suppress a compliance record, or claim a legal conclusion the
governor has not cleared. `:filing/submit` is never in any phase's `:auto`
set — it always requires human sign-off (mirrors `cloud-itonami-M6910`'s
`filing-submit-never-auto-at-any-phase` invariant).

## What this is NOT

- **Not Ministry of Land, Infrastructure, Transport and Tourism (国土交通省) itself, and not the
  government of Japan.** See [`docs/business-model.md`](docs/business-model.md)
  for the boundary with `com-etzhayyim-ooyake`, `matsurigoto`,
  `com-etzhayyim-toritsugi`, `legal-entity.etzhayyim.com`,
  `cloud-itonami-M6910`, and the country-level `cloud-itonami-iso3166-jpn`.
- **Not legal or tax advice.** Every regulatory claim must cite the
  official MLIT source — see [Regulatory sources](#regulatory-sources) — and
  route final filings to Japan-licensed counsel or a registered agent where
  the law requires licensed representation.

## Capability layer

Resolves via [`kotoba-lang/iso3166`](https://github.com/kotoba-lang/iso3166)
(code `JPN-MLIT`, `:parent "JPN"`, cross-referenced to ooyake's
`gov.jpn.mlit`). Required capabilities:

- :identity
- :forms
- :dmn
- :bpmn
- :audit-ledger

See [`docs/business-model.md`](docs/business-model.md) and
[`docs/operator-guide.md`](docs/operator-guide.md).

## Regulatory sources

`facts.edn` is the register every regulatory claim in this repository has to
cite. It is tx-data, so it loads the same way as every other EDN corpus here:

```clojure
(d/transact conn (edn/read-string (slurp "facts.edn")))
```

`kbb --backend sci scripts/verify-facts.cljk` re-fetches all of it against the live
authority and exits `0` verified / `1` the register is wrong / `2` the run
could not answer. The third code exists because a check that could not run
must not return the same value as a check that ran and found nothing.

Each entry names *which* check establishes it, because they are not
interchangeable:

| `:source/verify` | What it establishes |
|---|---|
| `:e-gov-law-id` | The id resolves through the e-Gov law API to the recorded title **and** law number. Status is never consulted: `laws.e-gov.go.jp` answers 200 for `/law/<anything>`. |
| `:page-identity` | 2xx, **and** the final URL is still the page asked for, **and** the declared charset, **and** the recorded `<title>`. |
| `:page-text` | All of the above, plus every string in `:page/must-contain`. |

Three measured reasons that shape is not over-engineering — all three found on
this register's own hosts, by asking rather than assuming:

- **近畿地方整備局 (`www.kkr.mlit.go.jp`) answers HTTP 200 for every path**,
  landing on a site-renewal notice. A status-only checker reports a pass for
  pages that do not exist, so this register cites nothing on that host.
- **関東地方整備局 (`www.ktr.mlit.go.jp`) serves its 404 body at the requested
  URL, carrying the same `<title>` as its front page.** Status is the only
  thing separating a real page from an invented one there — neither the final
  URL nor the title can. The `:host-behaviour` entities re-measure that on
  every run instead of recording it in a dated comment, because a dated
  comment becomes a constant the moment it is written.
- **The contractor registry is served as Windows-31J.** `Response.text()`
  decodes as UTF-8 regardless, which turns its title into mojibake and makes
  every Japanese `:page/must-contain` on it absent. Entries that are not UTF-8
  declare `:page/charset`, and the run re-measures that too.

`:coverage/not-covered` records what the register does **not** establish:
article text, the licence categories and terms, every PDF, fees, and JCIP —
whose hostname has no address record from here, so it is cited nowhere.
Not-cited is recorded as not-cited, never as absent.

## License

AGPL-3.0-or-later.
