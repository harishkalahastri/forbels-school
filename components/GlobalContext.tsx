'use client'
import React, { createContext, useContext, useState } from 'react'

interface GlobalState {
  isAdmissionOpen: boolean;
  setIsAdmissionOpen: (open: boolean) => void;
  isVisitOpen: boolean;
  setIsVisitOpen: (open: boolean) => void;
}

const GlobalStateContext = createContext<GlobalState | undefined>(undefined);

export function GlobalStateProvider({ children }: { children: React.ReactNode }) {
  const [isAdmissionOpen, setIsAdmissionOpen] = useState(false);
  const [isVisitOpen, setIsVisitOpen] = useState(false);

  return (
    <GlobalStateContext.Provider value={{
      isAdmissionOpen,
      setIsAdmissionOpen,
      isVisitOpen,
      setIsVisitOpen
    }}>
      {children}
    </GlobalStateContext.Provider>
  )
}

export function useGlobalState() {
  const context = useContext(GlobalStateContext);
  if (!context) {
    throw new Error('useGlobalState must be used within a GlobalStateProvider');
  }
  return context;
}
