import type { LucideIcon } from 'lucide-react';

export type MenuItem = {
  label: string;
  path: string;
};

export type MenuTopItem = MenuItem & {
  Icon: LucideIcon;
  sub?: MenuItem[];
};

export type TopMenu = MenuTopItem[];