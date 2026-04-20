"use client";

import Sidebar from "./Sidebar";
import TopNav from "./TopNav";
import PageTransition from "@/components/ui/PageTransition";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background bg-pattern">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNav />
        <main className="flex-1 px-4 lg:px-8 py-6">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
      </div>
    </div>
  );
}
