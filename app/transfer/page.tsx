"use client";

import { useState, useEffect } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import {
  Connection,
  PublicKey,
  SystemProgram,
  Transaction,
  LAMPORTS_PER_SOL,
} from "@solana/web3.js";
import toast from "react-hot-toast";

const connection = new Connection(
  "https://devnet.helius-rpc.com/?api-key=0f803376-0189-4d72-95f6-a5f41cef157d"
);

export default function Transfer() {
  const { publicKey, signTransaction } = useWallet();
  const [amount, setAmount] = useState("");
  const [toAddress, setToAddress] = useState("");
  const [solPrice, setSolPrice] = useState<number | null>(null);
  const [showUsdValue, setShowUsdValue] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [balance, setBalance] = useState<number | null>(null);

  useEffect(() => {
    // Fetch SOL price from CoinGecko
    const fetchSolPrice = async () => {
      try {
        const response = await fetch(
          "https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd"
        );
        const data = await response.json();
        setSolPrice(data.solana.usd);
      } catch (error) {
        console.error("Error fetching SOL price:", error);
      }
    };

    fetchSolPrice();
  }, []);

  useEffect(() => {
    // Fetch wallet balance
    const fetchBalance = async () => {
      if (publicKey) {
        try {
          const balanceInLamports = await connection.getBalance(publicKey);
          setBalance(balanceInLamports / LAMPORTS_PER_SOL);
        } catch (error) {
          console.error("Error fetching balance:", error);
        }
      }
    };

    fetchBalance();
  }, [publicKey]);

  const validateSolanaAddress = (address: string): boolean => {
    try {
      new PublicKey(address);
      return true;
    } catch {
      return false;
    }
  };

  const handleTransfer = async () => {
    if (!publicKey || !signTransaction) {
      toast.error("Please connect your wallet first");
      return;
    }

    if (!amount || !toAddress) {
      toast.error("Please fill in all fields");
      return;
    }

    if (!validateSolanaAddress(toAddress)) {
      toast.error("Please enter a valid Solana address");
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    if (balance !== null && amountNum > balance) {
      toast.error("Insufficient balance");
      return;
    }

    setIsLoading(true);

    try {
      const toPublicKey = new PublicKey(toAddress);
      const lamports = amountNum * LAMPORTS_PER_SOL;

      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: publicKey,
          toPubkey: toPublicKey,
          lamports,
        })
      );

      const { blockhash } = await connection.getLatestBlockhash();
      transaction.recentBlockhash = blockhash;
      transaction.feePayer = publicKey;

      const signed = await signTransaction(transaction);
      const signature = await connection.sendRawTransaction(signed.serialize());

      await connection.confirmTransaction(signature);

      toast.success(`Transaction sent successfully! Signature: ${signature}`);

      // Reset form
      setAmount("");
      setToAddress("");

      // Refresh balance
      const newBalance = await connection.getBalance(publicKey);
      setBalance(newBalance / LAMPORTS_PER_SOL);
    } catch (error) {
      console.error("Transfer error:", error);
      toast.error("Transfer failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const usdValue =
    amount && solPrice ? (parseFloat(amount) * solPrice).toFixed(2) : "0.00";

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Transfer SOL</h1>

        {!publicKey ? (
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Connect your wallet to start transferring SOL
            </p>
            <WalletMultiButton />
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-2">Connected Wallet:</p>
              <p className="text-xs font-mono bg-gray-100 p-2 rounded break-all">
                {publicKey.toString()}
              </p>
              {balance !== null && (
                <p className="text-sm text-gray-600 mt-1">
                  Balance: {balance.toFixed(4)} SOL
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount (in SOL)
              </label>
              <input
                type="number"
                step="0.0001"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="0.0"
              />
              {showUsdValue && solPrice && (
                <p className="text-sm text-gray-600 mt-1">≈ ${usdValue} USD</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                To Wallet Address
              </label>
              <input
                type="text"
                value={toAddress}
                onChange={(e) => setToAddress(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Enter Solana address"
              />
              {toAddress && !validateSolanaAddress(toAddress) && (
                <p className="text-red-500 text-xs mt-1">
                  Invalid Solana address
                </p>
              )}
            </div>

            {solPrice && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Show USD value</span>
                <button
                  onClick={() => setShowUsdValue(!showUsdValue)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    showUsdValue ? "bg-purple-600" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      showUsdValue ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            )}

            <button
              onClick={handleTransfer}
              disabled={
                isLoading ||
                !amount ||
                !toAddress ||
                !validateSolanaAddress(toAddress)
              }
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              {isLoading ? "Sending..." : "Send SOL"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
