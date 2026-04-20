"use client";

import { ProfileProvider } from "@/context/ProfileContext";
import { SessionProvider, useSession } from "@/context/SessionContext";
import PinLockScreen from "@/components/auth/PinLockScreen";
import AppShell from "@/components/layout/AppShell";

function VaultGuard({ children }: { children: React.ReactNode }) {
  const { isUnlocked } = useSession();

  if (!isUnlocked) {
    return <PinLockScreen />;
  }

  return <AppShell>{children}</AppShell>;
}

export default function VaultLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ProfileProvider>
        <VaultGuard>{children}</VaultGuard>
      </ProfileProvider>
    </SessionProvider>
  );
}
