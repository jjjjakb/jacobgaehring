# ChatGPT Instant Checkout: What Merchants Need to Know

![](https://jacobgaehring.com/wp-content/uploads/2025/09/ChatGPT-Instant-Checkout-What-Merchants-Need-to-Know.png "ChatGPT Instant Checkout What Merchants Need to Know")

![](https://jacobgaehring.com/wp-content/uploads/2025/09/ChatGPT-Instant-Checkout-What-Merchants-Need-to-Know.png "ChatGPT Instant Checkout What Merchants Need to Know")

# ChatGPT Instant Checkout: What Merchants Need to Know

[AI](https://jacobgaehring.com/category/ai/), [eCommerce](https://jacobgaehring.com/category/ecommerce/)

Sep 30, 2025

Contents

- [How Instant Checkout works (end-to-end)](#How_Instant_Checkout_works_end-to-end "How Instant Checkout works (end-to-end)")
  - [1) Shoppers search naturally](#1_Shoppers_search_naturally "1) Shoppers search naturally")
  - [2) Compare options in one place](#2_Compare_options_in_one_place "2) Compare options in one place")
  - [3) Purchase inside ChatGPT](#3_Purchase_inside_ChatGPT "3) Purchase inside ChatGPT")
  - [4) Payments & speed](#4_Payments_speed "4) Payments & speed")
  - [5) Post-purchase & tracking](#5_Post-purchase_tracking "5) Post-purchase & tracking")
- [Discovery, fees, and fairness](#Discovery_fees_and_fairness "Discovery, fees, and fairness")
- [Implementation paths for merchants & dev teams](#Implementation_paths_for_merchants_dev_teams "Implementation paths for merchants & dev teams")
  - [A) Quick path (Shopify / Etsy)](#A_Quick_path_Shopify_Etsy "A) Quick path (Shopify / Etsy)")
  - [B) ACP integration (flexible / enterprise)](#B_ACP_integration_flexible_enterprise "B) ACP integration (flexible / enterprise)")
  - [Product feed](#Product_feed "Product feed")
- [Availability & rollout](#Availability_rollout "Availability & rollout")
- [Practical checklist to get started](#Practical_checklist_to_get_started "Practical checklist to get started")
- [Why this matters for ecommerce teams](#Why_this_matters_for_ecommerce_teams "Why this matters for ecommerce teams")
- [FAQ](#FAQ "FAQ")

OpenAI has introduced **Instant Checkout** inside ChatGPT, powered by the **Agentic Commerce Protocol (ACP)**, an open standard built by OpenAI and Stripe. Merchants can surface products in ChatGPT’s shopping search and let customers complete purchases in the same conversation, while keeping full control over orders, payments, fulfillment, and the customer relationship.

- **Sell inside ChatGPT:** Shoppers can discover products via natural-language shopping queries and purchase without leaving the chat.
- **Ranking is relevance-only:** Product results in ChatGPT are *ranked by relevance* to the query; Instant Checkout listings **do not** get a ranking boost.
- **Pay only on purchase:** Discovery is free; OpenAI charges a **small fee only when a purchase is made** (refunded if there’s a return).
- **Merchant of record:** You remain the merchant of record and own orders, payments, fulfillment, and post-purchase support.
- **US-only (for now):** Live in the United States today with US merchants; OpenAI’s goal is to expand to more geographies next year.

## How Instant Checkout works (end-to-end)

### 1) Shoppers search naturally

People tell ChatGPT what they want (e.g., “a durable carry-on under $300”). ChatGPT recommends relevant products from across the web, and **any merchant can be discovered**. Results are ranked purely by query relevance and context.

### 2) Compare options in one place

When a shopper taps a product, ChatGPT shows where it’s available. **Merchant ordering is ranked** on signals like availability, price, quality, whether you’re the maker/primary seller, and whether Instant Checkout is enabled. Even without Instant Checkout, **ChatGPT links directly to your site**—but enabling it reduces friction and can improve conversion.

### 3) Purchase inside ChatGPT

Customers confirm order/payment/shipping and tap **Pay Merchant**, agreeing to your terms. **You accept/decline, charge, and fulfill on your existing systems** as merchant of record.

### 4) Payments & speed

Customers can pay by **credit card, Apple Pay, Google Pay, or Stripe’s Link**. For **ChatGPT Plus/Pro** users, shipping & payment details can be **prefilled** (editable) to accelerate checkout. Payment data flows securely via trusted providers **directly from buyer to merchant**.

### 5) Post-purchase & tracking

You send the confirmation email and handle fulfillment, returns, and support. Buyers can **view their orders in ChatGPT** and track on your site. Orders placed through ChatGPT **cannot be used to auto-subscribe customers to marketing emails**.

## Discovery, fees, and fairness

- **Organic discovery:** It’s free to appear; **you pay only a small fee on successful purchases**, refunded on returns.
- **Search neutrality:** **Instant Checkout does not boost rankings.** Product ranking is relevance-only; merchant ordering considers availability, price, quality, and seller type.

## Implementation paths for merchants & dev teams

### A) Quick path (Shopify / Etsy)

If you’re a **Shopify or Etsy** merchant, you’re **already eligible—no integration required**. Apply to join, prep your feed, and you’re good to go as eligibility rolls out.

### B) ACP integration (flexible / enterprise)

Build checkout with the **Agentic Commerce Protocol**, designed to work with your current stack and multiple processors. **Stripe users can enable payments with a single line of code**; other processors can connect via **Stripe’s Shared Payment Token API** or the **ACP Delegated Payments spec**.

### Product feed

Prepare your **product feed** to OpenAI’s specifications, then submit via the **merchant application** to be onboarded on a rolling basis.

---

## Availability & rollout

OpenAI notes Instant Checkout is **live only in the US today** with **US merchants**, with the **goal to expand** to more user and merchant geographies **next year**. If you’re outside the US, you can still apply so you’re in the pipeline as coverage grows.

---

## Practical checklist to get started

1. **Apply** to the program from the **Merchant application form**.
2. **Assemble your product feed** per OpenAI’s specs.
3. **Choose your integration path:**
   - Shopify/Etsy (no integration)
   - **ACP** with Stripe (Shared Payment Token / Link) or your existing processor (ACP Delegated Payments).
4. **Confirm policies:** You retain merchant of record status; **no automatic marketing sign-ups from orders**; ensure your post-purchase flows (emails, returns, support) are wired.
5. **Measure:** Track conversion lift from reduced friction and compare Instant Checkout vs. click-out journeys.

---

## Why this matters for ecommerce teams

- **Lower friction = higher conversion:** By keeping discovery and checkout in one flow, Instant Checkout can compress the funnel.
- **Agent-native commerce:** ACP future-proofs your stack for AI agents that can transact safely across channels.
- **Own the relationship:** Unlike marketplaces, **you** remain merchant of record and control CX end-to-end.

## FAQ

Is there a ranking boost for Instant Checkout products?

No. Product ranking in ChatGPT shopping search is relevance-only. Instant Checkout doesn’t get a ranking boost.


What does it cost to be listed?

Discovery is free. OpenAI charges a small fee only when a purchase is made; fees are refunded if the order is returned.


Who holds the customer relationship?

You do. You’re the merchant of record with control over orders, payments, fulfillment, and support.


Which payment options are supported?

Credit cards, Apple Pay, Google Pay, and Link by Stripe; Plus/Pro users can have details prefilled (editable) for faster checkout.


Where is Instant Checkout available today?

As of September 30, 2025, it’s live in the US for US merchants; expansion is planned for next year.

![](https://jacobgaehring.com/wp-content/uploads/2025/05/featured-image-17.jpg)

[AEO](https://jacobgaehring.com/category/aeo/), [AI](https://jacobgaehring.com/category/ai/), [AI Marketing](https://jacobgaehring.com/category/ai-marketing/), [AI SEO](https://jacobgaehring.com/category/ai-seo/)

## [AI Max Redefines Marketing Strategies Amid Traffic Declines](https://jacobgaehring.com/ai-max-redefines-marketing-strategies-amid-traffic-declines/)

![AEO Startups Redefine AI Marketing Strategies](https://jacobgaehring.com/wp-content/uploads/2025/05/ChatGPT-Image-May-26-2025-12_41_33-PM.png)

[AEO](https://jacobgaehring.com/category/aeo/), [AI](https://jacobgaehring.com/category/ai/), [AI Development](https://jacobgaehring.com/category/ai-development/), [AI Marketing](https://jacobgaehring.com/category/ai-marketing/), [AI SEO](https://jacobgaehring.com/category/ai-seo/)

## [AEO Startups Redefine AI Marketing Strategies](https://jacobgaehring.com/aeo-startups-redefine-ai-marketing-strategies/)

![](https://jacobgaehring.com/wp-content/uploads/2025/05/featured-image-1.webp)

[AEO](https://jacobgaehring.com/category/aeo/), [AI](https://jacobgaehring.com/category/ai/), [AI Development](https://jacobgaehring.com/category/ai-development/), [AI Marketing](https://jacobgaehring.com/category/ai-marketing/), [AI SEO](https://jacobgaehring.com/category/ai-seo/)

## [AI Chatbots Transform Online Retail Experience](https://jacobgaehring.com/ai-chatbots-transform-online-retail-experience/)

![](https://jacobgaehring.com/wp-content/uploads/2025/05/featured-image.png)

[AEO](https://jacobgaehring.com/category/aeo/), [AI](https://jacobgaehring.com/category/ai/), [AI Development](https://jacobgaehring.com/category/ai-development/), [AI Marketing](https://jacobgaehring.com/category/ai-marketing/)

## [AI Boosts Walkability and Retail Efficiency](https://jacobgaehring.com/ai-boosts-walkability-and-retail-efficiency/)

![](https://jacobgaehring.com/wp-content/uploads/2025/05/featured-image-10.jpg)

[AI](https://jacobgaehring.com/category/ai/)

## [AI Tools Transform Design and HR Landscapes](https://jacobgaehring.com/ai-tools-transform-design-and-hr-landscapes/)

![](https://jacobgaehring.com/wp-content/uploads/2025/02/featured-image-3.png)

[AI](https://jacobgaehring.com/category/ai/), [eCommerce](https://jacobgaehring.com/category/ecommerce/)

## [AI Boosts Retail Sales by 25% with Personalized Offers](https://jacobgaehring.com/ai-boosts-retail-sales-by-25-with-personalized-offers/)

![](https://jacobgaehring.com/wp-content/uploads/2025/02/featured-image-5.jpeg)

[AI](https://jacobgaehring.com/category/ai/)

## [AI’s Impact on Retail: A New Era of Customer Loyalty](https://jacobgaehring.com/ais-impact-on-retail-a-new-era-of-customer-loyalty/)

![Social Commerce Revolution: How Instagram and TikTok are Redefining Online Shopping](https://jacobgaehring.com/wp-content/uploads/2025/02/DALL·E-2025-02-02-21.20.37-A-vibrant-Pixar-style-digital-illustration-depicting-people-engaging-in-social-commerce.-The-scene-shows-a-futuristic-shopping-environment-where-indiv.webp)

[eCommerce](https://jacobgaehring.com/category/ecommerce/)

## [Social Commerce Revolution: How Instagram and TikTok are Redefining Online Shopping](https://jacobgaehring.com/social-commerce-revolution/)

![Shopify SEO best practices](https://jacobgaehring.com/wp-content/uploads/2025/01/DALL·E-2025-01-30-11.41.15-A-Pixar-style-vibrant-landscape-oriented-illustration-representing-Shopify-SEO-best-practices.-The-scene-features-a-friendly-robotic-assistant-or-dig.webp)

[eCommerce](https://jacobgaehring.com/category/ecommerce/), [SEO](https://jacobgaehring.com/category/seo/)

## [Shopify SEO Best Practices for Your Store](https://jacobgaehring.com/shopify-seo-best-practices-for-your-store/)

![The Rise of Social Commerce: Transforming E-commerce Strategies](https://jacobgaehring.com/wp-content/uploads/2025/01/DALL·E-2025-01-27-10.44.14-A-Pixar-style-vibrant-and-engaging-landscape-oriented-illustration-depicting-the-rise-of-social-commerce.-The-scene-features-a-person-doing-a-livestr.webp)

[eCommerce](https://jacobgaehring.com/category/ecommerce/)

## [The Rise of Social Commerce: Transforming E-commerce Strategies](https://jacobgaehring.com/the-rise-of-social-commerce/)