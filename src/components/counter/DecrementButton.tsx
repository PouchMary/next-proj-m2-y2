"use client";

import { decrement } from "@/app/redux/feature/counter/counterSlice";
import { useAppDispatch } from "@/redux/hooks";

export default function DecrementButton() {
  const dispatch = useAppDispatch();

  return (
    <button
      className="rounded-4xl border-2 border-black bg-red-200 p-8 text-4xl hover:bg-red-300"
      onClick={() => dispatch(decrement())}
      type="button"
    >
      -
    </button>
  );
}
