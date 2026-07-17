# Migration Inventory & URL Map — jacobgaehring.com → new Next.js site

Every indexable URL from the archival crawl, with an explicit decision.
No page disappears without a decision. Generated from `migration_inventory.json`.

## Decision summary

| Decision | Count | Meaning |
|---|---|---|
| **migrate** | 57 | Move to a corresponding new page (may be rewritten) |
| **consolidate** | 61 | Merge into a parent/topic page; 301 to closest replacement |
| **review** | 6 | Hold for Jacob's editorial decision before migrating |
| **archive** | 7 | Keep in archive, not published; 301 to closest replacement |
| **remove** | 19 | Delete; 301 to closest relevant replacement |

**Total indexable URLs:** 150  ·  **301 redirects:** 147


## MIGRATE (57)

| Old URL | New URL | Type | Words | Inbound | Notes |
|---|---|---|---|---|---|
| `/` | `/` | page | 1022 | 150 | Homepage - rebuild with new positioning. Missing meta desc/OG. _[no-meta-desc]_ |
| `/aeo-for-ecommerce-how-online-stores-can-win-in-ai-driven-search` | `/insights/aeo-for-ecommerce-how-online-stores-can-win-in-ai-driven-search` | post | 1137 | 12 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/ai-search-optimization-the-new-frontier-of-organic-visibility` | `/insights/ai-search-optimization-the-new-frontier-of-organic-visibility` | post | 1115 | 12 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/assess-your-current-systems-a-comprehensive-guide-for-businesses` | `/insights/assess-your-current-systems-a-comprehensive-guide-for-businesses` | post | 720 | 6 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/blog` | `/insights` | blog-index | 101 | 150 | Blog index/pagination -> /insights. _[no-meta-desc,dup]_ |
| `/blog/page/2` | `/insights` | blog-index | 128 | 0 | Blog index/pagination -> /insights. _[no-meta-desc,dup]_ |
| `/blog/page/3` | `/insights` | blog-index | 123 | 0 | Blog index/pagination -> /insights. _[no-meta-desc,dup]_ |
| `/blog/page/4` | `/insights` | blog-index | 24 | 0 | Blog index/pagination -> /insights. _[no-meta-desc,dup]_ |
| `/blog/page/5` | `/insights` | blog-index | 24 | 0 | Blog index/pagination -> /insights. _[no-meta-desc,dup]_ |
| `/chatgpt-instant-checkout-merchant-guide` | `/insights/chatgpt-instant-checkout-merchant-guide` | post | 1682 | 90 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/comments/feed` | `/insights/feed.xml` | feed | 0 | 66 | RSS feed endpoint - re-implement on new site, not a page. _[no-meta-desc]_ |
| `/contact` | `/contact` | page | 33 | 0 | Contact page. NOTE: contains FAKE placeholder address/phone/email - must be replaced. _[no-meta-desc]_ |
| `/digital-marketing-services` | `/services` | page | 133 | 0 | Services hub. _[no-meta-desc]_ |
| `/digital-marketing-services/ecommerce-services` | `/services/ecommerce` | page | 1714 | 150 | eCommerce services hub. |
| `/digital-marketing-services/ecommerce-services/bigcommerce-development` | `/services/ecommerce` | page | 2 | 0 | BigCommerce -> eCommerce service. _[no-meta-desc]_ |
| `/digital-marketing-services/ecommerce-services/shopify-development` | `/services/ecommerce` | page | 2 | 0 | Shopify -> eCommerce service. _[no-meta-desc]_ |
| `/digital-marketing-services/ecommerce-services/woocommerce-development` | `/services/ecommerce` | page | 2 | 0 | WooCommerce -> eCommerce service. _[no-meta-desc]_ |
| `/digital-marketing-services/web-design` | `/services/web-design-development` | page | 840 | 150 | Web design service page. _[no-meta-desc]_ |
| `/e-commerce-platform-migration-comprehensive-guide` | `/insights/e-commerce-platform-migration-comprehensive-guide` | post | 2305 | 9 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/ecommerce-seo-tips` | `/insights/ecommerce-seo-tips` | post | 1517 | 19 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/ecommerce-strategy-optimization` | `/services/ecommerce` | page | 910 | 0 | eCommerce strategy + metrics page. _[no-meta-desc]_ |
| `/email-sms-and-marketing-automation` | `/services/marketing-systems` | page | 907 | 150 | Email/SMS/automation -> marketing systems. |
| `/feed` | `/insights/feed.xml` | feed | 0 | 66 | RSS feed endpoint - re-implement on new site, not a page. _[no-meta-desc]_ |
| `/how-to-get-your-website-cited-by-chatgpt-and-other-ai-tools` | `/insights/how-to-get-your-website-cited-by-chatgpt-and-other-ai-tools` | post | 1039 | 12 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/how-to-migrate-and-manage-bundles-a-comprehensive-guide` | `/insights/how-to-migrate-and-manage-bundles-a-comprehensive-guide` | post | 1266 | 5 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/how-to-optimize-faq-pages-for-ai-search-and-aeo` | `/insights/how-to-optimize-faq-pages-for-ai-search-and-aeo` | post | 962 | 12 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/integrating-pos-and-online-orders-a-complete-guide` | `/insights/integrating-pos-and-online-orders-a-complete-guide` | post | 1382 | 5 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/introducing-operator-openais-new-ai-assistant-boosting-your-productivity` | `/insights/introducing-operator-openais-new-ai-assistant-boosting-your-productivity` | post | 1732 | 8 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/magento-to-woocommerce-migration` | `/insights/magento-to-woocommerce-migration` | post | 1592 | 15 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/mastering-landing-page-development-a-comprehensive-guide-to-high-converting-pages` | `/insights/mastering-landing-page-development-a-comprehensive-guide-to-high-converting-pages` | post | 1533 | 13 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/project` | `/work` | project-index | 28 | 1 | Project archive -> new Work index. _[no-meta-desc]_ |
| `/project/blu-scarpa` | `/work/blu-scarpa` | project | 39 | 4 | Case study -> new case-study template. _[no-meta-desc]_ |
| `/project/blu-scarpa-branding` | `/work/blu-scarpa` | project | 202 | 150 | Case study -> new case-study template. _[no-meta-desc]_ |
| `/project/del-toro-x-moda-operandi` | `/work/del-toro-x-moda-operandi` | project | 0 | 4 | Case study -> new case-study template. _[no-meta-desc]_ |
| `/project/gab-product-photography` | `/work/gab-product-photography` | project | 691 | 2 | Case study -> new case-study template. _[no-meta-desc,dup]_ |
| `/project/hues` | `/work/hues` | project | 44 | 4 | Case study -> new case-study template. _[no-meta-desc]_ |
| `/project/joshua-wade-lifestyle` | `/work/joshua-wade-lifestyle` | project | 0 | 2 | Case study -> new case-study template. _[no-meta-desc]_ |
| `/project/justin-jesso-merch` | `/work/justin-jesso-tour-merch` | project | 46 | 4 | Case study -> new case-study template. _[no-meta-desc]_ |
| `/project/justin-jesso-tour-merch` | `/work/justin-jesso-tour-merch` | project | 216 | 150 | Case study -> new case-study template. _[no-meta-desc]_ |
| `/project/kts-method` | `/work/kts-method` | project | 0 | 3 | Case study -> new case-study template. _[no-meta-desc]_ |
| `/project/limone` | `/work/limone` | project | 44 | 4 | Case study -> new case-study template. _[no-meta-desc]_ |
| `/project/palm-tree-crew-coachella` | `/work/palm-tree-crew-coachella` | project | 72 | 150 | Case study -> new case-study template. _[no-meta-desc]_ |
| `/project/palm-tree-crew-coachella-bandanas` | `/work/palm-tree-crew-coachella` | project | 52 | 3 | Case study -> new case-study template. _[no-meta-desc]_ |
| `/project/product-design` | `/work/product-design` | project | 435 | 3 | Case study -> new case-study template. _[no-meta-desc]_ |
| `/project/stch-media-group` | `/work/stch-media-group` | project | 42 | 4 | Case study -> new case-study template. _[no-meta-desc]_ |
| `/project/the-stoop` | `/work/the-stoop` | project | 47 | 3 | Case study -> new case-study template. _[no-meta-desc]_ |
| `/shopify-seo-best-practices-for-your-store` | `/insights/shopify-seo-best-practices-for-your-store` | post | 1578 | 20 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/social-commerce-revolution` | `/insights/social-commerce-revolution` | post | 1486 | 18 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/the-future-of-e-commerce-emerging-trends-for-2025-and-beyond` | `/insights/the-future-of-e-commerce-emerging-trends-for-2025-and-beyond` | post | 1409 | 17 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/the-rise-of-social-commerce` | `/insights/the-rise-of-social-commerce` | post | 1362 | 18 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/the-ultimate-guide-to-migrating-gift-cards` | `/insights/the-ultimate-guide-to-migrating-gift-cards` | post | 1158 | 15 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/the-ultimate-guide-to-optimizing-product-pages-for-better-conversions` | `/insights/the-ultimate-guide-to-optimizing-product-pages-for-better-conversions` | post | 1023 | 20 | Evergreen/how-to article - migrate, update stats, flag unverified claims. _[no-meta-desc]_ |
| `/the-value-of-local-seo-for-portland-companies` | `/insights/the-value-of-local-seo-for-portland-companies` | post | 1128 | 8 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/top-web-design-trends-for-2025` | `/insights/top-web-design-trends-for-2025` | post | 1310 | 13 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/what-is-answer-engine-optimization-aeo` | `/services/aeo` | page | 1530 | 150 | AEO pillar page -> AEO service. |
| `/wix-to-squarespace-migration` | `/insights/wix-to-squarespace-migration` | post | 1915 | 16 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |
| `/wordpress-web-design-in-portland-a-locals-guide` | `/insights/wordpress-web-design-in-portland-a-locals-guide` | post | 1242 | 9 | Evergreen/how-to article - migrate, update stats, flag unverified claims. |

