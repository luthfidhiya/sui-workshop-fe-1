"use client";
import Balance from "@/components/balance";
import Escrow from "@/components/transaction/escraw";
import Faucet from "@/components/transaction/faucet";
import ListMyEscrow from "@/components/listMyEscrow";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WalletConnection } from "@/components/wallletConnection";

export default function Page() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-4xl font-bold">
          Workshop SUI - Frontend
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <span>Start Here!</span>
        <WalletConnection />
        <Balance />
        <Faucet />
        <Escrow />
        <ListMyEscrow />
      </CardContent>
    </Card>
  );
}
