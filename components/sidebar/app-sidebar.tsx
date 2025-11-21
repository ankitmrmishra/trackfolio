"use client";
import * as React from "react";
import { useState } from "react";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Coins,
  Image as Photo,
  TrendingUp,
  Settings,
  HelpCircle,
  Plus,
} from "lucide-react";

import Image from "next/image";

import { WalletSwitcher } from "./version-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

// Icon mapping
const iconMap = {
  LayoutDashboard,
  ArrowLeftRight,
  Coins,

  TrendingUp,
  Settings,
  HelpCircle,
  Photo,
};

interface walletsInterface {
  address: string;
  name: string;
  balance: string;
  isActive: boolean;
}

// This is sample data.
const data = {
  // Connected wallets instead of versions

  // Profile section
  profile: {
    address: "0x7a9f...3b2c",
    ens: null, // or "yourname.eth" if they have one
    avatar: null, // NFT avatar or default
    totalBalance: "$57,744.01",
  },

  // Minimal, clean navigation
  navMain: [
    {
      title: "Portfolio",
      url: "/dashboard",
      icon: "LayoutDashboard",
    },
    {
      title: "Transactions",
      url: "/transactions",
      icon: "ArrowLeftRight",
    },
    {
      title: "DeFi",
      url: "/defi",
      icon: "Coins",
    },
    {
      title: "NFTs",
      url: "/nfts",
      icon: "Photo",
    },
    {
      title: "Analytics",
      url: "/analytics",
      icon: "TrendingUp",
    },
  ],

  // Bottom actions
  navSecondary: [
    {
      title: "Settings",
      url: "/settings",
      icon: "Settings",
    },
    {
      title: "Help",
      url: "/help",
      icon: "HelpCircle",
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const [wallets, setWallets] = useState<walletsInterface[] | undefined>();
  return (
    <Sidebar {...props}>
      {/* Header with Wallet Switcher */}
      <SidebarHeader>
        <div className="flex items-center gap-2 justify-center  py-5">
          <div className="w-7 h-7  rounded-full flex items-center justify-center">
            <Image
              src={"./logo.svg"}
              alt="logo"
              height={100}
              width={100}
              className="size-full"
            />
          </div>
          <span className="text-lg font-semibold text-black">TrackFolio</span>
        </div>
      </SidebarHeader>

      {/* Main Navigation */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <WalletSwitcher wallets={wallets} profile={data.profile} />
              {data.navMain.map((item) => {
                const Icon = iconMap[item.icon as keyof typeof iconMap];
                return (
                  <SidebarMenuItem
                    className="text-lg font-bold"
                    key={item.title}
                  >
                    <SidebarMenuButton
                      className="text-lg"
                      asChild
                      tooltip={item.title}
                    >
                      <a className="text-2xl" href={item.url}>
                        {/* {Icon && <Icon className="" />} */}
                        <span className="hover:text-accent-foreground">
                          {item.title}
                        </span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer with Secondary Actions */}
      <SidebarFooter>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {data.navSecondary.map((item) => {
                const Icon = iconMap[item.icon as keyof typeof iconMap];
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild tooltip={item.title}>
                      <a href={item.url}>
                        {Icon && <Icon className="h-4 w-4" />}
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
