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
    label: 'Perfiles',
    icon: 'badge',
    route: 'manage-profiles',
    permissions: ['MANAGE_PROFILES']
  },
  {
    label: 'Usuarios',
    icon: 'group',
    route: 'manage-users',
    permissions: ['MANAGE_USERS']
  },
  {
    label: 'Niveles',
    icon: 'bar_chart',
    route: 'manage-levels',
    permissions: ['MANAGE_LEVELS']
  },
  {
    label: 'Ver tarjetas',
    icon: 'credit_card',
    route: 'view-cards',
    mobileLabel: 'Tarjetas',
    permissions: ['VIEW_CARDS']
  },
  {
    label: 'Recompensas',
    icon: 'redeem',
    route: 'manage-rewards',
    permissions: ['MANAGE_REWARDS']
  },
  {
    label: 'Sucursales',
    icon: 'store',
    route: 'manage-branches',
    permissions: ['MANAGE_BRANCHES']
  },
  {
    label: 'Recompensas Sucursal',
    icon: 'account_tree',
    route: 'manage-branch-rewards',
    mobileLabel: 'Recompensas',
    permissions: ['MANAGE_BRANCH_REWARDS']
  }
];