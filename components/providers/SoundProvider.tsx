"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { initSound, isSoundEnabled, play, setSoundEnabled } from "@/lib/sound";

type SoundCtx = {
  enabled: boolean;
  toggle: () => void;
  play: typeof play;
};

const Ctx = createContext<SoundCtx>({
  enabled: false,
  toggle: () => {},
  play: () => {},
});

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    initSound();
    setEnabled(isSoundEnabled());
  }, []);

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      return next;
    });
  }, []);

  return <Ctx.Provider value={{ enabled, toggle, play }}>{children}</Ctx.Provider>;
}

export function useSound() {
  return useContext(Ctx);
}
