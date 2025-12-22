The Pulse page is a dark, dense, data‑table dashboard with compact typography, neon accents, and micro‑interactions (hover, tooltips, badges, row clicks) on almost every element.[1]

Below is a practical reconstruction guide so you can get very close to pixel‑perfect and behavior‑accurate.

***

## Layout and page structure

- **Global layout**  
  - Full‑width, single‑page app layout with a fixed top navigation bar, a sticky bottom status/footer bar, and a central scrollable content area containing the Pulse table.[1]
  - Content width is constrained (no edge‑to‑edge text), with comfortable side padding and rows in a card‑like central column.[1]

- **Top navigation bar**  
  - Left: logo (Axiom) as a clickable home link and main nav links: Discover, Pulse, Trackers, Perpetuals, Yield, Vision, Portfolio, Rewards.[1]
  - Right: chain selector (Solana / SOL), a “Deposit” button, user/wallet actions, and possibly quick‑access icons (notifications/help).[1]

- **Main Pulse content**  
  - A horizontal control strip above the table: display mode controls (icons), some filter/segment toggles (New Pairs, presets), and numeric inputs for SOL thresholds (e.g., “1 SOL 0”).[1]
  - Below: a data_table with many rows; each row is a token/pool with multiple metric columns.[1]

- **Bottom bar**  
  - Shows current chain, quick nav (Discover, Pulse, etc.), wallet summary (SOL balance and equivalent USD), connection status (“Connection is stable GLOBAL”), and external links (Discord, Twitter, Docs).[1]

***

## Color, typography, and spacing

- **Color theme**  
  - Background: near‑black or very dark gray for main canvas; slightly lighter dark for table rows and panels.[1]
  - Text: high‑contrast white or light gray for primary text; muted gray for secondary labels; status/metric highlights in brand colors (greens, yellows, oranges, reds) and per‑badge colors.[1]

- **Accent colors (approximate usage)**  
  - Green / teal for “good” (healthy metrics, stable status).[1]
  - Yellow / orange for warnings, “Final Stretch”, DS tags, and intermediate metrics.[1]
  - Red / magenta for stronger risk alerts or high‑attention data; neon‑like icons might use a saturated accent.[1]

- **Typography**  
  - Single modern sans‑serif family with good numeric rendering and tight tracking; you can approximate with **Inter**, **Satoshi**, or **SF Pro Text** for body and numbers.  
  - Font sizes are compact:  
    - Nav & headings: ~14–16px, semi‑bold.  
    - Table labels (SOLMC, V, FSOL, TX): ~11–12px uppercase, medium weight.  
    - Values (numbers like “$3.96K”, “FSOL0.024”): ~12–13px, regular or medium.[1]

- **Spacing**  
  - Table:  
    - Row height is tight; each metric “block” inside a row uses a 2‑line structure (label above, value below).[1]
    - Horizontal spacing between metric blocks (SOLMC / V / FSOL / TX) is small but consistent (e.g., 16–24px).[1]
  - Sections in each row (name, social icons, reactions, metrics) are visually grouped with small gaps and alignment to grid columns.[1]

***

## Icons, icon pack, and usage

You can’t see the actual SVG paths in the text, but all icons render as private‑use glyphs (, , , etc.), implying a custom icon font.[1]

- **Icon strategy to replicate**  
  - Use a dedicated icon pack like **Heroicons**, **Tabler Icons**, or **Lucide** and build a custom icon font or SVG sprite.  
  - Map each textual icon in the markup to a semantic UI icon:  
    - Chain / network: chain logo icon.[1]
    - Deposit: plus/arrow‑down‑into‑wallet icon.[1]
    - Display/filter: eye, sliders, or layout icons.[1]
    - Social: X/Twitter logo, globe for website, Telegram logo, search icon for “View on X”.[1]
    - Reactions: thumbs‑up (), thumbs‑down (), mute/report ().[1]
    - Metrics: each , , , ,  icon as small outline glyphs with tooltips.[1]

- **Icon style**  
  - Monoline outline icons with ~1.5px stroke, consistent corner radius, and squared caps; colored by semantic meaning (green/amber/red) or stay light gray with colored numeric text.  
  - Hover state: slight brightness increase or accent color; clickable icons show pointer cursor and maybe a small scale‑up (e.g., 1.03 transform).  

***

## Table, interactions, hovers, and popups

- **Row structure**  
  Each row roughly includes:  
  - Left: source/protocol badge (Pump V1, Meteora AMM V2, LaunchLab, etc.) and token name.[1]
  - Next: chain/contract symbol string (e.g., “7Swk...pump”) and ticker (e.g., BRUNO).[1]
  - Social block: X profile, website, Telegram, “view on pump.fun”, search on X icons.[1]
  - Reactions:  (engagement count), plus , ,  counters, and “/ total” interactions.[1]
  - Metrics: SOLMC, V, FSOL, TX blocks; then the icon metrics with percentages (, , , , ).[1]
  - Right side badges: CEX tags (Binance, Bybit, Kucoin, Coinex, etc.), DS tag, Paid, Final Stretch, Migrated, and time since (e.g., “20h”, “1m”, “2d”).[1]

