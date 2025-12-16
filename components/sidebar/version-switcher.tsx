"use client";

import { useEffect, useState } from "react";
import { Check, ChevronsUpDown, Wallet, Plus } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Button } from "../ui/button";
import { getWallets } from "@/lib/api/wallet";
import { useQuery } from "@tanstack/react-query";

type WalletUI = {
  address: string;
  provider: string;
  blockchain: string;
};

export function WalletSwitcher({
  onConnectWallet,
}: {
  onConnectWallet?: () => void;
}) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["wallets"],
    queryFn: getWallets,
  });

  const wallets: WalletUI[] = data?.wallets ?? [];

  const [selectedWallet, setSelectedWallet] = useState<WalletUI | null>(null);

  // ✅ set default wallet after data loads
  useEffect(() => {
    if (!selectedWallet && wallets.length > 0) {
      setSelectedWallet(wallets[0]);
    }
  }, [wallets, selectedWallet]);

  if (isLoading) {
    return (
      <div className="px-4 py-2 text-sm text-muted-foreground">
        Loading wallets…
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-4 py-2 text-sm text-destructive">
        Failed to load wallets
      </div>
    );
  }

  // ✅ No wallets case
  if (wallets.length === 0) {
    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarContent className="flex flex-col gap-3 p-4">
            <div className="text-sm font-medium">No wallet connected</div>
            <Button onClick={onConnectWallet} className="w-full">
              Connect Wallet
            </Button>
          </SidebarContent>
        </SidebarMenuItem>
      </SidebarMenu>
    );
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg">
              <div className="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <Wallet className="size-4" />
              </div>

              <div className="flex flex-col gap-0.5 leading-none">
                <span className="font-semibold capitalize">
                  {selectedWallet?.address.slice(0, 6)}…
                  {selectedWallet?.address.slice(-4)}
                </span>
                <span className="text-xs text-muted-foreground">
                  {selectedWallet?.provider}
                </span>
              </div>

              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="start" className="min-w-56">
            {wallets.map((wallet) => (
              <DropdownMenuItem
                key={wallet.address}
                onSelect={() => setSelectedWallet(wallet)}
                className="gap-2"
              >
                <Wallet className="size-4" />
                <div className="flex flex-col flex-1">
                  <span className="text-sm font-medium capitalize">
                    {wallet.provider}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {wallet.address.slice(0, 6)}…{wallet.address.slice(-4)}
                  </span>
                </div>

                {wallet.address === selectedWallet?.address && (
                  <Check className="size-4" />
                )}
              </DropdownMenuItem>
            ))}

            <DropdownMenuSeparator />

            <DropdownMenuItem onSelect={onConnectWallet} className="gap-2">
              <Plus className="size-4" />
              Add Wallet
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
