"use client";

import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { config } from '@/config/wagmi';
import { SessionAccountProvider } from './SessionAccountProvider';
import { PermissionProvider } from './PermissionProvider';
import { useState } from 'react';

/**
 * Root provider that wraps the entire application with necessary contexts:
 * 1. WagmiProvider - Web3 wallet connection
 * 2. QueryClientProvider - React Query for state management
 * 3. SessionAccountProvider - Hybrid Smart Account management
 * 4. PermissionProvider - ERC-7715 permission storage
 */
export function AppProvider({ children }: { children: React.ReactNode }) {
    // Create a client instance for React Query
    const [queryClient] = useState(() => new QueryClient({
        defaultOptions: {
            queries: {
                // Prevent automatic refetching to reduce RPC calls
                staleTime: 60 * 1000, // 60 seconds
                refetchOnWindowFocus: false,
            },
        },
    }));

    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                <SessionAccountProvider>
                    <PermissionProvider>
                        {children}
                    </PermissionProvider>
                </SessionAccountProvider>
            </QueryClientProvider>
        </WagmiProvider>
    );
}
