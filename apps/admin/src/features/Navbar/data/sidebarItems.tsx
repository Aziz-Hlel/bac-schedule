import type { ParseKeys } from 'i18next';
import { BellRing, DoorOpen, LayoutDashboard, Package, Settings2, ShieldUser, UsersRound } from 'lucide-react';

export type NavRoute = {
  /** Key in the `sidebar` namespace. */
  title: ParseKeys<'sidebar'>;
  url: string;
  icon: React.ElementType;
  isActive: boolean;
  items?: Omit<NavRoute, 'items' | 'icon'>[];
};

const navRoutes: NavRoute[] = [
  {
    title: 'nav.dashboard',
    url: '/dashboard',
    icon: LayoutDashboard,
    isActive: true,
    items: [
      {
        title: 'nav.overview',
        url: '/dashboard/overview',
        isActive: true,
      },
      {
        title: 'nav.stats',
        url: '/dashboard/stats',
        isActive: false,
      },
    ],
  },
  {
    title: 'nav.users',
    url: '/users',
    icon: ShieldUser,
    isActive: true,
  },
  {
    title: 'nav.teachers',
    url: '/teachers',
    icon: UsersRound,
    isActive: true,
  },
  {
    title: 'nav.classroom',
    url: '/classrooms',
    icon: DoorOpen,
    isActive: true,
  },
  {
    title: 'nav.products',
    url: '/products',
    icon: Package,
    isActive: true,
  },
  {
    title: 'nav.notification',
    url: '/notification',
    icon: BellRing,
    isActive: true,
  },
  {
    title: 'nav.products2',
    url: '/products2',
    icon: Package,
    isActive: true,
  },
  {
    title: 'nav.settings',
    url: '/settings',
    icon: Settings2,
    isActive: true,
    items: [
      {
        title: 'nav.profile',
        url: '/settings/profile',
        isActive: true,
      },
      {
        title: 'nav.systemSettings',
        url: '/system-settings',
        isActive: true,
      },
    ],
  },
];

export default navRoutes;
