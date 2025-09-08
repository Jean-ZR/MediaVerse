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
  Clapperboard,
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
  SidebarGroupLabel,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { ThemeToggle } from './theme-toggle';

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
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Clapperboard className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-bold font-headline">MediaVerse</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2">
            <Settings />
            <span>Settings</span>
          </SidebarGroupLabel>
          <ThemeToggle />
        </SidebarGroup>
      </SidebarFooter>
    </Sidebar>
  );
}
