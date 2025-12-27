"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { cn } from "../../lib/utils"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ShieldCheck, Zap, AlertCircle } from "lucide-react"
import { ConnectWallet } from "@/components/ConnectWallet"
import { useSessionAccount } from "@/providers/SessionAccountProvider"
import { usePermissions } from "@/providers/PermissionProvider"
import { useAccount } from "wagmi"

export function SmartStatusBar() {
  const { isConnected, chain } = useAccount();
  const { sessionAccount } = useSessionAccount();
  const { permission } = usePermissions();

  return (
    <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 sticky top-0 z-20 glass">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="hover:bg-white/5 text-white/60" />
        <div className="h-4 w-px bg-white/10 hidden md:block" />
        {sessionAccount && (
          <div className="hidden md:flex items-center gap-2 text-xs font-medium text-white/40">
            <Zap className="size-3 text-success" />
            <span>Session Active</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        {isConnected && sessionAccount && (
          <div className="glass h-9 flex items-center px-3 rounded-full border-white/10 gap-2">
            <div className="size-5 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
              <ShieldCheck className="size-3 text-primary" />
            </div>
            <span className="font-mono text-xs text-white/80 tracking-tighter hidden sm:inline">
              {sessionAccount.address.slice(0, 6)}...{sessionAccount.address.slice(-4)}
            </span>
            <Badge
              variant="outline"
              className={cn(
                "text-[10px] h-5 px-1.5 font-bold uppercase tracking-widest",
                permission
                  ? "border-success/30 text-success bg-success/5"
                  : "border-warning/30 text-warning bg-warning/5",
              )}
            >
              {permission ? "Permissions Granted" : "Grant Permissions"}
            </Badge>
          </div>
        )}
        <ConnectWallet />
      </div>
    </header>
  )
}
