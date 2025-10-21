import { 
  MdDashboard,
  MdPerson,
  MdAssignment,
  MdDescription,
  MdEmail,
  MdTask,
  MdBusinessCenter,
  MdAttachMoney,
  MdSettings,
  MdList,
  MdTimeline,
  MdHelp,
  MdFolderShared,
  MdInsertDriveFile,
  MdAssignmentTurnedIn
} from 'react-icons/md';

// Define types
export type NavItem = {
  title: string;
  path: string;
  icon: React.ReactNode;
  info?: React.ReactNode;
  desc?: string;
  children?: NavItem[];
  role?: 'admin' | 'user' | 'all'; // Who can see this nav item
};

// Admin Navigation Items
export const adminNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    path: '/admin/dashboard',
    icon: <MdDashboard size={22} />,
    role: 'admin',
  },
  {
    title: 'Users Management',
    path: '/admin/users',
    icon: <MdPerson size={22} />,
    role: 'admin',
  },
 
  // {
  //   title: 'Forms',
  //   path: '/admin/forms',
  //   icon: <MdDescription size={22} />,
  //   role: 'admin',
  //   children: [
  //     {
  //       title: 'Form Templates',
  //       path: '/admin/forms/templates',
  //       icon: <MdInsertDriveFile size={20} />,
  //     },
  //     {
  //       title: 'Assign Forms',
  //       path: '/admin/forms/assign',
  //       icon: <MdAssignmentTurnedIn size={20} />,
  //     },
  //     {
  //       title: 'Form Submissions',
  //       path: '/admin/forms/submissions',
  //       icon: <MdDescription size={20} />,
  //     },
  //   ],
  // },
  {
    title: 'Documents',
    path: '/admin/documents',
    icon: <MdFolderShared size={22} />,
    role: 'admin',
  },
  {
    title: 'Tasks',
    path: '/admin/tasks',
    icon: <MdTask size={22} />,
    role: 'admin',
  },

  {
    title: 'Business Center',
    path: '/admin/business-center',
    icon: <MdTask size={22} />,
    role: 'admin',
  },
  
 
  {
    title: 'Settings',
    path: '/admin/settings',
    icon: <MdSettings size={22} />,
    role: 'admin',
  }
];

// User Navigation Items (for both Buyer and Seller roles)
export const userNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    path: '/user/dashboard',
    icon: <MdDashboard size={22} />,
    role: 'user',
  },
];

// Combined navigation - use this for rendering based on role
export const navData: NavItem[] = [
  ...adminNavItems,
  ...userNavItems
];

// Function to filter navigation items based on user role
export const getNavItemsByRole = (role: string) => {
  console.log('Role:', role);
  console.log('Available roles:', ['SUPERADMIN', 'ADMIN', 'STAFF', 'CLIENT']);

  return adminNavItems
  
  // if (role === 'SUPERADMIN' || role === 'ADMIN' || role === 'STAFF') {
  //   console.log('Returning admin nav items:', adminNavItems);
  //   return adminNavItems;
  // } else {
  //   console.log('Returning user nav items:', userNavItems);
  //   return userNavItems;
  // }
};