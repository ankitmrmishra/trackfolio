interface Window {
  phantom?: {
    solana?: {
      isPhantom: boolean;
      connect: (opts?: {
        onlyIfTrusted: boolean;
      }) => Promise<{ publicKey: PublicKey }>;
      disconnect: () => Promise<void>;
      signMessage: (
        message: Uint8Array,
        display?: string
      ) => Promise<{ signature: Uint8Array; publicKey: PublicKey }>;
      signTransaction: (transaction: any) => Promise<any>;
      signAllTransactions: (transactions: any[]) => Promise<any[]>;
      on: (event: string, callback: Function) => void;
      removeAllListeners: () => void;
      isConnected: boolean;
      publicKey: PublicKey | null;
    };
  };
}

interface PublicKey {
  toString(): string;
  toBase58(): string;
}
