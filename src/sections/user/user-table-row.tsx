import { Link } from 'react-router-dom';
import { useState, useCallback, useEffect } from 'react';

import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Popover from '@mui/material/Popover';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import MenuList from '@mui/material/MenuList';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { styled, Switch, Typography } from '@mui/material';
import MenuItem, { menuItemClasses } from '@mui/material/MenuItem';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export type UserProps = {
  id: string;
  name: string;
  role: string;
  status: string;
  joiningDate: string;
  avatarUrl: string;
  isVerified: boolean;
  totalMembers?: number | string;
  planName?: string;
  showEmail?:boolean;
};

type UserTableRowProps = {
  row: UserProps;
  selected: boolean;
  onSelectRow: () => void;
  handleModalOpen?: () => void;
  showTotalMembers?: boolean;
  planName?: string;
  showEmail?: boolean;
};

// Custom styled Switch with custom colors matching your image
const BlockSwitch = styled(Switch)(({ theme }) => ({
  width: 45,
  height: 25,
  padding: 0,
  '& .MuiSwitch-switchBase': {
    padding: 0,
    margin: 2,
    transitionDuration: '300ms',
    '&.Mui-checked': {
      transform: 'translateX(18px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        backgroundColor: '#fff', // Teal color when checked (unblocked)
        opacity: 1,
        border: '1px solid #37575B',
      },
    },
  },
  '& .MuiSwitch-thumb': {
    boxSizing: 'border-box',
    width: 22,
    height: 22,
    backgroundColor: '#37575B',
  },
  '& .MuiSwitch-track': {
    borderRadius: 26 / 2,
    backgroundColor: '#fff', // Dark slate color when unchecked (blocked)
    opacity: 1,
    border: '1px solid #37575B',
    transition: theme.transitions.create(['background-color'], {
      duration: 500,
    }),
  },
}));

export function UserTableRow({ row, selected, onSelectRow, handleModalOpen , showTotalMembers , showEmail }: UserTableRowProps) {
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);
  const [isUnblocked, setIsUnblocked] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsUnblocked(event.target.checked);
  };

  const handleOpenPopover = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  }, []);

  const handleClosePopover = useCallback(() => {
    setOpenPopover(null);
  }, []);
  useEffect(()=>{
    console.log(row)
  },[])

  return (
    <>
      <TableRow hover tabIndex={-1} role="checkbox" selected={selected}>
        <TableCell component="th" scope="row">
          <Box
              sx={{
                gap: 2,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {/* <Avatar alt={row.name} src={row.avatarUrl} /> */}
              {row.name}
            </Box>
          </TableCell>

              {showEmail && <TableCell>admin@cc.com</TableCell>}
          
          <TableCell>{row.joiningDate}</TableCell>

          <TableCell align="center">
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Typography 
                sx={{ 
                  color: !isUnblocked ? '#000' : '#666', 
                  mr: 1, 
                  fontSize: '0.875rem',
                  fontWeight: !isUnblocked ? 600 : 400 
                }}
              >
                Block
              </Typography>
            
              <BlockSwitch 
                checked={isUnblocked} 
                onChange={handleChange}
                inputProps={{ 'aria-label': 'block-unblock switch' }}
              />
            
              <Typography 
                sx={{ 
                  color: isUnblocked ? '#000' : '#666', 
                  ml: 1, 
                  fontSize: '0.875rem',
                  fontWeight: isUnblocked ? 600 : 400 
                }}
              >
                Unblock
              </Typography>
            </Box>
          </TableCell>

          <TableCell align="center">{row.planName}</TableCell> 
          <TableCell align="center">{row.role}</TableCell> 
          {showTotalMembers && <TableCell align='center'  >{row.totalMembers || 0}</TableCell>}




          <TableCell>
            

            {row.role.toLowerCase() === "corporate" ? <Link to={`/corporate-view/${row.id}`}>
              <img alt="Purchase orders" src="/assets/icons/glass/ic-glass-eye.svg" />
            </Link> :  <img alt="Purchase orders" src="/assets/icons/glass/ic-glass-eye.svg" />}


            <img onClick={handleModalOpen} alt="Purchase orders" src="/assets/icons/glass/ic-glass-trash.svg" style={{marginLeft: 10, cursor: 'pointer'}}/>
          
          </TableCell>

      
      </TableRow>

      <Popover
        open={!!openPopover}
        anchorEl={openPopover}
        onClose={handleClosePopover}
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuList
          disablePadding
          sx={{
            p: 0.5,
            gap: 0.5,
            width: 140,
            display: 'flex',
            flexDirection: 'column',
            [`& .${menuItemClasses.root}`]: {
              px: 1,
              gap: 2,
              borderRadius: 0.75,
              [`&.${menuItemClasses.selected}`]: { bgcolor: 'action.selected' },
            },
          }}
        >
          <MenuItem onClick={handleClosePopover}>
            <Iconify icon="solar:pen-bold" />
            Edit
          </MenuItem>

          <MenuItem onClick={handleClosePopover} sx={{ color: 'error.main' }}>
            <Iconify icon="solar:trash-bin-trash-bold" />
            Delete
          </MenuItem>
        </MenuList>
      </Popover>
    </>
  );
}
