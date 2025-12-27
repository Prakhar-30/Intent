"use client";

import { useState } from 'react';
import { erc7715ProviderActions } from '@metamask/smart-accounts-kit/actions';
import { useSessionAccount } from '@/providers/SessionAccountProvider';
import { usePermissions } from '@/providers/PermissionProvider';
import { useChainId, useConnectorClient, useAccount, useConnectors } from 'wagmi';
import { Address, parseUnits, createWalletClient, custom } from 'viem';
import { sepolia } from 'wagmi/chains';
import { CONTRACTS } from '@/config/contracts';

interface GrantPermissionsParams {
    /** ERC20 token address to grant spending permission for (e.g., USDC) */
    tokenAddress: Address;
    /** Permission expiry timestamp in seconds */
    expiry: number;
    /** Amount allowed per period in base units (e.g., wei for USDC with 6 decimals) */
    periodAmount: bigint;
    /** Duration of each period in seconds (e.g., 86400 for daily, 2592000 for 30 days) */
    periodDuration: number;
    /** Optional: when the permission starts (defaults to now) */
    startTime?: number;
    /** Allow user to adjust requested permissions */
    isAdjustmentAllowed?: boolean;
}

/**
 * Hook to handle ERC-7715 permission granting workflow.
 * 
 * This implements Step 2 of the permission lifecycle: Grant Permissions  
 * Users must approve permissions via MetaMask Snap popup.
 * 
 * @example
 * ```tsx
 * const { grant, isLoading } = useGrantPermissions();
 * 
 * await grant({
 *   tokenAddress: '0x...', // USDC address
 *   expiry: Math.floor(Date.now() / 1000) + (30 * 24 * 60 * 60), // 30 days
 *   periodAmount: parseUnits('1000', 6), // 1000 USDC per period
 *   periodDuration: 30 * 24 * 60 * 60, // 30 days
 * });
 * ```
 */
export function useGrantPermissions() {
    const { address: connectedAddress, isConnected } = useAccount();
    const { sessionAccount } = useSessionAccount();
    const { savePermission } = usePermissions();
    const { data: connectorClient } = useConnectorClient();
    const chainId = useChainId();

    // Fallback: Manually create wallet client if connectorClient is undefined
    // This handles wagmi v2 client access issues with MetaMask
    const walletClient = connectorClient || (
        typeof window !== 'undefined' &&
            (window as any).ethereum &&
            isConnected &&
            connectedAddress
            ? createWalletClient({
                account: connectedAddress,
                chain: sepolia,
                transport: custom((window as any).ethereum),
            })
            : undefined
    );

    console.log('🔍 Wallet Client Debug:', {
        connectorClient: connectorClient ? 'Available ✅' : 'undefined ❌',
        walletClient: walletClient ? 'Available ✅' : 'undefined ❌',
        isConnected,
        connectedAddress,
        hasEthereum: typeof window !== 'undefined' && !!(window as any).ethereum,
    });

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const grantPermissions = async ({
        tokenAddress,
        expiry,
        periodAmount,
        periodDuration,
        startTime,
        isAdjustmentAllowed = true,
    }: GrantPermissionsParams) => {
        if (!sessionAccount) {
            throw new Error('Session account not found. Please create a session account first.');
        }

        if (!walletClient) {
            throw new Error('Wallet client not connected. Please connect your wallet.');
        }

        if (!tokenAddress || tokenAddress === '0x0000000000000000000000000000000000000000') {
            throw new Error('Valid token address is required.');
        }

        // Debug: Log all prerequisites
        console.log('🔍 Permission Grant Prerequisites Check:', {
            walletClient: walletClient ? 'Available ✅' : 'MISSING ❌',
            walletClientType: typeof walletClient,
            sessionAccount: sessionAccount ? 'Available ✅' : 'MISSING ❌',
            sessionAddress: sessionAccount?.address,
            chainId,
            tokenAddress,
            periodAmount: periodAmount.toString(),
            periodDuration,
        });

        setIsLoading(true);
        setError(null);

        try {
            // Extend wallet client with ERC-7715 provider actions
            // Non-null assertion safe here because we validated above
            // Type assertion needed to resolve union type incompatibility
            const client = (walletClient as any).extend(erc7715ProviderActions());

            console.log('🔐 Requesting permissions for:', {
                tokenAddress,
                periodAmount: periodAmount.toString(),
                periodDuration,
                expiry: new Date(expiry * 1000).toLocaleString(),
                sessionAccount: sessionAccount.address,
            });

            // Request execution permissions from MetaMask
            // This will trigger a popup for user approval
            // MetaMask only supports token-based permissions (erc20-token-periodic)
            const permissions = await client.requestExecutionPermissions([
                {
                    chainId,
                    expiry,
                    signer: {
                        type: 'account',
                        data: {
                            address: sessionAccount.address,
                        },
                    },
                    isAdjustmentAllowed,
                    permission: {
                        type: 'erc20-token-periodic',
                        data: {
                            tokenAddress,
                            periodAmount,
                            periodDuration,
                            ...(startTime && { startTime }),
                            justification: `Permission to spend up to ${periodAmount.toString()} tokens every ${periodDuration} seconds`,
                        },
                    },
                },
            ]);

            if (!permissions || permissions.length === 0) {
                throw new Error('No permissions granted. User may have rejected the request.');
            }

            // Save the first permission (we only request one)
            savePermission(permissions[0]);

            console.log('✅ Permissions granted successfully:', {
                context: permissions[0].context,
                delegationManager: permissions[0].signerMeta?.delegationManager,
            });

            return permissions[0];
        } catch (err) {
            console.error('❌ Error granting permissions:', err);
            const errorMessage = err instanceof Error ? err.message : 'Failed to grant permissions';
            setError(errorMessage);
            throw new Error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        grantPermissions,
        isLoading,
        error,
    };
}
