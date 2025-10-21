import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import AccountPopover from '../components/account-popover';

import { useAuth } from 'src/Context/AuthContext';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function Header({ onOpenNav, openAccount, onOpenAccount, onCloseAccount }) {
  const { user } = useAuth();

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: 'white',
        color: 'text.primary',
        boxShadow: 'none',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Toolbar>
        <IconButton
          onClick={onOpenNav}
          sx={{
            mr: 1,
            color: 'text.primary',
            display: { lg: 'none' },
          }}
        >
          <Iconify icon="eva:menu-2-fill" />
        </IconButton>

        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" sx={{ color: 'text.primary' }}>
            Healthcare Biz Brokers
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Welcome, {user?.firstName}
          </Typography>
          
          <AccountPopover 
            data={[
              {
                label: 'Profile',
                href: '/profile',
              },
              {
                label: 'Settings',
                href: '/settings',
              },
            ]}
            open={openAccount}
            onOpen={onOpenAccount}
            onClose={onCloseAccount}
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
} 