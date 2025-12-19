"use client";

import {
  Home,
  Inbox,
  Calendar,
  Search,
  Settings,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

// =======================
// MENU CONFIG
// =======================
export function AppSidebar({ role }: { role: string }) {

  const commonItems = [
    { title: "Home", url: "/", icon: Home },
  ];

  const adminItems = [
    { title: "Students", url: "/students", icon: Inbox },
    { title: "Faculties", url: "/faculties", icon: Calendar },
    { title: "Add Faculties", url: "/faculty/add", icon: Calendar },
    { title: "Add Student", url: "/student/add", icon: Search },
    { title: "Get All Enrolls", url: "/enrollments", icon: Settings },
    { title: "All Course", url: "/courses", icon: Settings },
  ];

  const facultyItems = [
    { title: "Students", url: "/students", icon: Inbox },
    { title: "Lectures", url: "/lectures", icon: Calendar },
     { title: "All Course", url: "/courses", icon: Settings },
  ];

  const items = role === "Admin" ? [...commonItems, ...adminItems] : [...commonItems, ...facultyItems];

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
