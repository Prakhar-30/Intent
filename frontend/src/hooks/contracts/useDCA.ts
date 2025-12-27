"use client";

import { useWriteContract, useReadContract } from 'wagmi';
import { CONTRACTS } from '@/config/contracts';
import { Address } from 'viem';

/**
 * Hook to create a new DCA (Dollar Cost Averaging) order
 */
export function useCreateDCAOrder() {
    const { writeContract, data: hash, isPending, error } = useWriteContract();

    const createOrder = (params: {
        pair: Address;
        tokenSpend: Address;
        totalAmount: bigint;
        intervalDuration: bigint;
        totalIntervals: bigint;
        startTime: bigint;
    }) => {
        return writeContract({
            address: CONTRACTS.DCA.address,
            abi: CONTRACTS.DCA.abi,
            functionName: 'createDCAOrder',
            args: [
                params.pair,
                params.tokenSpend,
                params.totalAmount,
                params.intervalDuration,
                params.totalIntervals,
                params.startTime,
            ],
        });
    };

    return {
        createOrder,
        hash,
        isPending,
        error,
    };
}

/**
 * Hook to cancel a DCA order
 */
export function useCancelDCAOrder() {
    const { writeContract, data: hash, isPending, error } = useWriteContract();

    const cancelOrder = (orderId: bigint) => {
        return writeContract({
            address: CONTRACTS.DCA.address,
            abi: CONTRACTS.DCA.abi,
            functionName: 'cancelDCAOrder',
            args: [orderId],
        });
    };

    return {
        cancelOrder,
        hash,
        isPending,
        error,
    };
}

/**
 * Hook to pause a DCA order
 */
export function usePauseDCAOrder() {
    const { writeContract, data: hash, isPending, error } = useWriteContract();

    const pauseOrder = (orderId: bigint) => {
        return writeContract({
            address: CONTRACTS.DCA.address,
            abi: CONTRACTS.DCA.abi,
            functionName: 'pauseDCAOrder',
            args: [orderId],
        });
    };

    return {
        pauseOrder,
        hash,
        isPending,
        error,
    };
}

/**
 * Hook to resume a paused DCA order
 */
export function useResumeDCAOrder() {
    const { writeContract, data: hash, isPending, error } = useWriteContract();

    const resumeOrder = (orderId: bigint) => {
        return writeContract({
            address: CONTRACTS.DCA.address,
            abi: CONTRACTS.DCA.abi,
            functionName: 'resumeDCAOrder',
            args: [orderId],
        });
    };

    return {
        resumeOrder,
        hash,
        isPending,
        error,
    };
}

/**
 * Hook to get all DCA order IDs
 */
export function useGetAllDCAOrders() {
    const { data, isLoading, error, refetch } = useReadContract({
        address: CONTRACTS.DCA.address,
        abi: CONTRACTS.DCA.abi,
        functionName: 'getAllOrders',
    });

    return {
        orderIds: data as bigint[] | undefined,
        isLoading,
        error,
        refetch,
    };
}

/**
 * Hook to get executable DCA order IDs (ready to execute)
 */
export function useGetExecutableDCAOrders() {
    const { data, isLoading, error, refetch } = useReadContract({
        address: CONTRACTS.DCA.address,
        abi: CONTRACTS.DCA.abi,
        functionName: 'getExecutableOrders',
        query: {
            // Refetch every 30 seconds to check for executable orders
            refetchInterval: 30000,
        },
    });

    return {
        orderIds: data as bigint[] | undefined,
        isLoading,
        error,
        refetch,
    };
}
