"use client";

import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Compass,
  Home,
  Box,
  Utensils,
  Calendar,
  Map,
  LogOut,
} from "lucide-react";

const menuItems = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/dashboard/lost-and-found", label: "Lost & Found", icon: Box },
  { href: "/dashboard/canteen", label: "Canteen", icon: Utensils },
  { href: "/dashboard/events", label: "Events", icon: Calendar },
  { href: "/dashboard/map", label: "Campus Map", icon: Map },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Compass className="h-5 w-5" />
            </div>
            <span className="text-lg font-headline font-semibold">
              CampusConnect
            </span>
          </div>
        </SidebarHeader>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                href={item.href}
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <a href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarSeparator />
        <div className="flex items-center gap-3 p-2">
          <Avatar>
            <AvatarImage src="https://placehold.co/40x40.png" alt="User Avatar" data-ai-hint="student portrait" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col text-sm">
            <span className="font-semibold text-foreground">John Doe</span>
            <span className="text-muted-foreground">23K61A05B2</span>
          </div>
        </div>
         <SidebarMenu>
          <SidebarMenuItem>
             <SidebarMenuButton
                href="/"
                asChild
                tooltip="Logout"
              >
                <a href="/">
                  <LogOut />
                  <span>Logout</span>
                </a>
              </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
