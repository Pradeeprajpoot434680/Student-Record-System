"use client";

import { useEffect, useState } from "react";
import { AppSidebar } from "./app-sidebar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import Navbar from "./Navbar";
import { Toaster } from "sonner";

export default function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<string>("");

  useEffect(() => {
    const r = localStorage.getItem("role") || "ADMIN";
    setRole(r);
  }, []);

  return (
    <div className="flex h-full w-full">
      <AppSidebar role={role} />

      <div className="flex flex-col w-full h-full">
        <div className="flex flex-row items-center justify-between w-full">
          <SidebarTrigger />
          <Navbar />
        </div>

        <div className="flex-1 overflow-auto p-5">
          {children}
          <Toaster />
        </div>
      </div>
    </div>
  );
}
