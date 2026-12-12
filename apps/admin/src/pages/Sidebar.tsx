import { Separator } from '@/components/ui/separator';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppBreadcrumbs, getBreadcrumbMatches } from '@/features/Navbar/app-breadcrumbs';
import { AppSidebar } from '@/features/Navbar/app-sidebar';
import { useLanguage } from '@/hooks/use-language';
import type { AppMatch } from '@/router/types';
import { Outlet, useMatches } from 'react-router';

const Sidebar = () => {
  const { dir } = useLanguage();
  const matches = useMatches() as AppMatch[];
  const hideHeader = matches.some((match) => match.handle?.hideHeader);

  // Only routes that declare a `handle.breadcrumb` get the layout header.
  // Pages still rendering their own <BreadcrumbHeader /> have none, so they aren't doubled.
  const showHeader = !hideHeader && getBreadcrumbMatches(matches).length > 0;
  const sidebarDir = dir === 'rtl' ? 'right' : 'left';
  return (
    <div className='fixed inset-0 flex h-screen overflow-y-hidden'>
      <SidebarProvider dir={dir} defaultOpen={false}>
        <AppSidebar dir={dir} side={sidebarDir} />

        <SidebarInset>
          <main className='max-h-screen w-full overflow-y-auto'>
            {showHeader && (
              <header className='flex h-16 shrink-0 items-center gap-2'>
                <div className='flex items-center gap-2 px-4'>
                  <SidebarTrigger className='-ml-1' />
                  <Separator orientation='vertical' className='mr-2 data-[orientation=vertical]:h-4' />
                  <AppBreadcrumbs matches={matches} />
                </div>
              </header>
            )}
            <Outlet />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
};

export default Sidebar;
