"use client"

import type * as React from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { SmartStatusBar } from "@/components/smart-status-bar"

export function GlobalLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background selection:bg-primary/30 selection:text-primary">
        <AppSidebar />
        <SidebarInset className="flex flex-col bg-transparent">
          <SmartStatusBar />
          <main className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-10">
            <div className="max-w-7xl mx-auto space-y-10">{children}</div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
