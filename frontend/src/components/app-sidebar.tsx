"use client"
import { Home, Hammer, ShieldCheck, History, LogOut, Settings, ChevronRight, User } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Hammer, label: "Forge", href: "/forge" },
  { icon: ShieldCheck, label: "Vault", href: "/vault" },
  { icon: History, label: "History", href: "/history" },
]

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon" className="glass border-r border-white/5">
      <SidebarHeader className="h-16 flex items-center justify-center border-b border-white/5">
        <div className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center">
          <div className="size-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center shadow-[0_0_15px_rgba(0,245,255,0.2)]">
            <span className="text-primary font-bold text-lg leading-none">A</span>
          </div>
          <span className="font-heading text-xl font-bold tracking-tight text-primary group-data-[collapsible=icon]:hidden">
            Aura
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent className="py-6">
        <SidebarGroup>
          <SidebarGroupLabel className="text-white/40 uppercase tracking-widest text-[10px] font-bold px-4 mb-2 group-data-[collapsible=icon]:hidden">
            Intent Engine
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.label}
                    className="hover:bg-primary/10 hover:text-primary transition-colors h-11 px-4"
                  >
                    <a href={item.href} className="flex items-center gap-3 w-full">
                      <item.icon className="size-5 shrink-0" />
                      <span className="font-medium group-data-[collapsible=icon]:hidden">{item.label}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-white/5">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg" className="w-full hover:bg-white/5 transition-colors p-2">
              <Avatar className="size-8 border border-white/10">
                <AvatarImage src="/diverse-user-avatars.png" />
                <AvatarFallback className="bg-primary/10 text-primary">JD</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start text-xs group-data-[collapsible=icon]:hidden overflow-hidden">
                <span className="font-bold text-white truncate w-full">0x71C...4f9c</span>
                <span className="text-white/40 truncate w-full">Smart Account</span>
              </div>
              <ChevronRight className="size-4 text-white/20 ml-auto group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="right" align="end" className="glass w-56 border-white/10 p-2">
            <DropdownMenuItem className="hover:bg-white/5 focus:bg-white/5 text-white/70 cursor-pointer gap-2 py-2">
              <User className="size-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="hover:bg-white/5 focus:bg-white/5 text-white/70 cursor-pointer gap-2 py-2">
              <Settings className="size-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <div className="h-px bg-white/5 my-2" />
            <DropdownMenuItem className="hover:bg-white/5 focus:bg-white/5 text-error cursor-pointer gap-2 py-2">
              <LogOut className="size-4" />
              <span>Disconnect</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
