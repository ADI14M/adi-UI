"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

interface SessionContextType {
  isUnlocked: boolean;
  unlock: (token: string) => void;
  lock: () => void;
  timeRemaining: number;
}

const SessionContext = createContext<SessionContextType | null>(null);

const SESSION_KEY = "vault_session";
const SESSION_DURATION = 2 * 60 * 60 * 1000; // 2 hours

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);

  useEffect(() => {
    const stored = sessionStorage.getItem(SESSION_KEY);
    if (stored) {
      const { token, expiresAt } = JSON.parse(stored);
      if (token && new Date(expiresAt) > new Date()) {
        setIsUnlocked(true);
        setTimeRemaining(new Date(expiresAt).getTime() - Date.now());
      } else {
        sessionStorage.removeItem(SESSION_KEY);
      }
    }
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;
    const interval = setInterval(() => {
      const stored = sessionStorage.getItem(SESSION_KEY);
      if (stored) {
        const { expiresAt } = JSON.parse(stored);
        const remaining = new Date(expiresAt).getTime() - Date.now();
        if (remaining <= 0) {
          lock();
        } else {
          setTimeRemaining(remaining);
        }
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isUnlocked]);

  const unlock = useCallback((token: string) => {
    const expiresAt = new Date(Date.now() + SESSION_DURATION).toISOString();
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ token, expiresAt }));
    setIsUnlocked(true);
    setTimeRemaining(SESSION_DURATION);
  }, []);

  const lock = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    setIsUnlocked(false);
    setTimeRemaining(0);
  }, []);

  return (
    <SessionContext.Provider value={{ isUnlocked, unlock, lock, timeRemaining }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used within SessionProvider");
  return ctx;
}
