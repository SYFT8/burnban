# Burnban interactive demo — Product Hunt provider storyboard

Import the six PNGs in this folder into Arcade, Storylane, Hexus, Supademo,
Layerpath, ScreenSpace, or Guideflow in filename order. Use a 16:9 canvas and
disable automatic zoom. Keep the tour to six clicks.

## 1. What did your agents really use?

- Image: `01-hook.png`
- Hotspot: orange **Run the check** button (about 53% from the left, 73% from the top)
- Tooltip title: **Price the usage already on your machine**
- Tooltip body: `burnban subsidy` reads supported local agent logs in place, read-only. No proxy or account required.
- Advance: next step

## 2. Switch to the 30-day view

- Image: `02-local-usage.png`
- Hotspot: **30 DAYS** window (about 77% from the left, 17% from the top)
- Tooltip title: **Today, 7 days, or 30 days**
- Tooltip body: The launch fixture is explicitly marked **DEMO DATA**. Real scans stay on the user's machine.
- Advance: next step

## 3. Understand every token type

- Image: `03-token-breakdown.png`
- Hotspot: the `$48.48` API-equivalent total (about 25% from the left, 36% from the top)
- Tooltip title: **API-equivalent, not an invoice**
- Tooltip body: Source, model, input, output, cache reads, and cache writes stay separate; dollar values show what the same tokens would cost at API rates.
- Advance: next step

## 4. Make the budget act

- Image: `04-budget-fuse.png`
- Hotspot: the green weekly budget fuse (about 37% from the left, 40% from the top)
- Tooltip title: **Burnban can refuse the next dollar**
- Tooltip body: Daily, weekly, monthly, and per-agent caps are checked at admission. Bounded requests known not to fit are denied locally with a clear 402.
- Advance: next step

## 5. Pull the kill switch

- Image: `05-burn-ban.png`
- Hotspot: the red **BURN BAN IN EFFECT** banner (about 55% from the left, 15% from the top)
- Tooltip title: **New proxied requests paused**
- Tooltip body: `burnban ban` blocks new provider-bound requests routed through that Burnban instance. It does not stop subscription-plan agents or traffic that bypasses the proxy. `burnban lift` resumes forwarding.
- Advance: next step

## 6. Find the cheaper path

- Image: `06-whatif-cta.png`
- Hotspot: `claude-haiku-4-5  $9.22  −82%` (about 66% from the left, 54% from the top)
- Tooltip title: **Reprice the recorded token mix**
- Tooltip body: `burnban whatif` reprices recorded, priced request usage across the model table, including cache economics. It is an estimate, not a quote.
- CTA label: **Install Burnban**
- CTA URL: `https://burnban.sh`

## Provider settings

- Tour title: **See and cap what your AI agents spend**
- Description: **Burnban prices local-plan usage, meters API-key spend, and enforces budgets on your machine.**
- Autoplay: off
- Show controls: on
- Open links: new tab
- Completion CTA: **Install Burnban** → `https://burnban.sh`
- Keep the words **API-equivalent, not a provider bill** anywhere the `$4,173.49` figure appears.
