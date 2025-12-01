'use client';
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useBalance, useEnsName } from "wagmi";

export default function Home() {
  //shows wallet address and connection status
  const { address, isConnected } = useAccount();
  //to get the user balance from the conected wallet
  const { data: balance } = useBalance({ address });
  const { data: ensName } = useEnsName({ address });

  console.log(balance)
  console.log(ensName)

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-zinc-50 font-sans dark:bg-black">
      <ConnectButton
        label="Connect Wallet"
        accountStatus="address"
        chainStatus="icon"
        showBalance={true}
      />

      {isConnected && (
        <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 text-xl font-bold">Wallet Info</h2>
          <p className="mb-2">Address: {address}</p>
          {ensName && <p className="mb-2">ENS: {ensName}</p>}
          <p>Balance: {balance?.formatted} {balance?.symbol}</p>
        </div>
      )}
    </div>
  );
}