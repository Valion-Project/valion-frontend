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
  },
  {
    label: 'Eventos',
    icon: 'assignment',
    route: 'events-operator',
    permissions: ['EVENTS_OPERATOR']
  },
  {
    label: 'Onboarding',
    icon: 'qr_code_2',
    route: 'onboarding-session',
    //TODO ponerle sus respectivos permisos
    //permissions: ['EVENTS_OPERATOR']
  }
];