import { useState, useEffect, useCallback } from "react";

interface PhantomProvider {
  isPhantom: boolean;
  connect: (opts?: { onlyIfTrusted: boolean }) => Promise<{ publicKey: any }>;
  disconnect: () => Promise<void>;
  signMessage: (message: Uint8Array, display?: string) => Promise<any>;
  on: (event: string, callback: Function) => void;
  removeAllListeners: () => void;
  isConnected: boolean;
  publicKey: any | null;
}

export const usePhantom = () => {
  const [provider, setProvider] = useState<PhantomProvider | null>(null);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  useEffect(() => {
    const getProvider = (): PhantomProvider | null => {
      if (typeof window !== "undefined" && "phantom" in window) {
        const phantom = window.phantom?.solana;
        if (phantom?.isPhantom) {
          return phantom;
        }
      }
      return null;
    };

    const phantom = getProvider();
    setProvider(phantom);

    if (phantom) {
      // Set up event listeners
      phantom.on("connect", (publicKey: any) => {
        setWalletAddress(publicKey.toString());
      });

      phantom.on("disconnect", () => {
        setWalletAddress(null);
      });

      phantom.on("accountChanged", (publicKey: any) => {
        if (publicKey) {
          setWalletAddress(publicKey.toString());
        } else {
          setWalletAddress(null);
        }
      });

      // Check if already connected
      if (phantom.isConnected && phantom.publicKey) {
        setWalletAddress(phantom.publicKey.toString());
      }
    }

    return () => {
      if (phantom) {
        phantom.removeAllListeners();
      }
    };
  }, []);

  const connectWallet = useCallback(async (): Promise<string> => {
    if (!provider) {
      window.open("https://phantom.app/", "_blank");
      throw new Error("Phantom wallet not available");
    }

    setIsConnecting(true);
    try {
      const response = await provider.connect();
      const address = response.publicKey.toString();

      setWalletAddress(address);

      return address; // 🔥 REQUIRED
    } catch (error) {
      console.error("Error connecting to Phantom:", error);
      throw error;
    } finally {
      setIsConnecting(false);
    }
  }, [provider]);

  const disconnectWallet = useCallback(async () => {
    if (provider) {
      try {
        await provider.disconnect();
        setWalletAddress(null);
      } catch (error) {
        console.error("Error disconnecting from Phantom:", error);
        throw error;
      }
    }
  }, [provider]);

  const signMessage = useCallback(
    async (message: string) => {
      if (!provider || !walletAddress) {
        throw new Error("Wallet not connected");
      }

      try {
        const encodedMessage = new TextEncoder().encode(message);
        const signedMessage = await provider.signMessage(
          encodedMessage,
          "utf8"
        );
        return signedMessage;
      } catch (error) {
        console.error("Error signing message:", error);
        throw error;
      }
    },
    [provider, walletAddress]
  );

  return {
    provider,
    walletAddress,
    isConnecting,
    connectWallet,
    disconnectWallet,
    signMessage,
  };
};
