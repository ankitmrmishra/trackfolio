"use client";

import * as React from "react";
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

type Wallet = {
  address: string;
  name: string;
  balance: string;
  isActive: boolean;
};

type Profile = {
  address: string;
  ens: string | null;
  avatar: string | null;
  totalBalance: string;
};

export function WalletSwitcher({
  wallets,
  profile,
  onConnectWallet,
}: {
  wallets: Wallet[] | undefined;
  profile: Profile;
  onConnectWallet?: () => void;
}) {
  const [selectedWallet, setSelectedWallet] = React.useState(
    wallets?.find((w) => w.isActive) || wallets?.[0]
  );

  // If no wallets, show connect wallet button
  if (!wallets || wallets.length === 0) {
    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarContent
            onClick={onConnectWallet}
            className="hover:bg-sidebar-accent hover:text-sidebar-accent-foreground flex flex-col justify-center items-center w-full p-4"
          >
            <div className="flex flex-col gap-0.5 leading-none">
              <span className="font-semibold">No Wallet Found</span>
              <span className="text-xs text-muted-foreground">
                Get started by connecting
              </span>
            </div>
            <Button className="w-full">Connect Wallet</Button>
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
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                <Wallet className="size-4" />
              </div>
              <div className="flex flex-col gap-0.5 leading-none">
                <span className="font-semibold">{selectedWallet?.name}</span>
                <span className="text-xs text-muted-foreground">
                  {selectedWallet?.address}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-56"
            align="start"
          >
            {/* Wallet List */}
            {wallets.map((wallet) => (
              <DropdownMenuItem
                key={wallet.address}
                onSelect={() => setSelectedWallet(wallet)}
                className="gap-2 p-2"
              >
                <div className="flex size-6 items-center justify-center rounded-sm border">
                  <Wallet className="size-4 shrink-0" />
                </div>
                <div className="flex flex-col gap-0.5 flex-1">
                  <span className="font-medium text-sm">{wallet.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {wallet.address}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium">{wallet.balance}</span>
                  {wallet.address === selectedWallet?.address && (
                    <Check className="size-4" />
                  )}
                </div>
              </DropdownMenuItem>
            ))}

            {/* Add Wallet Button */}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2 p-2" onSelect={onConnectWallet}>
              <div className="flex size-6 items-center justify-center rounded-sm border border-dashed">
                <Plus className="size-4" />
              </div>
              <div className="font-medium text-muted-foreground">
                Add Wallet
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
