# ShopEase — React Checkout Demo

A production-quality ecommerce demo with a **VWO Feature Management & Experimentation**–driven checkout experience. Built with React, TypeScript, Vite, Material UI, and React Router.

---

## Table of Contents

1. [Quick Start](#quick-start)
2. [VWO Integration Overview](#vwo-integration-overview)
3. [VWO SDK Methods & APIs](#vwo-sdk-methods--apis)
4. [VWO Configuration](#vwo-configuration)
5. [Feature Flag Variables](#feature-flag-variables)
6. [Variable → Application Mapping](#variable--application-mapping)
7. [Purchase Conversion Tracking](#purchase-conversion-tracking)
8. [User Context & Bucketing](#user-context--bucketing)
9. [Fallback Behaviour](#fallback-behaviour)
10. [Debug Panel & Console Logs](#debug-panel--console-logs)
11. [Testing Variations](#testing-variations)
12. [Checkout Flows](#checkout-flows)
13. [Project Structure](#project-structure)
14. [Tech Stack](#tech-stack)

---

## Quick Start

### Prerequisites

- Node.js 18+
- npm 9+

### Install & Run

```bash
cd react-checkout-demo
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Production Build

```bash
npm run build
npm run preview
```

---

## VWO Integration Overview

This app uses the official [VWO FME React SDK](https://github.com/wingify/vwo-fme-react-sdk) (`vwo-fme-react-sdk`) to:

1. **Initialize** the SDK and user context
2. **Evaluate** the `checkoutFlowOptimization` feature flag
3. **Read variables** via `flag.getVariables()` to control checkout UI/flow
4. **Track** the `purchaseVwo` conversion event on successful orders

```
App Load
   │
   ▼
VWOProvider (SDK init + user context)
   │
   ▼
useVWOClient() ──────────────► SDK readiness check
   │
   ▼
useGetFlag('checkoutFlowOptimization')
   │
   ├── flag.isEnabled()       ──► Feature on/off
   └── flag.getVariables()    ──► Checkout configuration
   │
   ▼
useCheckoutConfig() ─────────► UI components consume config
   │
   ▼
Place Order (success)
   │
   ▼
useTrackEvent() ─────────────► purchaseVwo conversion event
```

**Design principle:** All VWO SDK calls live in `src/services/vwo.ts` and hooks (`useCheckoutConfig`, `useCompletePurchase`). UI components only consume `useCheckoutConfig()` — they never call the SDK directly.

---

## VWO SDK Methods & APIs

| VWO SDK Method / API | Type | File | Purpose |
|----------------------|------|------|---------|
| `VWOProvider` | Component | `src/App.tsx` | Bootstraps the VWO SDK for the entire React tree. Receives `config` (Account ID, SDK Key) and `userContext` (visitor ID + custom variables). Remounts on new user via `key={userId}`. |
| `createVwoConfig()` | Helper | `src/services/vwo.ts` | Builds `IVWOOptions` with Account ID, SDK Key, and debug logger. Passed to `VWOProvider`. |
| `createUserContext(userId)` | Helper | `src/services/vwo.ts` | Builds `IVWOContextModel` with visitor `id` and targeting attributes (`membership`, `country`, `device`). Passed to `VWOProvider`. |
| `generateUserId()` | Helper | `src/services/vwo.ts` | Creates a random visitor ID (`customer-{n}`) for feature bucketing. New ID on page refresh or "Generate New User". |
| `useVWOClient()` | React Hook | `src/hooks/useCheckoutConfig.tsx` | Returns `{ isReady }` to confirm the SDK client has initialized before evaluating flags. |
| `useGetFlag(featureKey)` | React Hook | `src/hooks/useCheckoutConfig.tsx` | Fetches and evaluates the `checkoutFlowOptimization` flag for the current user. Returns `{ flag, isReady }`. |
| `flag.isEnabled()` | Flag API | `src/services/vwo.ts` → `evaluateFlag()` | Checks whether the feature flag is enabled for the current visitor. Exposed as `isEnabled` in `useCheckoutConfig()`. |
| `flag.getVariables()` | Flag API | `src/services/vwo.ts` → `evaluateFlag()` | **Primary variable source.** Returns all flag variables as an array. Parsed by `parseVariablesFromFlag()` into a key-value map. `getVariable()` is intentionally **not** used. |
| `parseVariablesFromFlag()` | Helper | `src/services/vwo.ts` | Converts `flag.getVariables()` array output into `{ express_checkout_enabled, checkout_layout, ... }`. |
| `resolveCheckoutConfig()` | Helper | `src/services/vwo.ts` | Maps parsed variables to typed checkout config with production-safe defaults. |
| `evaluateFlag()` | Helper | `src/services/vwo.ts` | Orchestrates `flag.isEnabled()` + `flag.getVariables()`, handles errors, and triggers fallback when needed. |
| `useCheckoutConfig()` | App Hook | `src/hooks/useCheckoutConfig.tsx` | **Single consumption point** for UI. Exposes `config`, `variables`, `isEnabled`, `variationName`, `userId`, `generateNewUser()`. |
| `useTrackEvent()` | React Hook | `src/hooks/useCompletePurchase.ts` | Returns `{ trackEvent, isReady }` for sending custom conversion events to VWO. |
| `trackEvent('purchaseVwo', props)` | Event API | `src/hooks/useCompletePurchase.ts` | Fires the **primary conversion metric** after a successful order. Called once per completed purchase only. |

### What Is NOT Used

| SDK Method | Reason |
|------------|--------|
| `flag.getVariable(key)` | Per requirements, all variables are read via `flag.getVariables()` only |
| `useGetFlagVariable()` | Same — bulk `getVariables()` approach is used instead |
| `useGetFlagVariables()` | Variables are read directly from the `flag` object returned by `useGetFlag()` |
| `useSetAttribute()` | User targeting is handled via `customVariables` in `createUserContext()` |
| `init()` (standalone) | SDK is initialized through `VWOProvider` with `config` prop |

---

## VWO Configuration

All credentials are hardcoded in `src/services/vwo.ts` for demo purposes. No `.env` files are used.

| Setting | Constant | Value |
|---------|----------|-------|
| Account ID | `VWO_ACCOUNT_ID` | `995166` |
| SDK Key | `VWO_SDK_KEY` | `89534224fb2eba29d9a51c6a2a50c5b6` |
| Feature Flag Key | `VWO_FEATURE_FLAG_KEY` | `checkoutFlowOptimization` |
| Purchase Event | `VWO_PURCHASE_EVENT` | `purchaseVwo` |

### Initialization (App.tsx)

```tsx
<VWOProvider key={userId} config={createVwoConfig()} userContext={userContext}>
  <CheckoutConfigProvider userId={userId} onUserIdChange={handleUserIdChange}>
    {/* app */}
  </CheckoutConfigProvider>
</VWOProvider>
```

### Feature Evaluation (useCheckoutConfig.tsx)

```tsx
const { isReady: clientReady } = useVWOClient();
const { flag, isReady: flagReady } = useGetFlag(VWO_FEATURE_FLAG_KEY);
const evaluation = evaluateFlag(flag, flagReady && clientReady, sdkStatus);
```

### Variable Retrieval (vwo.ts)

```tsx
const rawArray = flag.getVariables();          // SDK call — returns array
const rawVariables = parseVariablesFromFlag(rawArray);  // App parsing
const config = resolveCheckoutConfig(rawVariables, false); // Typed config
```

---

## Feature Flag Variables

| Variable Name | Data Type | Default (Production) | Test (Express Checkout) | Description |
|---------------|-----------|----------------------|---------------------------|-------------|
| `express_checkout_enabled` | Boolean | `false` | `true` | Enables Express Checkout (Cart → Payment → Success) |
| `checkout_layout` | String | `"classic"` | `"modern"` | UI layout: `classic`, `modern`, or `minimal` |
| `show_progress_bar` | Boolean | `true` | `false` | Show/hide checkout progress stepper |
| `enable_guest_checkout` | Boolean | `true` | `true` | Show guest checkout message on shipping form |
| `payment_provider` | String | `"stripe"` | `"stripe"` | Payment gateway label: `stripe`, `paypal`, `razorpay` |
| `recommended_products` | Boolean | `false` | `true` | Show "You may also like" on checkout sidebar |
| `shipping_step_enabled` | Boolean | `true` | `false` | Include or skip shipping address/method steps |

---

## Variable → Application Mapping

| Variable | Controlled By | Affects |
|----------|---------------|---------|
| `express_checkout_enabled` | `CheckoutContext` → `buildCheckoutSteps()` | Checkout steps: express = Payment only; classic = full flow |
| `checkout_layout` | `CheckoutPage` → `getCheckoutLayoutStyles()` | Card styling, spacing, typography, grid layout |
| `show_progress_bar` | `CheckoutStepper` | Renders or hides the `Stepper` component |
| `enable_guest_checkout` | `ShippingForm` | Shows "Checking out as a guest" banner |
| `payment_provider` | `PaymentForm`, `ReviewOrder` | Payment label text (Stripe / PayPal / Razorpay) |
| `recommended_products` | `CheckoutPage` → `RecommendedProducts` | Shows 3 product recommendations in order summary |
| `shipping_step_enabled` | `CheckoutContext` → `buildCheckoutSteps()` | Adds/removes Shipping Address and Shipping Method steps |

All variables flow through:

```
flag.getVariables()
  → parseVariablesFromFlag()
    → resolveCheckoutConfig()
      → useCheckoutConfig().config
        → UI components
```

---

## Purchase Conversion Tracking

### When It Fires

The `purchaseVwo` event fires **only** when:

- Form validation passes
- Order is successfully simulated
- User clicks **Place Order** on the final step

It does **not** fire on validation failure, checkout abandonment, or page refresh.

### Implementation (useCompletePurchase.ts)

```tsx
const { trackEvent, isReady: trackEventReady } = useTrackEvent();

if (trackEventReady) {
  await trackEvent(VWO_PURCHASE_EVENT, eventProperties);
}
```

### Event Payload

| Property | Source |
|----------|--------|
| `orderId` | Generated order ID (`ORD-XXXXXX`) |
| `totalAmount` | Cart subtotal + shipping |
| `currency` | `"USD"` |
| `paymentProvider` | `variables.payment_provider` |
| `checkoutType` | `"Express Checkout"` or `"Classic Checkout"` |
| `checkoutLayout` | `variables.checkout_layout` |
| `itemCount` | Number of cart items |
| `shippingEnabled` | `variables.shipping_step_enabled` |
| `recommendedProductsShown` | `variables.recommended_products` |

---

## User Context & Bucketing

| Attribute | Value | Purpose |
|-----------|-------|---------|
| `id` | `customer-{random}` | Unique visitor ID for consistent bucketing per session |
| `membership` | `gold` | Targeting / segmentation variable |
| `country` | `US` | Targeting / segmentation variable |
| `device` | `desktop` | Targeting / segmentation variable |

**Bucketing behaviour:**

| Action | Result |
|--------|--------|
| Page refresh | New `customer-{random}` ID → re-bucketed |
| "Generate New User" (debug panel) | New ID + `VWOProvider` remount → re-evaluate flag |
| Same session navigation | Same user ID → consistent variation |

---

## Fallback Behaviour

If SDK initialization, feature evaluation, or variable parsing fails, the app uses defaults from `src/config/checkoutConfig.ts`:

| Variable | Fallback Value |
|----------|----------------|
| `express_checkout_enabled` | `false` |
| `checkout_layout` | `"classic"` |
| `show_progress_bar` | `true` |
| `enable_guest_checkout` | `true` |
| `payment_provider` | `"stripe"` |
| `recommended_products` | `false` |
| `shipping_step_enabled` | `true` |

The application never crashes — it degrades gracefully to the production default checkout.

---

## Debug Panel & Console Logs

### VWO Feature Debug Panel

Floating panel (bottom-right) showing:

- SDK status and readiness
- Feature flag name and enabled state
- Visitor ID and variation name
- All variables (JSON)
- Resolved checkout config
- **Generate New User** button

### Console Logs

| Log | When |
|-----|------|
| `[VWO] SDK Initialized` | `useVWOClient().isReady` becomes `true` |
| `[VWO] Generated User ID: customer-XXXXXX` | New visitor created |
| `[VWO] Feature Evaluated: checkoutFlowOptimization` | Flag evaluated |
| `[VWO] Feature Enabled: true/false` | `flag.isEnabled()` result |
| `[VWO] Variation Name: ...` | Assigned variation |
| `[VWO] Variables Received: {...}` | Parsed `getVariables()` output |
| `[VWO] Fallback Activated` | SDK/evaluation failure |
| `[Purchase] Purchase Started` | Place Order clicked |
| `[Purchase] Purchase Completed` | Order simulated |
| `[Purchase] Generated Order ID: ORD-XXXXXX` | Order ID created |
| `[Purchase] Event Payload: {...}` | VWO event properties |
| `[Purchase] VWO Purchase Event Triggered Successfully` | `trackEvent('purchaseVwo')` succeeded |

---

## Testing Variations

1. **VWO Dashboard** — Change variable values on `checkoutFlowOptimization`
2. **Browser Refresh** — Generates a new visitor ID and re-buckets
3. **Debug Panel** — Click **Generate New User** to re-bucket without refreshing

---

## Checkout Flows

Driven by VWO variables:

| Scenario | Flow |
|----------|------|
| **Classic** (production default) | Cart → Shipping Address → Shipping Method → Payment → Review → Success |
| **Express** (`express_checkout_enabled = true`) | Cart → Payment → Success |
| **No Shipping** (`shipping_step_enabled = false`) | Cart → Payment → Review → Success |

### Application Routes

| Route | Page |
|-------|------|
| `/` | Home |
| `/products` | Product listing |
| `/product/:id` | Product details |
| `/cart` | Shopping cart |
| `/checkout` | VWO-controlled checkout |
| `/success` | Order confirmation + `purchaseVwo` already tracked |

---

## Project Structure

```
src/
├── App.tsx                      # VWOProvider setup
├── services/
│   ├── vwo.ts                   # SDK config, flag evaluation, variable parsing
│   ├── purchaseService.ts       # Order creation, event payload builder
│   └── orderStorage.ts          # Session storage for completed orders
├── hooks/
│   ├── useCheckoutConfig.tsx    # useGetFlag + useVWOClient → app config
│   └── useCompletePurchase.ts   # useTrackEvent → purchaseVwo conversion
├── config/
│   └── checkoutConfig.ts        # Fallback defaults only
├── components/
│   ├── VwoDebugPanel.tsx        # Live VWO debug UI
│   └── ...checkout components   # Consume useCheckoutConfig()
├── context/
│   ├── CartContext.tsx
│   └── CheckoutContext.tsx      # Steps driven by VWO config
├── pages/
│   ├── CheckoutPage.tsx
│   └── OrderSuccessPage.tsx
└── types/
    ├── vwo.ts
    └── order.ts
```

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| UI | React 19, Material UI 6 |
| Language | TypeScript |
| Build | Vite 8 |
| Routing | React Router 7 |
| Feature Flags | [vwo-fme-react-sdk](https://github.com/wingify/vwo-fme-react-sdk) |

---

## License

MIT

---

## Website Flow

End-to-end user journeys for the **Control** (production defaults) and **Variation** (Express Checkout test) experiences driven by the `checkoutFlowOptimization` feature flag.

### Control Flow

Production defaults: classic checkout, progress bar enabled, shipping steps enabled, no recommendations.

```mermaid
flowchart TD
    A[Landing Page] --> B[Browse Products]
    B --> C[Product Details]
    C --> D[Add to Cart]
    D --> E[Shopping Cart]
    E --> F[Checkout - Classic Layout]
    F --> G[Progress Bar]
    G --> H[Shipping Address]
    H --> I[Shipping Method]
    I --> J[Payment - Stripe]
    J --> K[Review Order]
    K --> L[Place Order]
    L --> M[purchaseVwo Event]
    M --> N[Thank You Page]
    N --> O[Continue Shopping]
```

### Variation Flow

Express Checkout test values: modern layout, no progress bar, shipping skipped, recommendations shown, review skipped.

```mermaid
flowchart TD
    A[Landing Page] --> B[Browse Products]
    B --> C[Product Details]
    C --> D[Add to Cart]
    D --> E[Shopping Cart]
    E --> F[Express Checkout - Modern Layout]
    F --> G[Payment - Stripe]
    G --> H[Place Order]
    H --> I[purchaseVwo Event]
    I --> J[Thank You Page]
    J --> K[Continue Shopping]

    F -.->|Skipped| S1[Progress Bar]
    F -.->|Skipped| S2[Shipping Address]
    F -.->|Skipped| S3[Shipping Method]
    F -.->|Skipped| S4[Review Order]
    F --> R[Recommended Products]

    style F fill:#e94560,color:#fff
    style R fill:#e94560,color:#fff
    style S1 fill:#f9f9f9,stroke:#ccc,stroke-dasharray:4 4
    style S2 fill:#f9f9f9,stroke:#ccc,stroke-dasharray:4 4
    style S3 fill:#f9f9f9,stroke:#ccc,stroke-dasharray:4 4
    style S4 fill:#f9f9f9,stroke:#ccc,stroke-dasharray:4 4
```
