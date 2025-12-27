import { createBundlerClient } from 'viem/account-abstraction';
import { erc7710BundlerActions } from '@metamask/smart-accounts-kit/actions';
import { http } from 'viem';

const pimlicoKey = process.env.NEXT_PUBLIC_PIMLICO_API_KEY;

if (!pimlicoKey) {
    throw new Error('NEXT_PUBLIC_PIMLICO_API_KEY is not set. Please add it to your .env.local file.');
}

/**
 * Bundler client factory for ERC-7710 account abstraction operations.
 * Uses Pimlico's bundler service on the specified chain.
 * Extends the base bundler client with ERC-7710 specific actions.
 * 
 * @param chainId - The chain ID to connect to (e.g., 11155111 for Sepolia)
 * @returns Configured bundler client with delegation support
 */
export const bundlerClientFactory = (chainId: number) =>
    createBundlerClient({
        transport: http(
            `https://api.pimlico.io/v2/${chainId}/rpc?apikey=${pimlicoKey}`
        ),
        paymaster: true,
    }).extend(erc7710BundlerActions());
