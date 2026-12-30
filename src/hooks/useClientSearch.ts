import { useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";

const subscribe = () => () => {};
// Static HTML is generated without query parameters. Read them after hydration.
export function useClientSearch() {
  const { search } = useLocation();
  return useSyncExternalStore(subscribe, () => search, () => "");
}
