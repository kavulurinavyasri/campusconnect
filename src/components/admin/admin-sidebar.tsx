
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
  Shield,
  LayoutDashboard,
  Newspaper,
  Box,
  Utensils,
  LogOut,
} from "lucide-react";

const menuItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/dashboard/notices", label: "Manage Notices", icon: Newspaper },
  { href: "/admin/dashboard/lost-and-found", label: "Manage L&F", icon: Box },
  { href: "/admin/dashboard/canteen", label: "Manage Canteen", icon: Utensils },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Shield className="h-5 w-5" />
            </div>
            <span className="text-lg font-headline font-semibold">
              Admin Panel
            </span>
          </div>
        </SidebarHeader>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                href={item.href}
                asChild
                isActive={pathname.startsWith(item.href) && (item.href !== '/admin/dashboard' || pathname === '/admin/dashboard')}
                tooltip={item.label}
                disabled={item.disabled}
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
            <AvatarImage src="https://placehold.co/40x40.png" alt="Admin Avatar" data-ai-hint="admin user" />
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
          <div className="flex flex-col text-sm">
            <span className="font-semibold text-foreground">Admin User</span>
            <span className="text-muted-foreground">System Administrator</span>
          </div>
        </div>
         <SidebarMenu>
          <SidebarMenuItem>
             <SidebarMenuButton
                href="/admin/login"
                asChild
                tooltip="Logout"
              >
                <a href="/admin/login">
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
