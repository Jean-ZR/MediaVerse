"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Folder,
  LayoutDashboard,
  Music,
  Settings,
  Sparkles,
  Video,
  Play,
  Search
} from 'lucide-react';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { ThemeToggle } from './theme-toggle';
import { Input } from './ui/input';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/videos', label: 'Videos', icon: Video },
  { href: '/audio', label: 'Audio', icon: Music },
  { href: '/directories', label: 'Directories', icon: Folder },
  { href: '/smart-playlists', label: 'Smart Playlists', icon: Sparkles },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-3 p-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
              <Play className="w-5 h-5 text-primary-foreground" />
          </div>
          <h1 className="text-xl font-bold font-headline">MediaVerse</h1>
        </div>
        <div className="px-2">
            <div className="relative bg-muted/50 rounded-xl">
                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                 <Input
                    type="text"
                    placeholder="Search media..."
                    className="w-full pl-10 pr-4 py-3 bg-transparent placeholder-muted-foreground outline-none rounded-xl border-0 focus-visible:ring-1 focus-visible:ring-ring"
                 />
            </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={{ children: item.label, side:'right', align:'center' }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl mb-1 transition-all duration-200 ${
                pathname.startsWith(item.href)
                  ? `bg-gradient-to-r from-primary to-accent text-white shadow-lg`
                  : `text-sidebar-foreground hover:bg-sidebar-accent hover:scale-105`
              }`}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarSeparator />
        <SidebarGroup>
          <ThemeToggle />
           <SidebarMenuButton asChild className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 text-sidebar-foreground hover:bg-sidebar-accent hover:scale-105">
                <Link href="/settings">
                    <Settings />
                    <span>Settings</span>
                </Link>
            </SidebarMenuButton>
        </SidebarGroup>
      </SidebarFooter>
    </Sidebar>
  );
}
