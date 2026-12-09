import { configureStore } from "@reduxjs/toolkit";
import { counterSlice } from "@/app/redux/feature/counter/counterSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      [counterSlice.reducerPath]: counterSlice.reducer,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
