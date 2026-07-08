# ShopEase — React Checkout Demo

A production-quality ecommerce demo built with React, TypeScript, Vite, Material UI, and React Router. ShopEase sells premium electronics with a full shopping and multi-step checkout flow — now powered by **VWO Feature Management & Experimentation**.

## Quick Start

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
cd react-checkout-demo
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## VWO Feature Experimentation Integration

This application uses the [VWO FME React SDK](https://github.com/wingify/vwo-fme-react-sdk) to dynamically control the checkout experience via the `checkoutFlowOptimization` feature flag.

### SDK Installation

The SDK is installed as a project dependency:

```bash
npm install vwo-fme-react-sdk
```

### VWO API Settings

All VWO configuration is hardcoded in `src/services/vwo.ts` for demo purposes. No `.env` files are used.

| API Setting | Value | Used In |
|-------------|-------|---------|
| Account ID | `995166` | `createVwoConfig()` → `VWOProvider` |
| SDK Key | `89534224fb2eba29d9a51c6a2a50c5b6` | `createVwoConfig()` → `VWOProvider` |
| Feature Flag Key | `checkoutFlowOptimization` | `useGetFlag()` in `useCheckoutConfig.tsx` |
| Purchase Event | `purchaseVwo` | `useTrackEvent()` in `useCompletePurchase.ts` |

**User context** (passed to `VWOProvider` / `useGetFlag`):

| Setting | Value |
|---------|-------|
| User ID | `customer-{random}` (generated per session) |
| `membership` | `gold` |
| `country` | `US` |
| `device` | `desktop` |

> **Note:** In production, store Account ID and SDK Key securely via environment variables or a secrets manager.

### SDK Initialization

The app wraps the entire application tree with the official `VWOProvider`:

```tsx
<VWOProvider config={createVwoConfig()} userContext={userContext}>
  <CheckoutConfigProvider>
    {/* app routes */}
  </CheckoutConfigProvider>
</VWOProvider>
```

The user ID persists for the current browser session. Refreshing the page generates a new ID so the visitor is re-bucketed.

### Feature Flag: `checkoutFlowOptimization`

After the SDK initializes, the feature flag is evaluated via `useGetFlag`. All variables are fetched using:

```typescript
const variables = flag.getVariables();
```

Variables are parsed into a key-value map in `src/services/vwo.ts` and exposed to the UI through the `useCheckoutConfig()` hook.

### Feature Flag Variables

| Variable Name | Data Type | Default Value (Production) | Test Value (Express Checkout) | Description |
|---------------|-----------|----------------------------|-------------------------------|-------------|
| `express_checkout_enabled` | Boolean | `false` | `true` | Enables the new Express Checkout flow. |
| `checkout_layout` | String | `"classic"` | `"modern"` | Controls the checkout UI layout (`classic`, `modern`, `minimal`). |
| `show_progress_bar` | Boolean | `true` | `false` | Displays or hides the checkout progress indicator. |
| `enable_guest_checkout` | Boolean | `true` | `true` | Allows customers to checkout without logging in. |
| `payment_provider` | String | `"stripe"` | `"stripe"` | Specifies the payment gateway (`stripe`, `paypal`, `razorpay`). Kept the same to isolate the experiment. |
| `recommended_products` | Boolean | `false` | `true` | Shows personalized product recommendations during checkout. |
| `shipping_step_enabled` | Boolean | `true` | `false` | Displays the shipping step. Disabled to simulate a faster checkout for eligible products. |

### Testing Different Variations

1. **Change values in the VWO dashboard** — update variable values for the `checkoutFlowOptimization` flag. With polling enabled, changes propagate to the app.
2. **Refresh the browser** — generates a new random user ID and re-buckets the visitor.
3. **Use the Debug Panel** — click **Generate New User** in the bottom-right panel to create a new visitor and re-evaluate the feature without refreshing.

### VWO Feature Debug Panel

A floating panel in the bottom-right corner displays:

- SDK status and readiness
- Feature flag name and enabled state
- Generated user ID and variation name
- All variables (pretty-printed JSON)
- Resolved checkout configuration
- **Generate New User** button for instant re-bucketing

### Fallback Behaviour

If SDK initialization fails, feature evaluation fails, or variables are unavailable, the app falls back to the original default checkout configuration defined in `src/config/checkoutConfig.ts`. The application never crashes.

Console logs are emitted for key events:

- `[VWO] SDK Initialized`
- `[VWO] Generated User ID`
- `[VWO] Feature Evaluated`
- `[VWO] Variables Received`
- `[VWO] Fallback Activated`
- `[Purchase] Purchase Started` / `Purchase Completed` / `VWO Purchase Event Triggered Successfully` (event: `purchaseVwo`)

## Routes

| Route | Page |
|-------|------|
| `/` | Home — hero, categories, featured & trending products |
| `/products` | Product listing with search & category filters |
| `/product/:id` | Product details with specs and add-to-cart |
| `/cart` | Shopping cart |
| `/checkout` | Dynamic multi-step checkout (VWO-controlled) |
| `/success` | Order confirmation |

## Checkout Flows

### Classic (default)

```
Cart → Shipping Address → Shipping Method → Payment → Review → Success
```

### Express (`express_checkout_enabled = true`)

```
Cart → Payment → Success
```

### No Shipping (`shipping_step_enabled = false`)

```
Cart → Payment → Review → Success
```

## Folder Structure

```
src/
├── components/
│   ├── layout/              # Navbar, Footer, Layout shell
│   ├── VwoDebugPanel.tsx    # Floating VWO debug panel
│   ├── RecommendedProducts.tsx
│   └── ...checkout components
├── pages/                   # Route-level page components
├── context/                 # Cart & Checkout state (Context API)
├── hooks/
│   └── useCheckoutConfig.tsx  # VWO config hook + provider
├── services/
│   ├── vwo.ts               # SDK config, evaluation, variable parsing
│   └── orderService.ts
├── config/
│   └── checkoutConfig.ts    # Fallback defaults only
├── data/                    # Mock product catalog
├── types/
│   ├── checkout.ts
│   └── vwo.ts
├── utils/
│   ├── checkoutLayoutStyles.ts
│   └── checkoutSteps.ts
├── theme.ts
├── App.tsx
└── main.tsx
```

## Architecture

### VWO Integration Layer

- **`src/services/vwo.ts`** — SDK configuration, user context creation, `flag.getVariables()` parsing, fallback resolution, and logging. No SDK logic in UI components.
- **`src/hooks/useCheckoutConfig.tsx`** — Provider + hook exposing `isReady`, `isEnabled`, `variationName`, `variables`, `config`, `userId`, and `generateNewUser()`.

### State Management

- **CartContext** — cart items, quantities, subtotal
- **CheckoutContext** — multi-step checkout state; steps are dynamically built from VWO config
- **CheckoutConfigProvider** — bridges VWO SDK evaluation to the rest of the app

## Tech Stack

- React 19
- TypeScript
- Vite 8
- Material UI 6
- React Router 7
- [vwo-fme-react-sdk](https://github.com/wingify/vwo-fme-react-sdk)

## License

MIT
