import { Address } from 'viem';
import { OrderStatus, OrderType, ProtectionType, ProtectionStatus } from '@/config/contracts';

// Stop-Loss Order Types
export interface StopOrder {
    id: bigint;
    pair: Address;
    tokenSell: Address;
    tokenBuy: Address;
    amount: bigint;
    sellToken0: boolean;
    coefficient: bigint;
    threshold: bigint;
    orderType: OrderType;
    status: OrderStatus;
    createdAt: bigint;
    executedAt: bigint;
    retryCount: number;
    lastExecutionAttempt: bigint;
}

// DCA Order Types
export interface DCAOrder {
    id: bigint;
    pair: Address;
    tokenSpend: Address;
    tokenBuy: Address;
    totalAmount: bigint;
    intervalAmount: bigint;
    intervalDuration: bigint;
    totalIntervals: bigint;
    executedIntervals: bigint;
    startTime: bigint;
    lastExecutionTime: bigint;
    status: OrderStatus;
    totalSpent: bigint;
    totalReceived: bigint;
}

// Aave Protection Config Types
export interface ProtectionConfig {
    id: bigint;
    protectionType: ProtectionType;
    healthFactorThreshold: bigint;
    targetHealthFactor: bigint;
    collateralAsset: Address;
    debtAsset: Address;
    preferDebtRepayment: boolean;
    status: ProtectionStatus;
    createdAt: bigint;
    lastCheckedAt: bigint;
    executionCount: bigint;
}

// ERC-7715 Permission Types
export interface PermissionContext {
    context: `0x${string}`;
    expiry: bigint;
    signerMeta?: {
        delegationManager: Address;
        [key: string]: any;
    };
}
