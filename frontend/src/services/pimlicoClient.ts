import { createPimlicoClient } from 'permissionless/clients/pimlico';
import { http } from 'viem';

const pimlicoKey = process.env.NEXT_PUBLIC_PIMLICO_API_KEY;

if (!pimlicoKey) {
    throw new Error('NEXT_PUBLIC_PIMLICO_API_KEY is not set. Please add it to your .env.local file.');
}

/**
 * Pimlico client factory for gas price estimation.
 * Used for estimating gas prices (maxFeePerGas, maxPriorityFeePerGas) 
 * for sending UserOperations.
 * 
 * @param chainId - The chain ID to connect to (e.g., 11155111 for Sepolia)
 * @returns Configured Pimlico client for gas estimation
 */
export const pimlicoClientFactory = (chainId: number) =>
    createPimlicoClient({
        transport: http(
            `https://api.pimlico.io/v2/${chainId}/rpc?apikey=${pimlicoKey}`
        ),
    });
