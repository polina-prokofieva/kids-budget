import { Settings, User } from 'lucide-react';

import type { TopMenu } from './_types';

export const TOP_MENU: TopMenu = [
  {
    label: 'Profile',
    path: '/profile',
    Icon: User,
  },
  {
    label: 'Settings',
    path: '/settings',
    Icon: Settings,
  }
] as const;
