"use client";

import { useState } from "react";
import { WalletCard } from "./wallet-card";
import { LucideIcon } from "lucide-react";
import { WalletMetamask, WalletPhantom } from "@web3icons/react";
import { NetworkIcon, WalletIcon } from "@web3icons/react/dynamic";
import { useWallet } from "@/context/walletcontext";
import { Button } from "../ui/button";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addWallet } from "@/lib/api/wallet";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

type Wallet = {
  name: string;
  icon: string;
  category: "ethereum" | "solana" | "bitcoin";
  popular?: boolean;
};

const wallets: Wallet[] = [
  // Ethereum wallets
  { name: "MetaMask", icon: "metamask", category: "ethereum", popular: true },

  // Solana wallets
  { name: "Phantom", icon: "phantom", category: "solana", popular: true },
];

export function WalletGrid() {
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);

  const ethereumWallets = wallets.filter((w) => w.category === "ethereum");
  const solanaWallets = wallets.filter((w) => w.category === "solana");
  const bitcoinWallets = wallets.filter((w) => w.category === "bitcoin");
  const { walletAddress, connectWallet, disconnectWallet, isConnecting } =
    useWallet();
  const [errors, setError] = useState<string | null>(null);

  const handleDisconnect = async () => {
    try {
      setError(null);
      await disconnectWallet();
    } catch (err: any) {
      setError(err.message || "Failed to disconnect wallet");
    }
  };

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: addWallet,

    onSuccess: (data, variables) => {
      toast.success("Wallet connected successfully", {
        description: `${variables.provider.toUpperCase()} wallet added to your account`,
      });

      queryClient.invalidateQueries({ queryKey: ["wallets"] });
    },

    onError: (error: any, variables) => {
      toast.error("Failed to add wallet", {
        description:
          error?.message ||
          `Could not save ${variables.provider} wallet. Please try again.`,
      });
    },
  });

  const handleConnect = async () => {
    try {
      setError(null);

      toast.loading("Connecting wallet...", {
        id: "wallet-connect",
      });

      const address = await connectWallet();

      toast.success("Wallet connected", {
        id: "wallet-connect",
        description: `Address: ${address.slice(0, 6)}...${address.slice(-4)}`,
      });

      mutation.mutate({
        walletaddres: address,
        blockchain: selectedWallet === "Phantom" ? "solana" : "ethereum",
        provider: selectedWallet === "Phantom" ? "phantom" : "metamask",
      });
    } catch (err: any) {
      toast.error("Wallet connection failed", {
        id: "wallet-connect",
        description: err.message || "User rejected the connection request",
      });
    }
  };

  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        Checking authentication…
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-background p-6 text-center">
        <p className="text-lg font-semibold text-foreground">
          Not authenticated
        </p>
        <p className="text-sm text-muted-foreground">
          Please sign in to connect and store wallets.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Ethereum Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-chart-2/20 text-xl">
            <NetworkIcon id="ethereum" variant="branded" size={64} />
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
              onSelect={handleConnect}
            />
          ))}
        </div>
      </section>

      {/* Solana Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-chart-5/20 text-xl">
            <NetworkIcon id="solana" variant="branded" size={64} />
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
              onSelect={handleConnect}
            />
          ))}
        </div>
      </section>
      <div className="phantom">
        <WalletIcon variant="branded" id="phantom" size={64} />
        {walletAddress ? (
          <div>
            {walletAddress}{" "}
            <Button onClick={handleDisconnect}>Disconnect</Button>{" "}
          </div>
        ) : (
          <Button onClick={handleConnect}>Connect</Button>
        )}
      </div>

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
