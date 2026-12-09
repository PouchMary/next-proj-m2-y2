"use client";

import { useAppSelector } from "@/redux/hooks";

export default function AmountDisplay() {
  const amount = useAppSelector((state) => state.counter.amount);

  return <h1 className="text-8xl">{amount}</h1>;
}
