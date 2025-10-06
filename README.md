# Solana Frontend Task

A Next.js application that demonstrates Solana blockchain integration with real-time token feeds and wallet functionality.

## Features

### 🚀 Cosmo - Live Token Feed

- Real-time WebSocket connection to Go backend
- Live stream of new Solana token creations
- Token metadata display (name, symbol, mint address, logo)
- Automatic reconnection on connection loss

### 💸 Transfer - SOL Transfers

- Send SOL using Phantom wallet
- Real-time USD value conversion using CoinGecko API
- Solana address validation
- Transaction signing and broadcasting
- Balance checking and validation

### 🔗 Wallet Integration

- Phantom wallet connection
- Devnet support for testing
- Transaction signing
- Balance monitoring

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: Solana Web3.js, Wallet Adapter
- **Backend**: Go WebSocket server (submodule)
- **APIs**: CoinGecko for SOL pricing

## Quick Start

See [setup.md](./setup.md) for detailed setup instructions.

```bash
# Install dependencies
npm install

# Clone backend
npm run setup:backend

# Run both frontend and backend
npm run dev:full
```

## Usage

1. **Connect Wallet**: Use the wallet button to connect your Phantom wallet (set to Devnet)
2. **View Live Feed**: Navigate to `/cosmo` to see real-time token creations
3. **Transfer SOL**: Go to `/transfer` to send SOL to other addresses

## Development

- `npm run dev` - Start frontend only
- `npm run dev:backend` - Start backend only
- `npm run dev:full` - Start both frontend and backend
- `npm run build` - Build for production

## Environment

- Uses Solana Devnet for testing
- Backend runs on `127.0.0.1:8080`
- Frontend runs on `localhost:3000`
