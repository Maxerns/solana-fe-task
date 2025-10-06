"use client";

import { useState, useEffect } from "react";
import TokenCard from "../../components/TokenCard";

interface TokenData {
  mint: string;
  name: string;
  symbol: string;
  logo?: string;
  description?: string;
  timestamp?: number;
}

export default function Cosmo() {
  const [tokens, setTokens] = useState<TokenData[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [ws, setWs] = useState<WebSocket | null>(null);

  useEffect(() => {
    const connectWebSocket = () => {
      const websocket = new WebSocket("ws://127.0.0.1:8080/connect");

      websocket.onopen = () => {
        console.log("Connected to WebSocket");
        setIsConnected(true);
      };

      websocket.onmessage = (event) => {
        try {
          const tokenData = JSON.parse(event.data);
          setTokens((prev) => [
            {
              ...tokenData,
              timestamp: Date.now(),
            },
            ...prev.slice(0, 49),
          ]); // Keep only last 50 tokens
        } catch (error) {
          console.error("Error parsing token data:", error);
        }
      };

      websocket.onclose = () => {
        console.log("WebSocket connection closed");
        setIsConnected(false);
        // Attempt to reconnect after 3 seconds
        setTimeout(connectWebSocket, 3000);
      };

      websocket.onerror = (error) => {
        console.error("WebSocket error:", error);
        setIsConnected(false);
      };

      setWs(websocket);
    };

    connectWebSocket();

    return () => {
      if (ws) {
        ws.close();
      }
    };
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Cosmo - Live Token Feed
        </h1>
        <div className="flex items-center gap-2">
          <div
            className={`w-3 h-3 rounded-full ${
              isConnected ? "bg-green-500" : "bg-red-500"
            }`}
          ></div>
          <span className="text-sm text-gray-600">
            {isConnected
              ? "Connected to live feed"
              : "Disconnected - Attempting to reconnect..."}
          </span>
        </div>
      </div>

      {tokens.length === 0 ? (
        <div className="text-center py-12">
          <div className="animate-pulse">
            <div className="text-gray-500">Waiting for new tokens...</div>
            <div className="mt-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tokens.map((token, index) => (
            <TokenCard key={`${token.mint}-${index}`} token={token} />
          ))}
        </div>
      )}
    </div>
  );
}
