# Research log (Phase 0)

## Verification status — read first
| Item | Status | Detail |
|---|---|---|
| Companies House record for CODRIX LTD / 17415775 | **NOT VERIFIED** | `find-and-update.company-information.service.gov.uk` is blocked by this session's network policy (HTTP 403 from proxy). A web search for the name + number returned no matching record (it returned other similarly named companies). This does not prove the company is absent (a very recent registration may not be indexed). **Owner must confirm** name, number, incorporation date, SIC codes and registered office against the register. |
| Incorporation date "24 August 2026" | Unverified | Taken from brief. |
| Competitor sites (15+) | **Not fetched directly** | webfx.com, npdigital.com, stripe.com, linear.app, vercel.com, ahrefs.com, semrush.com, awwwards.com all refused by the proxy. See COMPETITOR-ANALYSIS.md for what is sourced vs. recommendation. |
| GOV.UK / ICO | Not fetched directly | Only search-result summaries obtained (see below). Primary-source review remains to be done by owner/counsel. |

To unblock: allow the hosts above (plus `ico.org.uk`, `www.gov.uk`, `find-and-update.company-information.service.gov.uk`) in the environment network settings, then re-run Phase 0 research.

## Sourced findings (via web search summaries, not page fetches)
- WebFX publicly lists SEO from roughly $2,900–$3,000/month on its own pages; G2 lists $2,500/month (possibly stale). Pricing for PPC/design is "contact us". Source: search results for webfx.com/seo/services/monthly-seo and g2.com/products/webfx/pricing. → Opportunity: CODRIX's $500–$3,499 published ladder is far more accessible and transparent.
- ICO: PECR requires consent for non-essential cookies; the UK GDPR consent standard applies; no pre-ticked boxes; continued browsing is not consent; refusal must not block site access. ICO guidance on "storage and access technologies" was reportedly updated in 2026 (third-party summaries only; **verify on ico.org.uk**). Source: ico.org.uk/cookies and linked guidance pages.

## Method note
No claims about competitor design, copy, or features are presented as verified unless listed above.
