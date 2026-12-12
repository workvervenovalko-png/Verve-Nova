"use client";

import React, { createContext, useContext, useState } from "react";

interface AmbientContextType {
  focusMode: boolean;
  toggleFocusMode: () => void;
}

const AmbientContext = createContext<AmbientContextType>({
  focusMode: false,
  toggleFocusMode: () => {},
});

export function AmbientProvider({ children }: { children: React.ReactNode }) {
  const [focusMode, setFocusMode] = useState(false);

  const toggleFocusMode = () => setFocusMode((prev) => !prev);

  return (
    <AmbientContext.Provider value={{ focusMode, toggleFocusMode }}>
      {children}
    </AmbientContext.Provider>
  );
}

export function useAmbient() {
  return useContext(AmbientContext);
}
