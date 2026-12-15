// Keeps the visitor's birth info across pages for this browser tab (sessionStorage).
// When accounts and a database arrive, swap the storage calls here; pages stay unchanged.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import type { BirthInfo } from "@/types/saju";
import { EMPTY_BIRTH_INFO, normalizeBirthInfo } from "./birth-form";

const STORAGE_KEY = "moonlit-library:birth-info";

interface BirthStore {
  info: BirthInfo;
  /** False until the saved value has been read in the browser. */
  ready: boolean;
  update: (patch: Partial<BirthInfo>) => void;
  reset: () => void;
}

const BirthContext = createContext<BirthStore | null>(null);

function readSaved(): BirthInfo | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;
    return normalizeBirthInfo({ ...EMPTY_BIRTH_INFO, ...(parsed as Partial<BirthInfo>) });
  } catch {
    return null;
  }
}

export function BirthInfoProvider({ children }: { children: ReactNode }) {
  const [info, setInfo] = useState<BirthInfo>(EMPTY_BIRTH_INFO);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = readSaved();
    if (saved) setInfo(saved);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(info));
    } catch {
      // Storage can be unavailable (private mode); the form still works for this page.
    }
  }, [info, ready]);

  const update = useCallback((patch: Partial<BirthInfo>) => {
    setInfo((current) => normalizeBirthInfo({ ...current, ...patch }));
  }, []);

  const reset = useCallback(() => setInfo(EMPTY_BIRTH_INFO), []);

  const value = useMemo(() => ({ info, ready, update, reset }), [info, ready, update, reset]);

  return <BirthContext.Provider value={value}>{children}</BirthContext.Provider>;
}

export function useBirthInfo(): BirthStore {
  const store = useContext(BirthContext);
  if (!store) throw new Error("useBirthInfo must be used inside BirthInfoProvider");
  return store;
}
