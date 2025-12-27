"use client";

import { useWriteContract, useReadContract } from 'wagmi';
import { CONTRACTS, ProtectionType } from '@/config/contracts';
import { Address } from 'viem';

/**
 * Hook to create a new Aave protection configuration
 */
export function useCreateProtectionConfig() {
    const { writeContract, data: hash, isPending, error } = useWriteContract();

    const createConfig = (params: {
        protectionType: ProtectionType;
        healthFactorThreshold: bigint;
        targetHealthFactor: bigint;
        collateralAsset: Address;
        debtAsset: Address;
        preferDebtRepayment: boolean;
    }) => {
        return writeContract({
            address: CONTRACTS.AAVE_PROTECTION.address,
            abi: CONTRACTS.AAVE_PROTECTION.abi,
            functionName: 'createProtectionConfig',
            args: [
                params.protectionType,
                params.healthFactorThreshold,
                params.targetHealthFactor,
                params.collateralAsset,
                params.debtAsset,
                params.preferDebtRepayment,
            ],
        });
    };

    return {
        createConfig,
        hash,
        isPending,
        error,
    };
}

/**
 * Hook to cancel a protection configuration
 */
export function useCancelProtectionConfig() {
    const { writeContract, data: hash, isPending, error } = useWriteContract();

    const cancelConfig = (configId: bigint) => {
        return writeContract({
            address: CONTRACTS.AAVE_PROTECTION.address,
            abi: CONTRACTS.AAVE_PROTECTION.abi,
            functionName: 'cancelProtectionConfig',
            args: [configId],
        });
    };

    return {
        cancelConfig,
        hash,
        isPending,
        error,
    };
}

/**
 * Hook to pause a protection configuration
 */
export function usePauseProtectionConfig() {
    const { writeContract, data: hash, isPending, error } = useWriteContract();

    const pauseConfig = (configId: bigint) => {
        return writeContract({
            address: CONTRACTS.AAVE_PROTECTION.address,
            abi: CONTRACTS.AAVE_PROTECTION.abi,
            functionName: 'pauseProtectionConfig',
            args: [configId],
        });
    };

    return {
        pauseConfig,
        hash,
        isPending,
        error,
    };
}

/**
 * Hook to resume a paused protection configuration
 */
export function useResumeProtectionConfig() {
    const { writeContract, data: hash, isPending, error } = useWriteContract();

    const resumeConfig = (configId: bigint) => {
        return writeContract({
            address: CONTRACTS.AAVE_PROTECTION.address,
            abi: CONTRACTS.AAVE_PROTECTION.abi,
            functionName: 'resumeProtectionConfig',
            args: [configId],
        });
    };

    return {
        resumeConfig,
        hash,
        isPending,
        error,
    };
}

/**
 * Hook to get all protection config IDs
 */
export function useGetAllProtectionConfigs() {
    const { data, isLoading, error, refetch } = useReadContract({
        address: CONTRACTS.AAVE_PROTECTION.address,
        abi: CONTRACTS.AAVE_PROTECTION.abi,
        functionName: 'getAllConfigs',
    });

    return {
        configIds: data as bigint[] | undefined,
        isLoading,
        error,
        refetch,
    };
}

/**
 * Hook to get active protection config IDs
 */
export function useGetActiveProtectionConfigs() {
    const { data, isLoading, error, refetch } = useReadContract({
        address: CONTRACTS.AAVE_PROTECTION.address,
        abi: CONTRACTS.AAVE_PROTECTION.abi,
        functionName: 'getActiveConfigs',
        query: {
            // Refetch every minute to monitor active protections
            refetchInterval: 60000,
        },
    });

    return {
        configIds: data as bigint[] | undefined,
        isLoading,
        error,
        refetch,
    };
}
