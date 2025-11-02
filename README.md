# CryptoHub - Cryptocurrency Trading Platform

A modern, responsive cryptocurrency website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🚀 **Modern Design**: Clean, professional UI with gradient accents and smooth animations
- 📱 **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- 💰 **Crypto Price Cards**: Display top cryptocurrencies with real-time pricing (mock data)
- 📊 **Market Statistics**: Show market cap, 24h volume, and price changes
- ⚡ **Fast Performance**: Built with Next.js 14+ and optimized for speed
- 🎨 **Tailwind CSS**: Modern utility-first CSS framework for beautiful styling
- 📝 **TypeScript**: Type-safe code for better development experience

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Geist Sans & Geist Mono

## Getting Started

### Development

To run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

### Build

To create a production build:

```bash
npm run build
```

### Start Production Server

To start the production server:

```bash
npm start
```

## Project Structure

```
/vercel/sandbox/
├── app/
│   ├── components/
│   │   ├── Header.tsx          # Navigation header
│   │   ├── Hero.tsx            # Hero section with CTA
│   │   ├── CryptoCard.tsx      # Individual crypto card component
│   │   ├── MarketSection.tsx   # Market overview with crypto cards
│   │   ├── Features.tsx        # Features section
│   │   └── Footer.tsx          # Footer with links
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Homepage
│   └── globals.css             # Global styles
├── public/                     # Static assets
└── package.json                # Dependencies
```

## Components

### Header
Fixed navigation bar with logo and menu items.

### Hero
Eye-catching hero section with call-to-action buttons and market statistics.

### CryptoCard
Reusable card component displaying:
- Cryptocurrency name and symbol
- Current price
- 24h price change (with color coding)
- Market cap
- 24h trading volume
- Trade button

### MarketSection
Grid layout showcasing top 6 cryptocurrencies:
- Bitcoin (BTC)
- Ethereum (ETH)
- Binance Coin (BNB)
- Solana (SOL)
- Cardano (ADA)
- Ripple (XRP)

### Features
Highlights key platform features:
- Real-Time Data
- Secure Trading
- Low Fees
- Advanced Charts
- Mobile App
- 24/7 Support

### Footer
Comprehensive footer with links and company information.

## Customization

### Adding More Cryptocurrencies

Edit `app/components/MarketSection.tsx` and add more items to the `cryptoData` array:

```typescript
{
  name: 'Your Coin',
  symbol: 'YRC',
  price: '$123.45',
  change24h: 2.5,
  marketCap: '$10B',
  volume24h: '$500M'
}
```

### Connecting to Real API

To connect to a real cryptocurrency API (like CoinGecko or CoinMarketCap):

1. Install axios or use fetch API
2. Create an API service in `app/services/`
3. Update `MarketSection.tsx` to fetch data
4. Add "use client" directive and useState/useEffect hooks

### Styling

All styling is done with Tailwind CSS. Modify classes in component files to customize the design.

## Deployment

This project is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Deploy with one click

## License

MIT License - feel free to use this project for your own purposes.

## Support

For questions or issues, please open an issue on GitHub.
