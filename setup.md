# Solana Frontend Task Setup

## Prerequisites

- Node.js (v18 or higher)
- Go (v1.19 or higher)
- Git

## Setup Instructions

### 1. Clone the repository and install dependencies

```bash
npm install
```

### 2. Clone the backend repository

```bash
# Option 1: Using the npm script (recommended)
npm run setup:backend

# Option 2: Manual clone
git submodule add https://github.com/u289-bit/trialtask.git backend
git submodule update --init --recursive
```

### 3. Setup the Go backend

```bash
cd backend
go mod download
cd ..
```

### 4. Run both frontend and backend

```bash
# Run both simultaneously (recommended)
npm run dev:full

# Or run separately in different terminals:
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend
npm run dev
```

### 5. Access the application

- Frontend: http://localhost:3000
- Backend WebSocket: ws://127.0.0.1:8080/connect

## Project Structure

```
solana-fe-task/
├── app/                 # Next.js app directory
├── components/          # React components
├── backend/            # Go backend (submodule)
├── package.json
└── README.md
```

## Features

- **Cosmo Page**: Live feed of new Solana tokens via WebSocket
- **Transfer Page**: Send SOL using Phantom wallet
- **Wallet Integration**: Connect and sign transactions with Phantom
- **Real-time Updates**: Live token data from the Go backend
