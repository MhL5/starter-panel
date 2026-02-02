"use client";

import {
  type PropsWithChildren,
  createContext,
  use,
  useCallback,
  useState,
} from "react";

import { WaitListDialog } from "./WaitListDialog";

type WaitListContextType = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

const WaitListContext = createContext<WaitListContextType | null>(null);

export function WaitListProvider({ children }: PropsWithChildren) {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <WaitListContext value={{ isOpen, open, close }}>
      <WaitListDialog isOpen={isOpen} onClose={close} />
      {children}
    </WaitListContext>
  );
}

export function useWaitList() {
  const ctx = use(WaitListContext);
  if (!ctx) throw new Error("useWaitList must be used within WaitListProvider");

  return ctx;
}
