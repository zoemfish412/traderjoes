# Martech hand-off

Everything below is scaffolded **off**. To ship it, set `enabled: true` on `consent.cmp` and on each route in `stardust/martech-contract.json`, then re-run `deploy/scripts/martech-scaffold.mjs` and `dynamics/scripts/dynamics-check.mjs` to confirm the enabled tags load. Enabled tags load on `www.traderjoes.com` only; preview with `?martech=on` (add `&consent=accept` to grant every category).

## Consent

- **CMP:** none detected
- **Model `owner-decision`:** no evidence of consent gating inside the tag manager. Keep the source behaviour (route `category` null), or set a route `category` to a consent group id to load that tag manager only once the group is granted.
- **Google Consent Mode:** consent-mode calls in `tags/www.googletagmanager.com-gtm-GTM-PK37XV6.js`. Check it with the owner before gating a route on a category.
- **Categories:** no CMP configuration read — run `spec-martech.mjs` first, or decide categories with the owner.

## Routes

| id | vendor | src | CMP groups listing its host | enabled |
|---|---|---|---|---|
| adobe-launch | Adobe Launch | `https://assets.adobedtm.com/6e431df7a05d/5db4ef24a88a/launch-d59077aff956.min.js` | — | false |
| google-tag-manager | Google Tag Manager | `https://www.googletagmanager.com/gtm.js?id=GTM-PK37XV6` | — | false |

Also seen, not routed (loaded by the tag manager or inline on the source — confirm each still fires): analytics: Google Analytics / Ads.

## Rewrite before go-live

These read the old URLs or DOM and will not match the migrated pages:
- rule `RL091990f198584dac958084c0caf1343d` AA - Global Link Tracking (s.tl) - All Links — selectors `a`
- data element `Internal Search Results Returned` — selectors `p.SearchTotal_searchTotal__amount__226Me`

## Data layer

The source pages expose `adobeDataLayer`, `dataLayer`; keep the same global names.
google-tag-manager (read by the model, not parsed) rules fire on data-layer pushes; the migrated pages must push the same events: `gtm.js (page view)` (1) · `page view` (1).
Data elements read these data-layer paths: `lookup table on environment (Live / tjs.com Staging / tjs.com Pre-Production)`.
Ask the owner for the tagging plan (solution design reference): each event, its payload and the interaction that pushes it. With it, add each push in the block that owns the interaction.

- google-tag-manager rule tagTJ_GoogleAnalytics (Universal Analytics __ua, TRACK_PAGEVIEW) — listens for `gtm.js (page view)` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-PK37XV6.js — tag {"function":"__ua","vtp_trackType":"TRACK_PAGEVIEW"}; tracking id via __smm lookup Live/Staging/Pre-Production → UA-15671700-1 / UA-15671700-2
- google-tag-manager rule Google tag G-2HMPBJHQ41 (__googtag, send_page_view true) — listens for `page view` — read by the model at stardust/martech/tags/www.googletagmanager.com-gtm-GTM-PK37XV6.js — tag {"function":"__googtag","vtp_tagId":"G-2HMPBJHQ41"}

## Tag-manager notes (read by the model, not parsed)

**google-tag-manager:**
- Container also issues Google Consent Mode calls (see consent-mode.json); no CMP detected on the source.
- The __smm environment lookup keys on hostname labels; the new host needs the owner to map it to Live before page views report.
- Klaviyo onsite (static.klaviyo.com/onsite/js/klaviyo.js?company_id=YyBHyr) is in the rendered DOM but not in the server HTML, the GTM library or the Launch library: injected by the source app bundle. Not routed; the owner adds a route if it is kept.

Confirm everything read by the model against the owner's tagging plan.
