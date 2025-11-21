import { WalletGrid } from "@/components/dashboard/wallet-grid";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function ConnectWalletPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <div className="min-h-screen bg-background w-full">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          {/* Header Section */}
          <div className="mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/50 px-4 py-1.5 backdrop-blur-sm">
              <div className="h-2 w-2 animate-pulse rounded-full bg-chart-1" />
              <span className="text-sm font-medium text-accent-foreground">
                Multi-Chain Support
              </span>
            </div>
            <h1 className="bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-5xl font-bold tracking-tight text-transparent lg:text-6xl">
              Connect to Trackfolio
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Connect your preferred wallet to access your multi-chain
              portfolio. Trackfolio supports all major blockchain networks.
            </p>
          </div>

          {/* Wallet Grids */}
          <div className="space-y-16">
            <WalletGrid />
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-4 top-0 h-72 w-72 animate-blob rounded-full bg-chart-1/10 blur-3xl" />
          <div className="animation-delay-2000 absolute right-4 top-0 h-72 w-72 animate-blob rounded-full bg-chart-2/10 blur-3xl" />
          <div className="animation-delay-4000 absolute -bottom-8 left-20 h-72 w-72 animate-blob rounded-full bg-chart-3/10 blur-3xl" />
        </div>
      </div>
    </SidebarProvider>
  );
}
