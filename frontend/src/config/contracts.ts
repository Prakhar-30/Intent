// Contract ABIs and addresses for Sepolia testnet
// Designed to be easily shareable with Envio for event indexing

import { Address } from 'viem';

// ============================================================================
// STOP LOSS / TAKE PROFIT CONTRACT
// ============================================================================
export const STOP_LOSS_ABI = [
  {
    type: 'constructor',
    inputs: [
      { name: '_owner', type: 'address' },
      { name: '_router', type: 'address' }
    ]
  },
  {
    type: 'function',
    name: 'createStopOrder',
    inputs: [
      { name: 'pair', type: 'address' },
      { name: 'sellToken0', type: 'bool' },
      { name: 'amount', type: 'uint256' },
      { name: 'coefficient', type: 'uint256' },
      { name: 'threshold', type: 'uint256' },
      { name: 'orderType', type: 'uint8' }
    ],
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'executeStopOrder',
    inputs: [{ name: 'orderId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'cancelStopOrder',
    inputs: [{ name: 'orderId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'pauseStopOrder',
    inputs: [{ name: 'orderId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'resumeStopOrder',
    inputs: [{ name: 'orderId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'getAllOrders',
    inputs: [],
    outputs: [{ name: '', type: 'uint256[]' }],
    stateMutability: 'view'
  },
  {
    type: 'function',
    name: 'getActiveOrders',
    inputs: [],
    outputs: [{ name: '', type: 'uint256[]' }],
    stateMutability: 'view'
  },
  {
    type: 'function',
    name: 'stopOrders',
    inputs: [{ name: '', type: 'uint256' }],
    outputs: [
      { name: 'id', type: 'uint256' },
      { name: 'pair', type: 'address' },
      { name: 'tokenSell', type: 'address' },
      { name: 'tokenBuy', type: 'address' },
      { name: 'amount', type: 'uint256' },
      { name: 'sellToken0', type: 'bool' },
      { name: 'coefficient', type: 'uint256' },
      { name: 'threshold', type: 'uint256' },
      { name: 'orderType', type: 'uint8' },
      { name: 'status', type: 'uint8' },
      { name: 'createdAt', type: 'uint256' },
      { name: 'executedAt', type: 'uint256' },
      { name: 'retryCount', type: 'uint8' },
      { name: 'lastExecutionAttempt', type: 'uint256' }
    ],
    stateMutability: 'view'
  },
 {
    type: 'function',
    name: 'getCurrentPrice',
    inputs: [
      { name: 'pair', type: 'address' },
      { name: 'sellToken0', type: 'bool' }
    ],
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view'
  },
  {
    type: 'event',
    name: 'StopOrderCreated',
    inputs: [
      { name: 'pair', type: 'address', indexed: true },
      { name: 'orderId', type: 'uint256', indexed: true },
      { name: 'sellToken0', type: 'bool', indexed: false },
      { name: 'tokenSell', type: 'address', indexed: false },
      { name: 'tokenBuy', type: 'address', indexed: false },
      { name: 'amount', type: 'uint256', indexed: false },
      { name: 'coefficient', type: 'uint256', indexed: false },
      { name: 'threshold', type: 'uint256', indexed: false },
      { name: 'orderType', type: 'uint8', indexed: false }
    ]
  },
  {
    type: 'event',
    name: 'StopOrderExecuted',
    inputs: [
      { name: 'pair', type: 'address', indexed: true },
      { name: 'orderId', type: 'uint256', indexed: true },
      { name: 'tokenSell', type: 'address', indexed: false },
      { name: 'tokenBuy', type: 'address', indexed: false },
      { name: 'amountIn', type: 'uint256', indexed: false },
      { name: 'amountOut', type: 'uint256', indexed: false }
    ]
  },
  {
    type: 'event',
    name: 'StopOrderCancelled',
    inputs: [{ name: 'orderId', type: 'uint256', indexed: true }]
  },
  {
    type: 'event',
    name: 'StopOrderPaused',
    inputs: [{ name: 'orderId', type: 'uint256', indexed: true }]
  },
  {
    type: 'event',
    name: 'StopOrderResumed',
    inputs: [{ name: 'orderId', type: 'uint256', indexed: true }]
  },
  {
    type: 'error',
    name: 'OrderNotActive',
    inputs: [{ name: 'orderId', type: 'uint256' }]
  },
  {
    type: 'error',
    name: 'PriceConditionNotMet',
    inputs: [{ name: 'orderId', type: 'uint256' }]
  },
  {
    type: 'error',
    name: 'InsufficientBalanceOrAllowance',
    inputs: [{ name: 'orderId', type: 'uint256' }]
  }
] as const;

// ============================================================================
// AAVE PROTECTION CONTRACT
// ============================================================================
export const AAVE_PROTECTION_ABI = [
  {
    type: 'constructor',
    inputs: [
      { name: '_owner', type: 'address' },
      { name: '_lendingPool', type: 'address' },
      { name: '_protocolDataProvider', type: 'address' },
      { name: '_addressesProvider', type: 'address' }
    ]
  },
  {
    type: 'function',
    name: 'createProtectionConfig',
    inputs: [
      { name: '_protectionType', type: 'uint8' },
      { name: '_healthFactorThreshold', type: 'uint256' },
      { name: '_targetHealthFactor', type: 'uint256' },
      { name: '_collateralAsset', type: 'address' },
      { name: '_debtAsset', type: 'address' },
      { name: '_preferDebtRepayment', type: 'bool' }
    ],
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'checkAndProtectPositions',
    inputs: [],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'cancelProtectionConfig',
    inputs: [{ name: 'configId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'pauseProtectionConfig',
    inputs: [{ name: 'configId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'resumeProtectionConfig',
    inputs: [{ name: 'configId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'getAllConfigs',
    inputs: [],
    outputs: [{ name: '', type: 'uint256[]' }],
    stateMutability: 'view'
  },
  {
    type: 'function',
    name: 'getActiveConfigs',
    inputs: [],
    outputs: [{ name: '', type: 'uint256[]' }],
    stateMutability: 'view'
  },
  {
    type: 'event',
    name: 'ProtectionConfigured',
    inputs: [
      { name: 'configId', type: 'uint256', indexed: true },
      { name: 'protectionType', type: 'uint8', indexed: false },
      { name: 'healthFactorThreshold', type: 'uint256', indexed: false },
      { name: 'targetHealthFactor', type: 'uint256', indexed: false },
      { name: 'collateralAsset', type: 'address', indexed: false },
      { name: 'debtAsset', type: 'address', indexed: false }
    ]
  },
  {
    type: 'event',
    name: 'ProtectionExecuted',
    inputs: [
      { name: 'configId', type: 'uint256', indexed: true },
      { name: 'actionType', type: 'string', indexed: false },
      { name: 'amount', type: 'uint256', indexed: false },
      { name: 'newHealthFactor', type: 'uint256', indexed: false }
    ]
  }
] as const;

// ============================================================================
// DCA CONTRACT
// ============================================================================
export const DCA_ABI = [
  {
    type: 'constructor',
    inputs: [
      { name: '_owner', type: 'address' },
      { name: '_router', type: 'address' }
    ]
  },
  {
    type: 'function',
    name: 'createDCAOrder',
    inputs: [
      { name: 'pair', type: 'address' },
      { name: 'tokenSpend', type: 'address' },
      { name: 'totalAmount', type: 'uint256' },
      { name: 'intervalDuration', type: 'uint256' },
      { name: 'totalIntervals', type: 'uint256' },
      { name: 'startTime', type: 'uint256' }
    ],
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'executeDCAInterval',
    inputs: [{ name: 'orderId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'cancelDCAOrder',
    inputs: [{ name: 'orderId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'pauseDCAOrder',
    inputs: [{ name: 'orderId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'resumeDCAOrder',
    inputs: [{ name: 'orderId', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'getAllOrders',
    inputs: [],
    outputs: [{ name: '', type: 'uint256[]' }],
    stateMutability: 'view'
  },
  {
    type: 'function',
    name: 'getExecutableOrders',
    inputs: [],
    outputs: [{ name: '', type: 'uint256[]' }],
    stateMutability: 'view'
  },
  {
    type: 'event',
    name: 'DCAOrderCreated',
    inputs: [
      { name: 'orderId', type: 'uint256', indexed: true },
      { name: 'pair', type: 'address', indexed: true },
      { name: 'tokenSpend', type: 'address', indexed: false },
      { name: 'tokenBuy', type: 'address', indexed: false },
      { name: 'totalAmount', type: 'uint256', indexed: false },
      { name: 'intervalAmount', type: 'uint256', indexed: false },
      { name: 'intervalDuration', type: 'uint256', indexed: false },
      { name: 'totalIntervals', type: 'uint256', indexed: false },
      { name: 'startTime', type: 'uint256', indexed: false }
    ]
  },
  {
    type: 'event',
    name: 'DCAIntervalExecuted',
    inputs: [
      { name: 'orderId', type: 'uint256', indexed: true },
      { name: 'intervalNumber', type: 'uint256', indexed: false },
      { name: 'amountSpent', type: 'uint256', indexed: false },
      { name: 'amountReceived', type: 'uint256', indexed: false }
    ]
  },
  {
    type: 'event',
    name: 'DCAOrderCompleted',
    inputs: [
      { name: 'orderId', type: 'uint256', indexed: true },
      { name: 'totalIntervals', type: 'uint256', indexed: false },
      { name: 'totalAmountSpent', type: 'uint256', indexed: false },
      { name: 'totalAmountReceived', type: 'uint256', indexed: false }
    ]
  }
] as const;

// ============================================================================
// RESCUABLE BASE CONTRACT
// ============================================================================
export const RESCUABLE_ABI = [
  {
    type: 'function',
    name: 'rescueETH',
    inputs: [{ name: 'amount', type: 'uint256' }],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'rescueAllETH',
    inputs: [],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'rescueERC20',
    inputs: [
      { name: 'token', type: 'address' },
      { name: 'amount', type: 'uint256' }
    ],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'function',
    name: 'rescueAllERC20',
    inputs: [{ name: 'token', type: 'address' }],
    outputs: [],
    stateMutability: 'nonpayable'
  },
  {
    type: 'event',
    name: 'ETHRescued',
    inputs: [
      { name: 'to', type: 'address', indexed: true },
      { name: 'amount', type: 'uint256', indexed: false }
    ]
  },
  {
    type: 'event',
    name: 'ERC20Rescued',
    inputs: [
      { name: 'token', type: 'address', indexed: true },
      { name: 'to', type: 'address', indexed: true },
      { name: 'amount', type: 'uint256', indexed: false }
    ]
  }
] as const;

// ============================================================================
// CONTRACT ADDRESSES (Sepolia Testnet)
// ============================================================================
// NOTE: Update these with your actual deployed contract addresses
export const CONTRACTS = {
  STOP_LOSS: {
    address: (process.env.NEXT_PUBLIC_STOP_LOSS_ADDRESS as Address) || 
             '0x0000000000000000000000000000000000000001',
    abi: STOP_LOSS_ABI,
  },
  AAVE_PROTECTION: {
    address: (process.env.NEXT_PUBLIC_AAVE_PROTECTION_ADDRESS as Address) || 
             '0x0000000000000000000000000000000000000002',
    abi: AAVE_PROTECTION_ABI,
  },
  DCA: {
    address: (process.env.NEXT_PUBLIC_DCA_ADDRESS as Address) || 
             '0x0000000000000000000000000000000000000003',
    abi: DCA_ABI,
  },
  RESCUABLE: {
    address: (process.env.NEXT_PUBLIC_RESCUABLE_ADDRESS as Address) || 
             '0x0000000000000000000000000000000000000004',
    abi: RESCUABLE_ABI,
  },
} as const;

// ============================================================================
// ENVIO-COMPATIBLE EXPORT
// Use this format to easily import into Envio config
// ============================================================================
export const ENVIO_CONTRACTS = {
  StopLoss: {
    address: CONTRACTS.STOP_LOSS.address,
    abi: STOP_LOSS_ABI,
    events: ['StopOrderCreated', 'StopOrderExecuted', 'StopOrderCancelled'],
  },
  AaveProtection: {
    address: CONTRACTS.AAVE_PROTECTION.address,
    abi: AAVE_PROTECTION_ABI,
    events: ['ProtectionConfigured', 'ProtectionExecuted'],
  },
  DCA: {
    address: CONTRACTS.DCA.address,
    abi: DCA_ABI,
    events: ['DCAOrderCreated', 'DCAIntervalExecuted', 'DCAOrderCompleted'],
  },
};

// Order status enums (matching Solidity)
export enum OrderStatus {
  Active = 0,
  Paused = 1,
  Cancelled = 2,
  Executed = 3,
  Failed = 4,
}

export enum OrderType {
  StopLoss = 0,
  TakeProfit = 1,
}

export enum ProtectionType {
  COLLATERAL_DEPOSIT = 0,
  DEBT_REPAYMENT = 1,
  BOTH = 2,
}

export enum ProtectionStatus {
  Active = 0,
  Paused = 1,
  Cancelled = 2,
}
