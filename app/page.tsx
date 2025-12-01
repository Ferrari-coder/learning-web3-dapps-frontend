"use client";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useBalance, useEnsName } from "wagmi";
import TokenCard, { TOKENS } from "@/components /TokenCard";

export default function Home() {
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({ address });
  const { data: ensName } = useEnsName({ address });

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-50 p-8 font-sans dark:bg-black">
      <ConnectButton
        label="Connect Wallet"
        accountStatus="address"
        chainStatus="icon"
        showBalance={true}
      />

      {/* Wallet Info (only shown when connected) */}
      {isConnected && (
        <div className="w-full max-w-2xl rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 text-xl font-bold">Wallet Info</h2>
          <p className="mb-2 text-sm">Address: {address}</p>
          {ensName && <p className="mb-2 text-sm">ENS: {ensName}</p>}
          <p className="text-sm">
            ETH Balance: {balance?.formatted} {balance?.symbol}
          </p>
        </div>
      )}

      {/* Token Cards - Maps through all tokens */}
      <div className="grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
        {TOKENS.map((token) => (
          <TokenCard
            key={token.address}
            tokenAddress={token.address}
            userAddress={address}
          />
        ))}
      </div>

      {/* Instructions */}
      {/* <div className="mt-4 max-w-2xl rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm dark:border-blue-900 dark:bg-blue-950">
        <p className="font-semibold">💡 Tip:</p>
        <p className="mt-1 text-gray-700 dark:text-gray-300">
          To add more tokens, just add them to the TOKENS array at the top of the code!
        </p>
      </div> */}
    </div>
  );
}

