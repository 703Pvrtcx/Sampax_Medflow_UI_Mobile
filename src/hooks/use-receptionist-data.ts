import { useSyncExternalStore } from "react";

import {
  readReceptionistSnapshot,
  subscribeToReceptionistStore,
} from "@/data/receptionist-store";

export function useReceptionistData() {
  return useSyncExternalStore(
    subscribeToReceptionistStore,
    readReceptionistSnapshot,
    readReceptionistSnapshot,
  );
}
