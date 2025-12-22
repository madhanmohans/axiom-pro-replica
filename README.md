# Axiom Pro Replica

A pixel-perfect replica of Axiom Trade's token discovery table (https://axiom.trade/pulse) built with Next.js 14, TypeScript, and Tailwind CSS.

![Axiom Pro Replica](./screenshots/pulse-page.png)

## 🚀 Features

### Core Features
- **Three-column token table**: New Pairs, Final Stretch, Migrated
- **Real-time price updates**: WebSocket mock with smooth color transitions
- **Interactive components**: Tooltips, popovers, modals, sorting
- **Loading states**: Skeleton loaders, shimmer effects, progressive loading
- **Error boundaries**: Graceful error handling with retry functionality

### Technical Implementation
- **Next.js 14 App Router** with TypeScript (strict mode)
- **Tailwind CSS** with custom design tokens
- **Redux Toolkit** for complex state management
- **Radix UI** for accessible components
- **Atomic architecture**: Reusable components, custom hooks, shared utilities

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Redirect to /pulse
│   └── pulse/
│       └── page.tsx       # Main Pulse page
├── components/
│   ├── ui/                # Base UI components
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── Tooltip.tsx
│   │   ├── Popover.tsx
│   │   ├── Modal.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   └── Skeleton.tsx
│   ├── shared/            # Shared components
│   │   ├── ProtocolBadge.tsx
│   │   ├── TokenImage.tsx
│   │   ├── MetricBlock.tsx
│   │   ├── IconMetric.tsx
│   │   ├── SocialLinks.tsx
│   │   ├── EngagementStats.tsx
│   │   ├── ErrorBoundary.tsx
│   │   └── SearchModal.tsx
│   ├── token/             # Token-specific components
│   │   ├── TokenCard.tsx
│   │   └── TokenColumn.tsx
│   ├── layout/            # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── providers/         # Context providers
│       └── StoreProvider.tsx
├── hooks/                 # Custom hooks
│   └── useWebSocket.ts
├── store/                 # Redux store
│   ├── index.ts
│   ├── hooks.ts
│   ├── tokensSlice.ts
│   └── uiSlice.ts
├── types/                 # TypeScript types
│   └── token.ts
├── lib/                   # Utility functions
│   └── utils.ts
└── data/                  # Mock data
    └── mockTokens.ts
```

## 🎨 Design System

### Colors
- **Background**: `#050609` (body), `#0a0d13` (surface), `#0d1117` (card)
- **Text**: `#f9fafb` (primary), `#9ca3af` (secondary), `#6b7280` (muted)
- **Accents**: 
  - Positive: `#22c55e`
  - Warning: `#facc15`
  - Danger: `#ef4444`
  - Blue: `#3b82f6`
  - Purple: `#a855f7`
  - Cyan: `#06b6d4`

### Typography
- Font: Inter, system-ui
- Sizes: 10px - 18px (compact for data-dense UI)
- Line height: 1.2 - 1.3

### Spacing
- Based on 4px/8px grid
- Row padding: 8-12px
- Column gap: 16px

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd axiom-pro-replica

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production

```bash
npm run build
npm start
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

The layout automatically adjusts:
- Mobile: Single column with horizontal scroll
- Tablet: Two columns
- Desktop: Three columns

## ⚡ Performance Optimizations

1. **Component memoization**: All list items and heavy components are memoized
2. **Virtual scrolling ready**: Token columns can be upgraded to virtual lists
3. **Debounced inputs**: Filter inputs are debounced to prevent excessive re-renders
4. **Lazy loading**: Components can be lazy-loaded with React.lazy()
5. **Error boundaries**: Isolated error handling prevents cascading failures

## 🧪 Testing

```bash
# Run linter
npm run lint

# Type check
npx tsc --noEmit
```

## 📊 Lighthouse Scores

Target: ≥ 90 on mobile & desktop

Optimizations implemented:
- Minimal JavaScript bundle
- CSS-in-JS avoided (using Tailwind)
- Preconnect to external origins
- Image optimization (SVG icons)

## 🔧 Configuration

### Environment Variables

No environment variables required for the demo. For production:

```env
NEXT_PUBLIC_API_URL=<api-url>
NEXT_PUBLIC_WS_URL=<websocket-url>
```

### Tailwind Configuration

Custom design tokens are defined in `tailwind.config.ts`:
- Extended colors matching Axiom's design
- Custom font sizes for compact UI
- Animation keyframes for price changes

## 📝 License

MIT

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
