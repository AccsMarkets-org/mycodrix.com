# Pricing architecture
Default currency USD; all values admin-editable, draft vs published states.

| Plan | Monthly | Keywords | Pages/mo | Articles/mo | Reporting | Notable |
|---|---|---|---|---|---|---|
| Essential | $500 | 25 | 5 | – | Monthly | audit, basic technical & local, 2 competitor reviews, dashboard, shared support |
| Growth | $999 | 75 | 10 | 2 | Monthly | advanced technical, local, 3 competitor reviews, basic AI search |
| Scale | $1,999 | 150 | 20 | 4 | Biweekly | advanced AI search, 5 competitor reviews, dedicated AM |
| Authority | $3,499 | 300 | 40 | 8 | Weekly | comprehensive technical, 10 competitor reviews, dedicated AM |
| Enterprise | Quote | custom | custom | custom | custom | |

Engine entities: Plan, PlanVersion (draft/published), Feature, Interval (one-time/monthly/quarterly/annual), Discount, Coupon, SetupFee, AddOn, TaxRule, Currency, Quote. Quarterly/annual discounts are **owner decisions** (none assumed). No fake discounts/countdowns. Limits, exclusions, implementation responsibilities and third-party costs must be shown per plan at checkout.
