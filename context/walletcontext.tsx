"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { usePhantom } from "@/hooks/usePhantom";

interface WalletContextType {
  provider: any;
  walletAddress: string | null;
  isConnecting: boolean;
  connectWallet: () => Promise<string>;
  disconnectWallet: () => Promise<void>;
  signMessage: (message: string) => Promise<any>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const wallet = usePhantom();

  return (
    <WalletContext.Provider value={wallet}>{children}</WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
};
