export interface SidebarItem {
  label: string;
  icon: string;
  route: string;
  mobileLabel?: string;
  permissions?: string[];
}

export const SIDEBAR_ITEMS: SidebarItem[] = [
  {
    label: 'Perfil',
    icon: 'person',
    route: 'profile'
  }
];