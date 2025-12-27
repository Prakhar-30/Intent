import { http, createConfig } from 'wagmi';
import { sepolia } from 'wagmi/chains';
import { injected } from 'wagmi/connectors';

// Wagmi configuration for Sepolia testnet
export const config = createConfig({
    chains: [sepolia],
    connectors: [
        injected(), // MetaMask and other injected wallets
    ],
    transports: {
        [sepolia.id]: http(),
    },
});

// Re-export for convenience
export { sepolia };
