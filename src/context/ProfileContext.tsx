"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import type { Profile } from "@/types";
import { PROFILES } from "@/lib/mock-data";

interface ProfileContextType {
  currentProfile: Profile;
  profiles: Profile[];
  switchProfile: (slug: string) => void;
}

const ProfileContext = createContext<ProfileContextType | null>(null);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [currentProfile, setCurrentProfile] = useState<Profile>(PROFILES[0]);

  const switchProfile = useCallback((slug: string) => {
    const profile = PROFILES.find((p) => p.slug === slug);
    if (profile) setCurrentProfile(profile);
  }, []);

  return (
    <ProfileContext.Provider value={{ currentProfile, profiles: PROFILES, switchProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used within ProfileProvider");
  return ctx;
}
