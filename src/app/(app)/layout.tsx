import { AppSidebar } from '@/components/app-sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { MediaProvider } from '@/context/media-context';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <MediaProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>{children}</SidebarInset>
      </SidebarProvider>
    </MediaProvider>
  );
}
