"use client";

import { useEffect } from 'react';
import { useAccount, useConnect, useDisconnect, useSwitchChain } from 'wagmi';
import { sepolia } from 'wagmi/chains';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useSessionAccount } from '@/providers/SessionAccountProvider';
import { Loader2, Wallet, CheckCircle2, AlertCircle } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

/**
 * ConnectWallet Component
 * 
 * Handles wallet connection with MetaMask, network switching to Sepolia,
 * and session account creation for ERC-7715 permissions.
 */
export function ConnectWallet() {
    const { address, isConnected, chain } = useAccount();
    const { connectors, connect, isPending: isConnecting } = useConnect();
    const { disconnect } = useDisconnect();
    const { switchChain } = useSwitchChain();
    const { sessionAccount, createSessionAccount, isLoading: isCreatingSession, error } = useSessionAccount();

    // Auto-switch to Sepolia if connected to wrong network
    useEffect(() => {
        if (isConnected && chain && chain.id !== sepolia.id) {
            console.log('⚠️ Wrong network detected. Switching to Sepolia...');
            switchChain?.({ chainId: sepolia.id });
        }
    }, [isConnected, chain, switchChain]);

    // Auto-create session account after wallet connection
    useEffect(() => {
        if (isConnected && !sessionAccount && !isCreatingSession && !error) {
            console.log('✨ Creating session account...');
            createSessionAccount();
        }
    }, [isConnected, sessionAccount, isCreatingSession, error, createSessionAccount]);

    // Not connected - show connect button
    if (!isConnected) {
        return (
            <Button
                onClick={() => connect({ connector: connectors[0] })}
                disabled={isConnecting}
                className="bg-primary text-black font-bold hover:bg-primary/90"
            >
                {isConnecting ? (
                    <>
                        <Loader2 className="size-4 mr-2 animate-spin" />
                        Connecting...
                    </>
                ) : (
                    <>
                        <Wallet className="size-4 mr-2" />
                        Connect Wallet
                    </>
                )}
            </Button>
        );
    }

    // Connected but wrong network
    if (chain && chain.id !== sepolia.id) {
        return (
            <Button
                onClick={() => switchChain?.({ chainId: sepolia.id })}
                variant="outline"
                className="border-warning/30 text-warning hover:bg-warning/10"
            >
                <AlertCircle className="size-4 mr-2" />
                Switch to Sepolia
            </Button>
        );
    }

    // Connected and creating session account
    if (isCreatingSession) {
        return (
            <div className="flex items-center gap-2 glass px-4 py-2 rounded-full border border-white/10">
                <Loader2 className="size-4 animate-spin text-primary" />
                <span className="text-sm font-medium">Creating Session...</span>
            </div>
        );
    }

    // Fully connected with session account
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    className="glass border-white/10 hover:bg-white/5"
                >
                    <div className="flex items-center gap-2">
                        <div className="size-2 rounded-full bg-success animate-pulse" />
                        <span className="font-mono text-xs">
                            {address?.slice(0, 6)}...{address?.slice(-4)}
                        </span>
                        {sessionAccount && (
                            <Badge variant="outline" className="border-success/30 text-success text-[10px] ml-1">
                                <CheckCircle2 className="size-3 mr-1" />
                                Session Active
                            </Badge>
                        )}
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass border-white/10 w-80">
                <DropdownMenuLabel className="font-mono text-xs text-white/40">
                    CONNECTED WALLET
                </DropdownMenuLabel>
                <div className="px-2 py-3 space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-white/60">Network:</span>
                        <Badge variant="outline" className="border-success/30 text-success">
                            {chain?.name}
                        </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-white/60">Wallet Address:</span>
                        <span className="font-mono text-xs">{address?.slice(0, 10)}...{address?.slice(-8)}</span>
                    </div>
                    {sessionAccount && (
                        <>
                            <DropdownMenuSeparator className="bg-white/5" />
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="size-4 text-success" />
                                    <span className="text-sm font-medium">Session Account Active</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-white/60">Session Address:</span>
                                    <span className="font-mono text-xs">{sessionAccount.address.slice(0, 10)}...</span>
                                </div>
                            </div>
                        </>
                    )}
                    {error && (
                        <>
                            <DropdownMenuSeparator className="bg-white/5" />
                            <div className="flex items-center gap-2 text-error">
                                <AlertCircle className="size-4" />
                                <span className="text-xs">{error}</span>
                            </div>
                        </>
                    )}
                </div>
                <DropdownMenuSeparator className="bg-white/5" />
                <DropdownMenuItem
                    onClick={() => disconnect()}
                    className="text-error focus:text-error focus:bg-error/10 cursor-pointer"
                >
                    <Wallet className="size-4 mr-2" />
                    Disconnect Wallet
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
