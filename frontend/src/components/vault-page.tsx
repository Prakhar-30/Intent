"use client"

import { GlobalLayout } from "@/components/global-layout"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Shield, Trash2, ArrowRightLeft, Target, ShieldCheck, AlertCircle, Loader2 } from "lucide-react"
import { cn } from "../../lib/utils"
import { usePermissions } from "@/providers/PermissionProvider"
import { useAccount } from "wagmi"
import { formatUnits } from "viem"

export function VaultPage() {
  const { permission, removePermission } = usePermissions();
  const { isConnected } = useAccount();

  // Mock data for display - will be replaced with real permission data
  const mockPermissions = permission ? [
    {
      id: "active-perm",
      type: "Active Permissions",
      agent: "Aura Smart Agent",
      allowance: { used: 0, total: 1000 },
      expiry: "30 days", // TODO: Track expiry separately as PermissionResponse doesn't include this field
      icon: ShieldCheck,
      color: "text-success",
      isReal: true,
    },
  ] : [];

  const handleRevoke = () => {
    if (confirm('Are you sure you want to revoke this permission? This action cannot be undone.')) {
      removePermission();
    }
  };

  if (!isConnected) {
    return (
      <GlobalLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
          <AlertCircle className="size-16 text-white/20" />
          <h2 className="text-2xl font-bold text-white/60">Connect Wallet to View Permissions</h2>
          <p className="text-white/40">Please connect your wallet to manage your ERC-7715 authorizations</p>
        </div>
      </GlobalLayout>
    );
  }

  if (mockPermissions.length === 0) {
    return (
      <GlobalLayout>
        <div className="space-y-10">
          <div className="space-y-2">
            <h1 className="font-heading text-4xl font-bold tracking-tight flex items-center gap-3">
              <Shield className="size-8 text-primary" />
              Permissions Vault
            </h1>
            <p className="text-white/60 text-lg">Manage your active delegation grants and ERC-7715 authorizations.</p>
          </div>

          <div className="flex flex-col items-center justify-center min-h-[40vh] space-y-4 glass rounded-xl border border-white/5 p-12">
            <Shield className="size-16 text-white/10" />
            <h2 className="text-xl font-bold text-white/40">No Active Permissions</h2>
            <p className="text-white/30 text-center max-w-md">
              You haven't granted any permissions yet. Go to the Strategy Forge to create your first autonomous intent.
            </p>
          </div>
        </div>
      </GlobalLayout>
    );
  }

  return (
    <GlobalLayout>
      <div className="space-y-10">
        <div className="space-y-2">
          <h1 className="font-heading text-4xl font-bold tracking-tight flex items-center gap-3">
            <Shield className="size-8 text-primary" />
            Permissions Vault
          </h1>
          <p className="text-white/60 text-lg">Manage your active delegation grants and ERC-7715 authorizations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockPermissions.map((perm) => (
            <Card key={perm.id} className="glass border-white/5 bg-secondary/10 flex flex-col">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <div className={cn("p-2 rounded-lg bg-white/5 border border-white/10", perm.color)}>
                    <perm.icon className="size-5" />
                  </div>
                  <Badge variant="outline" className="border-white/10 text-[10px] font-mono uppercase">
                    ERC-7715
                  </Badge>
                </div>
                <CardTitle className="text-lg font-bold">{perm.type}</CardTitle>
                <CardDescription className="text-white/40 text-xs flex items-center gap-1.5">
                  Authorized to: <span className="text-white/80 font-medium">{perm.agent}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 flex-1">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/40 uppercase tracking-wider">Spending Limit</span>
                    <span className="text-white/80">
                      ${perm.allowance.used} / ${perm.allowance.total}
                    </span>
                  </div>
                  <Progress value={(perm.allowance.used / perm.allowance.total) * 100} className="h-1.5" />
                </div>

                <div className="flex items-center justify-between py-3 border-y border-white/5">
                  <div className="space-y-1">
                    <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Expiry</p>
                    <p className="text-sm font-mono text-primary font-bold">{perm.expiry}</p>
                  </div>
                  <ArrowRightLeft className="size-4 text-white/20" />
                </div>

                {permission?.context && (
                  <div className="space-y-1">
                    <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Context</p>
                    <p className="text-xs font-mono text-white/60 break-all">
                      {permission.context.slice(0, 20)}...
                    </p>
                  </div>
                )}
              </CardContent>
              <CardFooter className="pt-2 pb-6 px-6">
                <Button
                  variant="outline"
                  onClick={handleRevoke}
                  className="w-full border-error/20 bg-error/5 text-error hover:bg-error/10 hover:text-error hover:border-error/30 transition-colors gap-2 text-xs font-bold uppercase tracking-widest"
                >
                  <Trash2 className="size-4" />
                  Revoke Permission
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </GlobalLayout>
  )
}