## CONSOLIDATE (61)

| Old URL | New URL | Type | Words | Inbound | Notes |
|---|---|---|---|---|---|
| `/agentic-ai-cuts-ad-sales-time-by-30` | `/insights` | post | 65 | 83 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/ai-boosts-ad-conversions-by-65-across-industries` | `/insights` | post | 54 | 83 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/ai-boosts-retail-sales-by-25-with-personalized-offers` | `/insights` | post | 60 | 23 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc,dup]_ |
| `/ai-boosts-retail-sales-by-25-with-personalized-offers-2` | `/insights` | post | 60 | 9 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc,dup]_ |
| `/ai-boosts-walkability-and-retail-efficiency` | `/insights` | post | 71 | 24 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/ai-driven-pricing-a-new-era-in-retail` | `/insights` | post | 60 | 3 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/ai-enhances-retail-experience-with-smart-solutions` | `/insights` | post | 46 | 20 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/ai-in-retail-enhancing-customer-experiences` | `/insights` | post | 52 | 20 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/ai-max-boosts-ad-precision-amid-traffic-shifts` | `/insights` | post | 65 | 20 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/ai-max-for-search-unveils-hidden-high-intent-queries` | `/insights` | post | 60 | 83 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/ai-max-redefines-marketing-strategies-amid-traffic-declines` | `/insights` | post | 59 | 26 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. |
| `/ai-pricing-a-new-era-for-retail` | `/insights` | post | 58 | 3 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/ais-impact-on-retail-a-new-era-of-customer-loyalty` | `/insights` | post | 52 | 10 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/ais-role-in-retail-a-new-era-of-customer-engagement` | `/insights` | post | 59 | 20 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/ais-role-in-retail-pricing-a-new-era` | `/insights` | post | 809 | 3 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/ais-role-in-retail-real-time-pricing-and-personalization` | `/insights` | post | 52 | 3 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/ais-role-in-shaping-retail-experiences` | `/insights` | post | 58 | 13 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/amazons-ai-tools-redefine-ad-targeting-precision` | `/insights` | post | 63 | 83 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/author/jacob` | `/about` | author | 114 | 50 | Author archive -> About page. _[no-meta-desc,dup]_ |
| `/author/jacob/page/10` | `/about` | author | 88 | 1 | Author archive -> About page. _[no-meta-desc]_ |
| `/author/jacob/page/2` | `/about` | author | 112 | 2 | Author archive -> About page. _[no-meta-desc]_ |
| `/author/jacob/page/3` | `/about` | author | 130 | 2 | Author archive -> About page. _[no-meta-desc]_ |
| `/author/jacob/page/4` | `/about` | author | 87 | 2 | Author archive -> About page. _[no-meta-desc,dup]_ |
| `/author/jacob/page/5` | `/about` | author | 79 | 2 | Author archive -> About page. _[no-meta-desc,dup]_ |
| `/author/jacob/page/6` | `/about` | author | 117 | 2 | Author archive -> About page. _[no-meta-desc,dup]_ |
| `/author/jacob/page/7` | `/about` | author | 141 | 2 | Author archive -> About page. _[no-meta-desc,dup]_ |
| `/author/jacob/page/8` | `/about` | author | 144 | 2 | Author archive -> About page. _[no-meta-desc,dup]_ |
| `/author/jacob/page/9` | `/about` | author | 135 | 2 | Author archive -> About page. _[no-meta-desc]_ |
| `/branding` | `/work` | page | 258 | 0 | Old capability page with fake metrics; fold into Work + services. _[no-meta-desc]_ |
| `/category/aeo` | `/insights` | taxonomy | 133 | 86 | Blog category archive -> /insights topic filter. _[no-meta-desc,dup]_ |
| `/category/aeo/page/2` | `/insights` | taxonomy | 136 | 1 | Blog category archive -> /insights topic filter. _[no-meta-desc]_ |
| `/category/ai` | `/insights` | taxonomy | 114 | 101 | Blog category archive -> /insights topic filter. _[no-meta-desc,dup]_ |
| `/category/ai-development` | `/insights` | taxonomy | 136 | 88 | Blog category archive -> /insights topic filter. _[no-meta-desc]_ |
| `/category/ai-marketing` | `/insights` | taxonomy | 133 | 86 | Blog category archive -> /insights topic filter. _[no-meta-desc,dup]_ |
| `/category/ai-seo` | `/insights` | taxonomy | 133 | 99 | Blog category archive -> /insights topic filter. _[no-meta-desc,dup]_ |
| `/category/ai/page/2` | `/insights` | taxonomy | 124 | 1 | Blog category archive -> /insights topic filter. _[no-meta-desc]_ |
| `/category/ecommerce` | `/insights` | taxonomy | 114 | 97 | Blog category archive -> /insights topic filter. _[no-meta-desc,dup]_ |
| `/category/ecommerce/page/2` | `/insights` | taxonomy | 144 | 2 | Blog category archive -> /insights topic filter. _[no-meta-desc,dup]_ |
| `/category/ecommerce/page/3` | `/insights` | taxonomy | 76 | 1 | Blog category archive -> /insights topic filter. _[no-meta-desc]_ |
| `/category/local-seo` | `/insights` | taxonomy | 127 | 70 | Blog category archive -> /insights topic filter. _[no-meta-desc]_ |
| `/category/seo` | `/insights` | taxonomy | 142 | 82 | Blog category archive -> /insights topic filter. _[no-meta-desc,dup]_ |
| `/category/small-business` | `/insights` | taxonomy | 171 | 84 | Blog category archive -> /insights topic filter. _[no-meta-desc,dup]_ |
| `/category/uncategorized` | `/insights` | taxonomy | 108 | 83 | Blog category archive -> /insights topic filter. _[no-meta-desc,dup]_ |
| `/category/uncategorized/page/2` | `/insights` | taxonomy | 107 | 2 | Blog category archive -> /insights topic filter. _[no-meta-desc]_ |
| `/category/uncategorized/page/3` | `/insights` | taxonomy | 117 | 1 | Blog category archive -> /insights topic filter. _[no-meta-desc,dup]_ |
| `/category/web-design` | `/insights` | taxonomy | 171 | 78 | Blog category archive -> /insights topic filter. _[no-meta-desc,dup]_ |
| `/category/web-development` | `/insights` | taxonomy | 171 | 78 | Blog category archive -> /insights topic filter. _[no-meta-desc,dup]_ |
| `/category/wordpress` | `/insights` | taxonomy | 171 | 75 | Blog category archive -> /insights topic filter. _[no-meta-desc,dup]_ |
| `/digital-marketing-services/portland-ecommerce-services` | `/services/ecommerce` | page | 1366 | 0 | Portland eCommerce -> eCommerce (local angle). |
| `/digital-marketing-services/wordpress-web-design-portland` | `/services/web-design-development` | page | 1033 | 1 | WP web design -> web design/dev. |
| `/email-sms-and-marketing-automation/klaviyo-flow-setup` | `/services/marketing-systems` | page | 1025 | 0 | Klaviyo flows -> marketing systems. _[dup]_ |
| `/exploring-e-commerce-trends-for-2025-innovations-shaping-the-future-of-online-shopping` | `/insights` | post | 921 | 20 | AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim. _[no-meta-desc]_ |
| `/klaviyo-flow-setup` | `/services/marketing-systems` | page | 1025 | 1 | Klaviyo flows -> marketing systems. _[dup]_ |
| `/lifestyle-photography` | `/work` | page | 691 | 0 | Old capability page with fake metrics; fold into Work + services. _[no-meta-desc,dup]_ |
| `/photography` | `/work` | page | 77 | 0 | Old capability page with fake metrics; fold into Work + services. _[no-meta-desc]_ |
| `/project_category/branding` | `/work` | taxonomy | 80 | 2 | Project taxonomy archive -> fold into /work filters. _[no-meta-desc,dup]_ |
| `/project_category/lifestyle-photography` | `/work` | taxonomy | 43 | 0 | Project taxonomy archive -> fold into /work filters. _[no-meta-desc]_ |
| `/project_category/logo-design` | `/work` | taxonomy | 36 | 6 | Project taxonomy archive -> fold into /work filters. _[no-meta-desc]_ |
| `/project_category/logo-design/page/2` | `/work` | taxonomy | 43 | 1 | Project taxonomy archive -> fold into /work filters. _[no-meta-desc]_ |
| `/project_category/product-development` | `/work` | taxonomy | 80 | 0 | Project taxonomy archive -> fold into /work filters. _[no-meta-desc,dup]_ |
| `/project_category/product-photography` | `/work` | taxonomy | 81 | 0 | Project taxonomy archive -> fold into /work filters. _[no-meta-desc]_ |

## REVIEW (6)

| Old URL | New URL | Type | Words | Inbound | Notes |
|---|---|---|---|---|---|
| `/aeo-startups-redefine-ai-marketing-strategies` | `/insights/aeo-startups-redefine-ai-marketing-strategies` | post | 65 | 27 | Needs editorial review (possible AI-generated, dup, or outdated). |
| `/ai-chatbots-transform-online-retail-experience` | `/insights/ai-chatbots-transform-online-retail-experience` | post | 60 | 27 | Needs editorial review (possible AI-generated, dup, or outdated). _[no-meta-desc]_ |
| `/ai-tools-transform-design-and-hr-landscapes` | `/insights/ai-tools-transform-design-and-hr-landscapes` | post | 71 | 15 | Needs editorial review (possible AI-generated, dup, or outdated). _[no-meta-desc]_ |
| `/boosting-your-seo-5-key-strategies-for-2024` | `/insights/boosting-your-seo-5-key-strategies-for-2024` | post | 926 | 3 | Needs editorial review (possible AI-generated, dup, or outdated). _[no-meta-desc]_ |
| `/navigating-tariff-challenges-in-retail` | `/insights/navigating-tariff-challenges-in-retail` | post | 50 | 3 | Needs editorial review (possible AI-generated, dup, or outdated). _[no-meta-desc]_ |
| `/top-5-strategies-to-boost-your-websites-seo-performance-in-2024` | `/insights/top-5-strategies-to-boost-your-websites-seo-performance-in-2024` | post | 917 | 3 | Needs editorial review (possible AI-generated, dup, or outdated). _[no-meta-desc]_ |

## ARCHIVE (7)

| Old URL | New URL | Type | Words | Inbound | Notes |
|---|---|---|---|---|---|
| `/project/logos` | `/work` | project | 421 | 150 | Category-index 'project', not a real case study. _[no-meta-desc]_ |
| `/project/page/2` | `/work` | project | 56 | 2 | Category-index 'project', not a real case study. _[no-meta-desc]_ |
| `/project/page/3` | `/work` | project | 52 | 2 | Category-index 'project', not a real case study. _[no-meta-desc]_ |
| `/project/page/4` | `/work` | project | 36 | 1 | Category-index 'project', not a real case study. _[no-meta-desc]_ |
| `/project/photography` | `/work` | project | 273 | 150 | Category-index 'project', not a real case study. _[no-meta-desc]_ |
| `/project/video-production` | `/work` | project | 2 | 150 | Category-index 'project', not a real case study. _[no-meta-desc]_ |
| `/project/web-design` | `/work` | project | 94 | 1 | Category-index 'project', not a real case study. _[no-meta-desc]_ |

## REMOVE (19)

| Old URL | New URL | Type | Words | Inbound | Notes |
|---|---|---|---|---|---|
| `/2024/08` | `—` | date-archive | 81 | 65 | Date archive - low value, thin/duplicate listing. _[no-meta-desc]_ |
| `/2025/01` | `—` | date-archive | 142 | 65 | Date archive - low value, thin/duplicate listing. _[no-meta-desc,dup]_ |
| `/2025/01/page/2` | `—` | date-archive | 136 | 2 | Date archive - low value, thin/duplicate listing. _[no-meta-desc]_ |
| `/2025/01/page/3` | `—` | date-archive | 124 | 1 | Date archive - low value, thin/duplicate listing. _[no-meta-desc]_ |
| `/2025/02` | `—` | date-archive | 87 | 65 | Date archive - low value, thin/duplicate listing. _[no-meta-desc,dup]_ |
| `/2025/02/page/2` | `—` | date-archive | 79 | 2 | Date archive - low value, thin/duplicate listing. _[no-meta-desc,dup]_ |
| `/2025/02/page/3` | `—` | date-archive | 117 | 2 | Date archive - low value, thin/duplicate listing. _[no-meta-desc,dup]_ |
| `/2025/02/page/4` | `—` | date-archive | 141 | 1 | Date archive - low value, thin/duplicate listing. _[no-meta-desc,dup]_ |
| `/2025/05` | `—` | date-archive | 108 | 65 | Date archive - low value, thin/duplicate listing. _[no-meta-desc,dup]_ |
| `/2025/05/page/2` | `—` | date-archive | 133 | 2 | Date archive - low value, thin/duplicate listing. _[no-meta-desc,dup]_ |
| `/2025/05/page/3` | `—` | date-archive | 122 | 1 | Date archive - low value, thin/duplicate listing. _[no-meta-desc]_ |
| `/2025/09` | `—` | date-archive | 114 | 65 | Date archive - low value, thin/duplicate listing. _[no-meta-desc,dup]_ |
| `/dipi_faq_category/aeo` | `—` | taxonomy | 277 | 0 | Divi FAQ taxonomy (plugin artifact). Not real content. _[no-meta-desc,dup]_ |
| `/dipi_faq_category/ecommerce` | `—` | taxonomy | 277 | 0 | Divi FAQ taxonomy (plugin artifact). Not real content. _[no-meta-desc,dup]_ |
| `/dipi_faq_category/email-and-sms-marketing` | `—` | taxonomy | 277 | 0 | Divi FAQ taxonomy (plugin artifact). Not real content. _[no-meta-desc,dup]_ |
| `/dipi_faq_category/web-design` | `—` | taxonomy | 277 | 0 | Divi FAQ taxonomy (plugin artifact). Not real content. _[no-meta-desc,dup]_ |
| `/home-3` | `—` | page | 154 | 0 | Abandoned alternate homepage draft (CLOSED MONDAY / Divi test). _[no-meta-desc]_ |
| `/home2` | `—` | page | 0 | 0 | Abandoned alternate homepage draft (CLOSED MONDAY / Divi test). _[no-meta-desc]_ |
| `/sample-page` | `—` | page | 165 | 0 | Default WordPress sample page. No value. _[no-meta-desc]_ |