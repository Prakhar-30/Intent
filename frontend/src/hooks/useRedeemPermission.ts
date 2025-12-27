"use client";

import { useState } from 'react';
import { Hex, Address } from 'viem';
import { useAccount, usePublicClient } from 'wagmi';
import { pimlicoClientFactory } from '@/services/pimlicoClient';
import { bundlerClientFactory } from '@/services/bundlerClient';
import { useSessionAccount } from '@/providers/SessionAccountProvider';
import { usePermissions } from '@/providers/PermissionProvider';

interface RedeemPermissionParams {
    /** Target contract address */
    target: Address;
    /** Encoded function call data */
    callData: Hex;
    /** Value to send with transaction (usually 0n for contract calls) */
    value?: bigint;
}

/**
 * Hook to redeem granted permissions and execute gasless transactions.
 * 
 * This implements Step 3 of the permission lifecycle: Redeem Permissions
 * Transactions are executed via Pimlico bundler without user popup.
 * 
 * @example
 * ```tsx
 * const { redeem, txHash, isLoading } = useRedeemPermission();
 * 
 * const callData = encodeFunctionData({
 *   abi: CONTRACTS.STOP_LOSS.abi,
 *   functionName: 'createStopOrder',
 *   args: [pair, true, amount, coefficient, threshold, 0],
 * });
 * 
 * await redeem({
 *   target: CONTRACTS.STOP_LOSS.address,
 *   callData,
 * });
 * ```
 */
export function useRedeemPermission() {
    const [isLoading, setIsLoading] = useState(false);
    const [txHash, setTxHash] = useState<Hex | null>(null);
    const [error, setError] = useState<string | null>(null);

    const { sessionAccount } = useSessionAccount();
    const { permission } = usePermissions();
    const publicClient = usePublicClient();
    const { chain } = useAccount();

    const redeemPermission = async ({
        target,
        callData,
        value = 0n,
    }: RedeemPermissionParams) => {
        if (!permission) {
            throw new Error('No permission found. Please grant permissions first.');
        }

        if (!chain) {
            throw new Error('No chain selected. Please connect your wallet.');
        }

        if (!publicClient) {
            throw new Error('Public client not found.');
        }

        if (!sessionAccount) {
            throw new Error('Session account not found. Please create a session account first.');
        }

        setIsLoading(true);
        setError(null);
        setTxHash(null);

        try {
            const { context, signerMeta } = permission;

            if (!signerMeta) {
                throw new Error('No signer metadata found in permission.');
            }

            const { delegationManager } = signerMeta;

            if (!context || !delegationManager) {
                throw new Error('Missing required permission parameters (context or delegationManager).');
            }

            console.log('🚀 Redeeming permission for gasless execution:', {
                target,
                delegationManager,
                sessionAccount: sessionAccount.address,
            });

            // Create Pimlico client for gas estimation
            const pimlicoClient = pimlicoClientFactory(chain.id);
            const bundlerClient = bundlerClientFactory(chain.id);

            // Get gas price estimates
            const { fast: fee } = await pimlicoClient.getUserOperationGasPrice();

            console.log('⛽ Gas estimate:', fee);

            // Send UserOperation with delegation (gasless!)
            const hash = await bundlerClient.sendUserOperationWithDelegation({
                publicClient,
                account: sessionAccount,
                calls: [
                    {
                        to: target,
                        data: callData,
                        value,
                        permissionsContext: context,
                        delegationManager,
                    },
                ],
                ...fee,
            });

            console.log('📤 UserOperation sent:', hash);

            // Wait for transaction receipt
            const { receipt } = await bundlerClient.waitForUserOperationReceipt({
                hash,
            });

            const finalTxHash = receipt.transactionHash;
            setTxHash(finalTxHash);

            console.log('✅ Transaction confirmed:', {
                txHash: finalTxHash,
                blockNumber: receipt.blockNumber,
                gasUsed: receipt.gasUsed,
            });

            return {
                txHash: finalTxHash,
                receipt,
            };
        } catch (err) {
            console.error('❌ Error redeeming permission:', err);

            // Parse specific error types for better UX
            let errorMessage = 'Failed to execute transaction';

            if (err instanceof Error) {
                if (err.message.includes('PriceConditionNotMet')) {
                    errorMessage = 'Price condition not met. The market price has not reached your threshold.';
                } else if (err.message.includes('InsufficientBalanceOrAllowance')) {
                    errorMessage = 'Insufficient balance or allowance. Please check your token balances.';
                } else if (err.message.includes('OrderNotActive')) {
                    errorMessage = 'Order is not active. It may have been paused, cancelled, or already executed.';
                } else {
                    errorMessage = err.message;
                }
            }

            setError(errorMessage);
            throw new Error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        redeemPermission,
        txHash,
        isLoading,
        error,
    };
}
