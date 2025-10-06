import { useState } from "react";

interface TokenData {
  mint: string;
  name: string;
  symbol: string;
  logo?: string;
  description?: string;
  timestamp?: number;
}

interface Props {
  token: TokenData;
}

export default function TokenCard({ token }: Props) {
  const [imageError, setImageError] = useState(false);

  const formatTime = (timestamp?: number) => {
    if (!timestamp) return "";
    return new Date(timestamp).toLocaleTimeString();
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          {token.logo && !imageError ? (
            <img
              src={token.logo}
              alt={token.name}
              className="w-12 h-12 rounded-full"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">
                {token.symbol?.charAt(0) || "?"}
              </span>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-900 truncate">
              {token.name || "Unknown Token"}
            </h3>
            {token.timestamp && (
              <span className="text-xs text-gray-500">
                {formatTime(token.timestamp)}
              </span>
            )}
          </div>

          <p className="text-sm text-purple-600 font-medium mb-2">
            ${token.symbol || "UNKNOWN"}
          </p>

          {token.description && (
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {token.description}
            </p>
          )}

          <div className="bg-gray-50 rounded-md p-2">
            <p className="text-xs text-gray-500 mb-1">Mint Address:</p>
            <div className="flex items-center justify-between">
              <code className="text-xs font-mono text-gray-700 truncate">
                {token.mint}
              </code>
              <button
                onClick={() => copyToClipboard(token.mint)}
                className="ml-2 text-purple-600 hover:text-purple-700 text-xs"
                title="Copy address"
              >
                Copy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
