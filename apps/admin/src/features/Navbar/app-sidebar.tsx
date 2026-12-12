import * as React from 'react';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '@/components/ui/sidebar';
import { useLanguage } from '@/hooks/use-language';
import { Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NavUser } from './nav-footer';
import { NavBarHeader } from './nav-header';
import { NavMain } from './nav-main';

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { language: currentLang, changeLanguage } = useLanguage();
  const nextLang = currentLang === 'en' ? 'ar' : 'en';
  const { t } = useTranslation('sidebar');
  const switchLabel = t('language.switchTo', { language: nextLang.toUpperCase() });
  console.log('next lang =0', nextLang);
  return (
    <Sidebar collapsible='icon' {...props}>
      <SidebarHeader>
        <NavBarHeader />
      </SidebarHeader>

      <SidebarContent>
        <NavMain />
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={switchLabel}
              aria-label={switchLabel}
              onClick={() => void changeLanguage(nextLang)}
            >
              <Languages />
              <span>{t('language.current', { language: currentLang.toUpperCase() })}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <NavUser />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
