"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex space-x-8">
            <Link
              href="/cosmo"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/cosmo")
                  ? "bg-purple-100 text-purple-700"
                  : "text-gray-600 hover:text-purple-600"
              }`}
            >
              Cosmo
            </Link>
            <Link
              href="/transfer"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive("/transfer")
                  ? "bg-purple-100 text-purple-700"
                  : "text-gray-600 hover:text-purple-600"
              }`}
            >
              Transfer
            </Link>
          </div>
          <WalletMultiButton />
        </div>
      </div>
    </nav>
  );
}
