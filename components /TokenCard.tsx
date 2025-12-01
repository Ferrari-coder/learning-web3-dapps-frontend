"use client";
import { useReadContract } from "wagmi";
import { formatUnits } from "viem";

// ============ ERC-20 TOKEN ABI ============
// Reusable ABI for any ERC-20 token
const ERC20_ABI = [
  {
    name: "name",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "string" }],
  },
  {
    name: "symbol",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "string" }],
  },
  {
    name: "decimals",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint8" }],
  },
  {
    name: "totalSupply",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
  {
    name: "balanceOf",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "account", type: "address" }],
    outputs: [{ type: "uint256" }],
  },
] as const;

// ============ TOKEN LIST ============
// Add more tokens here easily
export const TOKENS = [
  {
    name: "USDC",
    address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
  },
  {
    name: "DAI",
    address: "0x6B175474E89094C44Da98b954EedeAC495271d0F",
  },
  // Add more tokens here:
  {
    name: "USDT",
    address: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
  },
] as const;

// ============ REUSABLE TOKEN COMPONENT ============
function TokenCard({ tokenAddress, userAddress }: { tokenAddress: string; userAddress?: string }) {
  // Read token info
  const { data: name } = useReadContract({
    address: tokenAddress as `0x${string}`,
    abi: ERC20_ABI,
    functionName: "name",
  });

  const { data: symbol } = useReadContract({
    address: tokenAddress as `0x${string}`,
    abi: ERC20_ABI,
    functionName: "symbol",
  });

  const { data: decimals } = useReadContract({
    address: tokenAddress as `0x${string}`,
    abi: ERC20_ABI,
    functionName: "decimals",
  });

  const { data: totalSupply, isLoading: loadingSupply } = useReadContract({
    address: tokenAddress as `0x${string}`,
    abi: ERC20_ABI,
    functionName: "totalSupply",
  });

  // Read user balance (only if connected)
  const { data: balance, isLoading: loadingBalance } = useReadContract({
    address: tokenAddress as `0x${string}`,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: userAddress ? [userAddress as `0x${string}`] : undefined,
    query: { enabled: !!userAddress },
  });

  // Format numbers
  const formattedSupply = totalSupply && decimals 
    ? formatUnits(totalSupply, decimals) 
    : "0";
    
  const formattedBalance = balance && decimals 
    ? formatUnits(balance, decimals) 
    : "0";

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <h3 className="mb-4 text-lg font-bold">{symbol || "Loading..."}</h3>
      
      {/* Token Info */}
      <div className="space-y-2 text-sm">
        <p>
          <span className="font-semibold">Name:</span> {name || "Loading..."}
        </p>
        <p>
          <span className="font-semibold">Symbol:</span> {symbol || "Loading..."}
        </p>
        <p>
          <span className="font-semibold">Decimals:</span> {decimals?.toString() || "Loading..."}
        </p>
        <p className="text-xs text-gray-600 break-all">
          Contract: {tokenAddress.slice(0, 6)}...{tokenAddress.slice(-4)}
        </p>
      </div>

      {/* Total Supply */}
      <div className="mt-4 border-t pt-4">
        <p className="mb-1 text-sm font-semibold">Total Supply</p>
        {loadingSupply ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : (
          <p className="text-lg">
            {parseFloat(formattedSupply).toLocaleString()} {symbol}
          </p>
        )}
      </div>

      {/* User Balance (only shown if wallet connected) */}
      {userAddress && (
        <div className="mt-4 border-t pt-4">
          <p className="mb-1 text-sm font-semibold">Your Balance</p>
          {loadingBalance ? (
            <p className="text-sm text-gray-500">Loading...</p>
          ) : (
            <p className="text-lg">
              {parseFloat(formattedBalance).toLocaleString()} {symbol}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
export default TokenCard;