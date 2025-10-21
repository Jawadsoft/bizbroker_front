import type { StackProps } from '@mui/material/Stack';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { Avatar, IconButton } from '@mui/material';

import { _myAccount } from 'src/_mock';
// ----------------------------------------------------------------------

export function NavUpgrade({ sx, ...other }: StackProps) {
  return (
    <IconButton
      sx={{
        fontSize: '0.875rem',
        gap: 1,
        background: 'none !important',
        borderRadius: '4px',
        width: '100%',
        border: '1px solid #A5C2C5',
        mb:3,
        justifyContent: 'flex-start',
        color: '#324C4F',
      }}
    >
      <Avatar src={_myAccount.photoURL} alt={_myAccount.displayName} sx={{ width: 40, height: 40 }}>
        {_myAccount.displayName.charAt(0).toUpperCase()}
      </Avatar>
      {_myAccount?.displayName}
    </IconButton>
  );
}
