"use client";

import { increment } from "@/app/redux/feature/counter/counterSlice";
import { useAppDispatch } from "@/redux/hooks";

export default function IncrementButton() {
  const dispatch = useAppDispatch();

  return (
    <button
      className="rounded-4xl border-2 border-black bg-blue-200 hover:bg-blue-300 p-8 text-4xl"
      onClick={() => dispatch(increment())}
      type="button"
    >
      +
    </button>
  );
}
