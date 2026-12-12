"use client";
import { Provider } from "react-redux";
import { ReactNode } from "react";
import { persistor, store } from "@/store";
import { PersistGate } from "redux-persist/integration/react";

interface IReduxProviderProps {
  children: ReactNode;
}

function StateProvider({ children }: IReduxProviderProps) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}

export default StateProvider;
