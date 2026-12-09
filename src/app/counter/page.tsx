import AmountDisplay from "@/components/counter/AmountDisplay";
import DecrementButton from "@/components/counter/DecrementButton";
import IncrementButton from "@/components/counter/IncrementButton";
import Link from "next/link";

export default function CounterPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8">
      <div className="mx-auto flex items-center gap-4">
        <IncrementButton />
        <AmountDisplay />
        <DecrementButton />
      </div>
      <Link className="underline" href="/cart">
        Cart
      </Link>
    </main>
  );
}
