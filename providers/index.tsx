import { ReactNode } from "react";
import StateProvider from "./state-provider";
export default function Providers({ children }: { children: ReactNode }) {
  return <StateProvider>{children}</StateProvider>;
}
