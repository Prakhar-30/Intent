"use client";

import { useWriteContract, useReadContract, useWaitForTransactionReceipt } from 'wagmi';
import { CONTRACTS, OrderStatus, OrderType } from '@/config/contracts';
import { Address } from 'viem';

/**
 * Hook to create a new stop-loss or take-profit order
 */
export function useCreateStopOrder() {
    const { writeContract, data: hash, isPending, error } = useWriteContract();

    const createOrder = (params: {
        pair: Address;
        sellToken0: boolean;
        amount: bigint;
        coefficient: bigint;
        threshold: bigint;
        orderType: OrderType;
    }) => {
        return writeContract({
            address: CONTRACTS.STOP_LOSS.address,
            abi: CONTRACTS.STOP_LOSS.abi,
            functionName: 'createStopOrder',
            args: [
                params.pair,
                params.sellToken0,
                params.amount,
                params.coefficient,
                params.threshold,
                params.orderType,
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
 * Hook to cancel a stop order
 */
export function useCancelStopOrder() {
    const { writeContract, data: hash, isPending, error } = useWriteContract();

    const cancelOrder = (orderId: bigint) => {
        return writeContract({
            address: CONTRACTS.STOP_LOSS.address,
            abi: CONTRACTS.STOP_LOSS.abi,
            functionName: 'cancelStopOrder',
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
 * Hook to pause a stop order
 */
export function usePauseStopOrder() {
    const { writeContract, data: hash, isPending, error } = useWriteContract();

    const pauseOrder = (orderId: bigint) => {
        return writeContract({
            address: CONTRACTS.STOP_LOSS.address,
            abi: CONTRACTS.STOP_LOSS.abi,
            functionName: 'pauseStopOrder',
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
 * Hook to resume a paused stop order
 */
export function useResumeStopOrder() {
    const { writeContract, data: hash, isPending, error } = useWriteContract();

    const resumeOrder = (orderId: bigint) => {
        return writeContract({
            address: CONTRACTS.STOP_LOSS.address,
            abi: CONTRACTS.STOP_LOSS.abi,
            functionName: 'resumeStopOrder',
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
 * Hook to get all order IDs
 */
export function useGetAllStopOrders() {
    const { data, isLoading, error, refetch } = useReadContract({
        address: CONTRACTS.STOP_LOSS.address,
        abi: CONTRACTS.STOP_LOSS.abi,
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
 * Hook to get active order IDs
 */
export function useGetActiveStopOrders() {
    const { data, isLoading, error, refetch } = useReadContract({
        address: CONTRACTS.STOP_LOSS.address,
        abi: CONTRACTS.STOP_LOSS.abi,
        functionName: 'getActiveOrders',
    });

    return {
        orderIds: data as bigint[] | undefined,
        isLoading,
        error,
        refetch,
    };
}

/**
 * Hook to get a specific stop order details
 */
export function useGetStopOrder(orderId: bigint | undefined) {
    const { data, isLoading, error, refetch } = useReadContract({
        address: CONTRACTS.STOP_LOSS.address,
        abi: CONTRACTS.STOP_LOSS.abi,
        functionName: 'stopOrders',
        args: orderId !== undefined ? [orderId] : undefined,
        query: {
            enabled: orderId !== undefined,
        },
    });

    return {
        order: data as any | undefined,
        isLoading,
        error,
        refetch,
    };
}

/**
 * Hook to get current price for a pair
 */
export function useGetCurrentPrice(pair: Address | undefined, sellToken0: boolean) {
    const { data, isLoading, error, refetch } = useReadContract({
        address: CONTRACTS.STOP_LOSS.address,
        abi: CONTRACTS.STOP_LOSS.abi,
        functionName: 'getCurrentPrice',
        args: pair ? [pair, sellToken0] : undefined,
        query: {
            enabled: !!pair,
            // Refetch every 10 seconds for live price updates
            refetchInterval: 10000,
        },
    });

    return {
        price: data as bigint | undefined,
        isLoading,
        error,
        refetch,
    };
}

/**
 * Hook to wait for transaction confirmation and show real-time feedback
 */
export function useStopOrderTransactionFeedback(hash: `0x${string}` | undefined) {
    const { isLoading, isSuccess, data } = useWaitForTransactionReceipt({
        hash,
    });

    return {
        isConfirming: isLoading,
        isConfirmed: isSuccess,
        receipt: data,
    };
}
