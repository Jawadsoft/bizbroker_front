import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';

import { useEffect, useState } from 'react';
import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import ListItem from '@mui/material/ListItem';
import { useTheme } from '@mui/material/styles';
import ForumIcon from '@mui/icons-material/Forum';
import { Button, Collapse, List } from '@mui/material';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import ListItemButton from '@mui/material/ListItemButton';
import Drawer, { drawerClasses } from '@mui/material/Drawer';

import { usePathname } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { Logo } from 'src/components/logo';
import { Scrollbar } from 'src/components/scrollbar';

import { NavUpgrade } from '../components/nav-upgrade';
// import { WorkspacesPopover } from '../components/workspaces-popover';

import type { NavItem } from '../nav-config-dashboard';
import type { WorkspacesPopoverProps } from '../components/workspaces-popover';

// ----------------------------------------------------------------------

// Healthcare Biz Brokers color palette
const COLORS = {
  primary: '#305464', // Primary color (buttons, highlights)
  secondary: '#4D4D4D', // Secondary color (subtle accents)
  sidebarBg: 'rgba(48, 84, 100, 0.1)', // Sidebar background
  cardBg: 'rgb(225, 228, 232)', // Main dashboard content card
  buttonHover: '#2C3E50', // Primary button hover
  typography: '#1A1A1A', // Typography color
  activeItem: 'rgba(48, 84, 100, 0.2)', // Active item background
  hoverItem: 'rgba(48, 84, 100, 0.1)', // Hover state for items
};

export type NavContentProps = {
  data: NavItem[];
  slots?: {
    topArea?: React.ReactNode;
    bottomArea?: React.ReactNode;
  };
  workspaces: WorkspacesPopoverProps['data'];
  sx?: SxProps<Theme>;
};

export function NavDesktop({
  sx,
  data,
  slots,
  workspaces,
  layoutQuery,
}: NavContentProps & { layoutQuery: Breakpoint }) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        pt: 2.5,
        px: 2.5,
        top: 0,
        left: 0,
        height: 1,
        display: 'none',
        position: 'fixed',
        flexDirection: 'column',
        zIndex: 'var(--layout-nav-zIndex)',
        width: 'var(--layout-nav-vertical-width)',
        borderRight: `1px solid ${varAlpha(theme.vars.palette.grey['500'], 0.12)}`,
        background: COLORS.sidebarBg, // Updated sidebar background
        [theme.breakpoints.up(layoutQuery)]: {
          display: 'flex',
        },
        ...sx,
      }}
    >
      <NavContent data={data} slots={slots} workspaces={workspaces} />
    </Box>
  );
}

// ----------------------------------------------------------------------

export function NavMobile({
  sx,
  data,
  open,
  slots,
  onClose,
  workspaces,
}: NavContentProps & { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  useEffect(() => {
    if (open) {
      onClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      sx={{
        [`& .${drawerClasses.paper}`]: {
          pt: 2.5,
          px: 2.5,
          overflow: 'unset',
          width: 'var(--layout-nav-mobile-width)',
          background: COLORS.sidebarBg, // Updated drawer background
          ...sx,
        },
      }}
    >
      <NavContent data={data} slots={slots} workspaces={workspaces} />
    </Drawer>
  );
}

// ----------------------------------------------------------------------

export function NavContent({ data, slots, workspaces, sx }: NavContentProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState<Record<string, boolean>>({});

  // Toggle expand/collapse state for an item
  const handleToggle = (title: string): void => {
    setOpen((prevOpen) => ({
      ...prevOpen,
      [title]: !prevOpen[title],
    }));
  };

  // Check if any child is active (recursive function)
  const isAnyChildActive = (children: NavItem[] | undefined): boolean => {
    if (!children) return false;
    
    return children.some(
      child => child.path === pathname || isAnyChildActive(child.children)
    );
  };

  // Render a nav item (either a link or a collapsible section)
  const renderNavItem = (item: NavItem, level: number = 0) => {
    const isActive = item.path === pathname;
    const hasChildren = item.children && item.children.length > 0;
    const isOpen = open[item.title] || false;
    const isChildActive = hasChildren && isAnyChildActive(item.children);

    return (
      <ListItem 
        disableGutters 
        disablePadding 
        key={item.title} 
        sx={{ 
          display: 'block',
          // If it's a child item, add left padding
          ...(level > 0 && {
            pl: 2 * level,
            mt: 0.5,
          })
        }}
      >
        <ListItemButton
          disableGutters
          // If it has children, onClick should toggle expansion instead of navigating
          {...(!hasChildren 
            ? { component: RouterLink as any, href: item.path } 
            : { onClick: () => handleToggle(item.title) }
          )}
          sx={{
            pl: 2,
            py: 1,
            gap: 2,
            pr: 1.5,
            borderRadius: 0.75,
            typography: 'body2',
            fontWeight: 'fontWeightMedium',
            color: COLORS.typography, // Updated text color
            minHeight: 44,
            ...(isActive && {
              fontWeight: 'fontWeightSemiBold',
              color: COLORS.primary, // Updated active text color
              backgroundColor: COLORS.activeItem, // Updated active background
              '&:hover': {
                background: COLORS.activeItem,
              },
            }),
            ...(isChildActive && {
              fontWeight: 'fontWeightSemiBold',
              color: COLORS.primary, // Updated color for parent of active child
            }),
            '&:hover': {
              background: COLORS.hoverItem, // Updated hover background
            },
          }}
        >
          <Box component="span" sx={{ width: 24, height: 24, color: isActive ? COLORS.primary : COLORS.secondary }}>
            {item.icon}
          </Box>

          <Box component="span" sx={{ flexGrow: 1 }}>
            {item.title}
          </Box>

          {item.info && item.info}
          
          {/* Show expand/collapse arrow if item has children */}
          {hasChildren && (
            <Box sx={{ color: isActive ? COLORS.primary : COLORS.secondary }}>
              {isOpen ? <ExpandLess /> : <ExpandMore />}
            </Box>
          )}
        </ListItemButton>
        
        {/* Collapsible section for children */}
        {hasChildren && (
          <Collapse in={isOpen} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {(item.children ?? []).map((child) => renderNavItem(child, level + 1))}
            </List>
          </Collapse>
        )}
      </ListItem>
    );
  };

  return (
    <>
      <Logo />

      {slots?.topArea}

      {/* <WorkspacesPopover data={workspaces} sx={{ my: 2 }} /> */}
      {/* <Button
        variant="contained"
        size='large'
        startIcon={<img alt="Purchase orders" src="/assets/icons/navbar/ic-copilot.svg" />}
        sx={{
          my: 2,
          borderRadius: '4px',
          fontWeight: 600,
          fontSize: '16px',
          letterSpacing: 0.8,
          backgroundColor: COLORS.primary, // Updated button background
          '&:hover': {
            backgroundColor: COLORS.buttonHover, // Updated button hover
          },
        }}
      >
        Live Coach
      </Button> */}

      <Scrollbar fillContent>
        <Box
          component="nav"
          sx={[
            {
              display: 'flex',
              flex: '1 1 auto',
              flexDirection: 'column',
            },
            ...(Array.isArray(sx) ? sx : [sx]),
          ]}
        >
          <Box
            component="ul"
            sx={{
              gap: 1,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {data.map((item) => renderNavItem(item))}
          </Box>
        </Box>
      </Scrollbar>

      {slots?.bottomArea}

      <NavUpgrade />
    </>
  );
}