- **Hover behaviors (you should implement)**  
  - Row hover:  
    - Background darkens or lightens slightly; maybe a thin left border in accent color.  
    - Entire row clickable (navigates to token detail or opens a side panel).  
  - Icon hover:  
    - Tooltip with description; e.g., hover on  shows “Health score X%”; on  “Risk score Y%”; on social icons, show tooltip like “Twitter”, “Website”, “Telegram”.[1]
  - Badge hover:  
    - Tooltips for DS, Paid, Final Stretch, Migrated, and CEX names (“Listed on Binance”, etc.).[1]

- **Click interactions**  
  - Social icons open new tabs to X / website / Telegram / pump.fun; search icon opens X search query with contract address.[1]
  - Reactions (, , ) toggle state and increment/decrement counts; state should persist client‑side and ideally via API.[1]
  - Row click: open token detail in a drawer or new route; keep scroll position in list.

- **Popups / modals**  
  - Wallet connect / Deposit: clicking Deposit or Wallet opens a modal with wallet options and input for SOL/USDC deposit.[1]
  - Presets (PRESET 1): clicking opens a dropdown or small overlay listing saved filter configurations.[1]

- **Animations**  
  - Use subtle, 150–200ms transitions for:  
    - hover background changes (row, buttons).  
    - icon color/scale changes.  
  - For dynamic metrics (new pairs streaming in), use:  
    - slight fade‑in + slide from top for new rows.  
    - optional highlight (glow) on updated values, fading over ~1s.  
  - Avoid heavy easing; use ease‑in‑out or standard “ease” for micro‑interactions.

***

## Filters, controls, and state

- **Top control strip**  
  - “Display” label with a small group of icon toggles () that likely represent: view modes, column sets, aggregation choices.[1]
  - A chat or notifications icon () close to “1 SOL 0” numeric input, probably for alerts or messages.[1]
  - “New Pairs” selector with a SOL filter and P1/P2/P3 toggles, indicating phases of tokens/pools; these are clickable tags with active/inactive styles.[1]

- **Presets and filters**  
  - “PRESET 1” label with an edit icon; treat this as a saved query/filter preset.[1]
  - The bottom bar also shows whether connection is “GLOBAL”; you can map this to a settings dropdown to change region/cluster.[1]

- **Sorting & pagination**  
  - Tokens appear ordered by time or attention; implement sortable columns for SOLMC, V, FSOL, TX, and possibly score icons.[1]
  - Use infinite scroll or paginated pages with a “load more” control, preserving state for current filters.  

***

## Fonts, spacing, and CSS implementation tips

- **Suggested stack**  
  - `font-family: system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", sans-serif;`  
  - Keep `line-height` around 1.2–1.3 for table text to match tight vertical packing.  

- **CSS tokens**  
  - Colors (example variables):  
    - `--bg-body: #050609;`  
    - `--bg-surface: #0a0d13;`  
    - `--border-subtle: #1a1f2b;`  
    - `--text-primary: #f9fafb;`  
    - `--text-secondary: #9ca3af;`  
    - `--accent-positive: #22c55e;`  
    - `--accent-warning: #facc15;`  
    - `--accent-danger: #f97373;`  
  - Use 8px multiples for vertical rhythm (row paddings 8–12px, column gap 16px).  

- **States**  
  - Default: neutral background, low elevation.  
  - Hover: `background-color: var(--bg-surface-hover)`; `transform: translateY(-1px)` for rows; `box-shadow` very subtle.  
  - Active/focused: thin outline in accent color; maintain accessible focus ring.

---

## Data model and functionality to mirror

To reproduce functionality you will need to model and update at least:

- **Token/pool info**  
  - Source (Pump V1, Virtual Curve, Meteora AMM V2, LaunchLab, Sugar, etc.).[1]
  - Token symbol, name, icon (optional), and short contract address with ellipsis (e.g., `3wZD...TbUr`).[1]
  - Phase tags like “Final Stretch”, “Migrated”, “Paid”.[1]

- **Metrics per row**  
  - SOLMC (market cap), V (volume), FSOL, TX (trade count).[1]
  - Engagement ( count), reactions (, , , `/ total`).[1]
  - Risk/health metrics (, , , ,  with percentages).[1]
  - Time badges (e.g., `20h`, `1m`, `2d`, `11mo`).[1]
  - CEX tags (Binance, Bybit, Kucoin, Coinex) and DS tags.[1]

- **Links / actions**  
  - X profile links (`https://x.com/...`), website links, Telegram links, trade links (pump.fun, bonk.fun), X search links using token address.[1]
  - Wallet connect, network selector, Deposit, and portfolio/rewards navigation.[1]

***

If you want, the next step can be a Figma‑level breakdown: exact column widths, suggested Tailwind/vanilla CSS class recipes, and React component structure (Row, MetricBlock, IconMetric, Badge, Filters) so you can build this quickly with your current stack.

[1](https://axiom.trade/pulse?chain=sol)