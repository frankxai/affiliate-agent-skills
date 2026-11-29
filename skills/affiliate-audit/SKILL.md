---
name: affiliate-audit
description: Audit AI-tool mentions against the affiliate program catalog and traffic data. Use when qualifying partnership opportunities, reviewing comparison articles, or deciding whether an existing placement can carry a tracked link.
---

# Affiliate audit

Run the read-only command against the Markdown or MDX directory of the owning publication. Add the optional traffic export when available.

```bash
node scripts/affiliate-audit.mjs --content=../site/content --traffic=../private/traffic.json
```

The traffic input has the shape `{"pages":[{"path":"/blog/example","visitors":0}]}`. Keep an observed zero. Omit the traffic argument when the count is unknown. Use the file's reporting period when describing totals. The output lists programs, covered posts, observed visitor counts and candidate placements. Use `--write` only when the generated audit belongs in the current checkout.

## Qualify each candidate

1. Record the intended brand, page and acquisition channel. A missing catalog link is a lead to investigate. Reconcile private CRM, issuer email and the existing redirect registry before proposing an application.
2. Read the vendor's current program page and applicable signed terms. Record source, verification date, eligibility, country, permitted channels and restrictions. Hold a tracked placement when the channel is prohibited, terms conflict or eligibility is unresolved. Use a direct official product URL for editorial context.
3. Determine the editorial recommendation from the workload evidence. Keep measured results, vendor claims and editorial judgment distinct. A commission or popularity score can prioritize partnership work only.
4. Route an unjoined eligible vendor through the existing affiliate-ops skill. For an approved placement verify the issuer-assigned destination and payout owner privately. Use the existing redirect service and a visible disclosure next to the recommendation.
5. Return one row per proposed placement with page, vendor, evidence, observed traffic or unknown, relationship status, channel decision and next owner. Count outbound clicks, confirmed conversions and settled commissions separately.

For example, an issuer approval combined with a restriction on organic search means a search-led comparison keeps a direct product link. A confirmed account with conflicting destinations goes to the private redirect owner before any existing route changes. Publish only public program metadata and examples with synthetic identifiers.
