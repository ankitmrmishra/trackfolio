"use client";

import { useState } from "react";
import { WalletCard } from "./wallet-card";

type Wallet = {
  name: string;
  icon: string;
  category: "ethereum" | "solana" | "bitcoin";
  popular?: boolean;
};

const wallets: Wallet[] = [
  // Ethereum wallets
  { name: "MetaMask", icon: "🦊", category: "ethereum", popular: true },
  { name: "WalletConnect", icon: "🔗", category: "ethereum", popular: true },

  // Solana wallets
  { name: "Phantom", icon: "👻", category: "solana", popular: true },
  { name: "Solflare", icon: "☀️", category: "solana", popular: true },
  { name: "Backpack", icon: "🎒", category: "solana" },

  //   // Bitcoin wallets
  //   { name: "Xverse", icon: "₿", category: "bitcoin", popular: true },
  //   { name: "Leather", icon: "🔶", category: "bitcoin" },
  //   { name: "UniSat", icon: "🟠", category: "bitcoin" },
  //   { name: "OKX Wallet", icon: "⭕", category: "bitcoin" },
];

export function WalletGrid() {
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);

  const ethereumWallets = wallets.filter((w) => w.category === "ethereum");
  const solanaWallets = wallets.filter((w) => w.category === "solana");
  const bitcoinWallets = wallets.filter((w) => w.category === "bitcoin");

  return (
    <div className="space-y-12">
      {/* Ethereum Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-chart-2/20 text-xl">
            ⟠
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Ethereum
          </h2>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            {ethereumWallets.length} wallets
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {ethereumWallets.map((wallet) => (
            <WalletCard
              key={wallet.name}
              wallet={wallet}
              isSelected={selectedWallet === wallet.name}
              onSelect={() => setSelectedWallet(wallet.name)}
            />
          ))}
        </div>
      </section>

      {/* Solana Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-chart-5/20 text-xl">
            ◎
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Solana
          </h2>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            {solanaWallets.length} wallets
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {solanaWallets.map((wallet) => (
            <WalletCard
              key={wallet.name}
              wallet={wallet}
              isSelected={selectedWallet === wallet.name}
              onSelect={() => setSelectedWallet(wallet.name)}
            />
          ))}
        </div>
      </section>

      {/* Bitcoin Section */}
      {/* <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-chart-4/20 text-xl">
            ₿
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Bitcoin
          </h2>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            {bitcoinWallets.length} wallets
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {bitcoinWallets.map((wallet) => (
            <WalletCard
              key={wallet.name}
              wallet={wallet}
              isSelected={selectedWallet === wallet.name}
              onSelect={() => setSelectedWallet(wallet.name)}
            />
          ))}
        </div>
      </section> */}

      {/* Trust Indicators */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-8 border-t border-border pt-8 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-chart-2" />
          <span>256-bit Encryption</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-chart-2" />
          <span>Non-Custodial</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-chart-2" />
          <span>Multi-Chain Support</span>
        </div>
      </div>
    </div>
  );
}
