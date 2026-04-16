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
    permissions: ['ONBOARDING_CLIENT']
  },
  {
    label: 'Buscar Cliente',
    icon: 'person_search',
    route: 'search-client',
    permissions: ['SEARCH_CLIENT']
  }
];