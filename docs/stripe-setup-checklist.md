# Bård Ionson Studio — Stripe & Vercel Setup Checklist

Saved guide for enabling Stripe checkout across `bardionson.art` and your specialty sites (`spiral-bardionson.superrare.com`, `sage-66.sageanomaly.com`, `fountain-art.com`, `inthesky.art`, `bardsfreakyfaces.com`).

> Note: Print-at-Home digital downloads on `/print-at-home` remain on **Payhip** (`https://payhip.com/b/D43zs`). Stripe handles physical editions, prints, Q7 Display Scopes, and originals. Tax settings below are technical configuration notes, not formal tax or legal advice.

---

## Step 1: Enable Stripe Tax (Virginia & US Sales Tax)

1. Open **Stripe Dashboard → Settings → Tax**.
2. Set your **origin business address** in Virginia.
3. Set your **default product tax code** to **General - Tangible Goods** (`txcd_99999999`) for physical art, prints, and Display Scopes.
4. Under **Registrations**, add **Virginia** so Stripe calculates Virginia state and local sales tax at checkout.

---

## Step 2: Create Shared Products, Prices & Shipping Rates in Stripe

Create each item **once** in Stripe—the exact same Products & Prices power both Stripe Payment Links today and multi-item Cart Checkout Sessions later:

1. Open **Stripe Dashboard → Product catalog → + Add product** and create **One-off** products for any works you want purchasable by Card / Apple Pay:
   - **Q7 Entity Display Scope** (`q7-display-scope`) — `$550.00 USD`
   - **Fountain #405** (`fountain-405`) — `$4,000.00 USD` *(optional if preferring freight quote by inquiry)*
   - **Faces In The Cloud** (`faces-in-the-cloud`) — `$2,400.00 USD` *(optional)*
   - *(Future editions)* **Instax / Polaroid Studio Proof Sets** or **Signed Photo-Paper Prints**
2. Open **Stripe Dashboard → Product catalog → Shipping rates** and create flat shipping rates (for example, **US Insured Shipping** and **International Insured Shipping**).

---

## Step 3: Connect Stripe to Vercel (Choose Option A, Option B, or Both)

In **Vercel → Project Settings → Environment Variables**, add the variables for the checkout mode you want:

### Option A — Fastest Launch (Stripe Payment Links, 5 minutes)
1. In Stripe, open each Product → click **Create payment link**.
2. Enable:
   - **Collect shipping address**
   - **Collect tax automatically**
   - Your **Shipping rates**
3. Under **After payment**, select **Don't show confirmation page → Redirect customers to your website**, and enter:
   ```text
   https://bardionson.art/collect/thank-you
   ```
4. Add the `https://buy.stripe.com/...` URLs to Vercel:
   - `NEXT_PUBLIC_STRIPE_LINK_Q7_SCOPE_US` *(falls back to `NEXT_PUBLIC_STRIPE_LINK_Q7_SCOPE` if set)*
   - `NEXT_PUBLIC_STRIPE_LINK_Q7_SCOPE_INTL`
   - `NEXT_PUBLIC_STRIPE_LINK_FOUNTAIN_405`
   - `NEXT_PUBLIC_STRIPE_LINK_FACES_CLOUD`
   - `NEXT_PUBLIC_STRIPE_LINK_BONES_SKY`

### Option B — Cart-Ready Checkout Sessions (`/api/checkout`)
1. Open **Stripe Dashboard → Developers → API keys** and copy your live **Secret key** (`sk_live_...`) into Vercel:
   - `STRIPE_SECRET_KEY`
2. Open each Product in Stripe, copy its **Price ID** (`price_...`), and add it in Vercel:
   - `STRIPE_PRICE_Q7_DISPLAY_SCOPE`
   - `STRIPE_PRICE_FOUNTAIN_405`
   - `STRIPE_PRICE_FACES_IN_THE_CLOUD`
   - `STRIPE_PRICE_BONES_IN_THE_SKY`

*(Whenever `STRIPE_SECRET_KEY` and `STRIPE_PRICE_<SKU>` are set, `WorkPurchasePanel` automatically upgrades the **Buy Now (Card / Apple Pay)** button on `/collect/[slug]` to use `/api/checkout` with automatic tax & shipping.)*

### Deploy
Trigger a **Redeploy** in Vercel after saving your environment variables.

---

## Step 4: Link Specialty Sites Into `bardionson.art`

On **`spiral-bardionson.superrare.com/?view=device`** or **`sage-66.sageanomaly.com/gallery?view=device`**, point your Card / Apple Pay purchase button on any numbered scope (e.g., `Scope-07`) to:

```text
https://bardionson.art/collect/q7-entity-display-scope?from=spiral-bardionson&item=Scope-07&return=https://spiral-bardionson.superrare.com/?view=device
```

- Buyers see an arrival banner (`Arrived from Spiral / SuperRare · Selected item: Scope-07`) and a return link.
- Stripe receipts automatically receive `client_reference_id` (e.g., `q7-display-scope__spiral-bardionson__Scope-07`).
- Specialty sites can also read live prices, stock status, and links anytime from:
  - `GET https://bardionson.art/api/store/inventory`
  - `GET https://bardionson.art/api/store/inventory?sku=q7-display-scope`

---

## Step 5: Turning On the Multi-Item Shopping Cart Later

The catalog SKUs (`sku`, `unitAmountCents`), `CartItem` model (`src/lib/commerce.ts`), and multi-item `/api/checkout` endpoint are already built. When you are ready for collectors to bundle multiple items (Q7 Scope + Instax Proof Sets + Prints) in one checkout:
1. Add a `CartProvider` in the root layout using `COMMERCE_CONFIG.cartStorageKey`.
2. Add an **Add to Cart** button and slide-over bag drawer that `POST`s `{ items: [{ sku, quantity, note }] }` to `/api/checkout`.
3. Set `NEXT_PUBLIC_ENABLE_CART=true` in Vercel.
