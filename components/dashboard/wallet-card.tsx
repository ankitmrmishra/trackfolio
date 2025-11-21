"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type Wallet = {
  name: string;
  icon: string;
  category: "ethereum" | "solana" | "bitcoin";
  popular?: boolean;
};

interface WalletCardProps {
  wallet: Wallet;
  isSelected: boolean;
  onSelect: () => void;
}

export function WalletCard({ wallet, isSelected, onSelect }: WalletCardProps) {
  return (
    <Button
      variant="outline"
      onClick={onSelect}
      className={cn("group relative h-auto flex-col ")}
    >
      {/* Icon */}
      <div
        className={cn(
          "flex  items-center justify-center rounded-2xl text-4xl transition-all",
          " from-accent to-muted",
          isSelected && "scale-110"
        )}
      >
        {wallet.icon}
      </div>

      {/* Wallet Name */}
      <span className="text-sm font-medium text-foreground">{wallet.name}</span>

      {/* Hover Effect */}
    </Button>
  );
}
