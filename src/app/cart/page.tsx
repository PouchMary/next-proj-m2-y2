"use client";

import Link from "next/link";
import { useAppSelector } from "@/redux/hooks";

export default function CartPage() {
  const amount = useAppSelector((state) => state.counter.amount);

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4">
      <h1 className="text-5xl">Total of amount: {amount}</h1>
      <Link className="underline" href="/counter">
        Back to counter
      </Link>
    </main>
  );
}
