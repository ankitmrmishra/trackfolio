export async function addWallet(data: {
  walletaddres: string;
  blockchain: string;
  provider: string;
}) {
  const res = await fetch("/api/storewallets", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to add wallet");
  }

  return res.json();
}

export async function getWallets() {
  const res = await fetch("/api/storewallets", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to get wallet");
  }
  const json = await res.json();
  return {
    wallets: json.data.map((w: any) => ({
      address: w.walletaddres,
      provider: w.provider,
      blockchain: w.blockchain,
    })),
    count: json.count,
  };
}
