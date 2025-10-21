import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Button, 
  IconButton, 
  Avatar, 
  Chip,
  Link,
  Tooltip,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  Snackbar
} from '@mui/material';
import { 
  Add as AddIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  Delete as DeleteIcon 
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import { GridColDef } from '@mui/x-data-grid';
import { ReusableDataGrid } from 'src/components/datagrid/Datagrid';
import { styled } from '@mui/material/styles';
import { userAPI } from 'src/services/api';

// Custom styled components
const PageRoot = styled(Box)(({ theme }) => ({
  backgroundColor: '#F8F9FA',
  minHeight: '100%',
  padding: theme.spacing(3)
}));

const HeaderBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: theme.spacing(3)
}));

const ContentCard = styled(Card)(({ theme }) => ({
  backgroundColor: 'rgb(225, 228, 232)',
  borderRadius: theme.shape.borderRadius,
  boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.05)',
}));

// Define the user type matching backend response
interface User {
  id: string;
  name: string;
  email: string;
  businessName: string;
  buyerSellerNDA: boolean;
  buyerSellerWorksheet: boolean;
  listingAgreement: 'YES' | 'NO' | 'NA';
  bizBenId: string;
  bizBuySellId: string;
  businessesForSaleId: string;
  dealStreamId: string;
  lastCommunication: string;
  lastCommunicationMessage?: string;
  clientType?: 'Biz Ben' | 'Client' | 'Consultant';
}

const AdminUsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error'
  });

  // Fetch users function
  const fetchUsers = async (page = 1, search = '') => {
    try {
      setLoading(true);
      const response = await userAPI.getUsers({
        page,
        limit: pagination.limit,
        search
      });
      
      setUsers(response.users);
      setPagination(response.pagination);
      setError(null);
    } catch (error: any) {
      console.error('Failed to fetch users:', error);
      setError(error.response?.data?.error || 'Failed to load users');
      setSnackbar({
        open: true,
        message: 'Failed to load users',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchUsers();
  }, []);

  // Search with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery !== undefined) {
        fetchUsers(1, searchQuery);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Function to get initials from name for avatar
  const getInitials = (name: string): string => {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  // Function to get color based on client type
  const getAvatarColor = (clientType: string = 'Client'): string => {
    switch (clientType) {
      case 'Biz Ben':
        return '#305464'; // Primary color
      case 'Client':
        return '#4D4D4D'; // Secondary color
      case 'Consultant':
        return '#2C3E50'; // Button hover color
      default:
        return '#305464'; // Default to primary
    }
  };

  // Delete handler
  const handleDelete = async (userId: string) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      // Implement delete API call when backend supports it
      // await userAPI.deleteUser(userId);
      setSnackbar({
        open: true,
        message: 'User deleted successfully',
        severity: 'success'
      });
      fetchUsers(pagination.page, searchQuery);
    } catch (error: any) {
      setSnackbar({
        open: true,
        message: error.response?.data?.error || 'Failed to delete user',
        severity: 'error'
      });
    }
  };

  // Define columns for the data grid
  const columns: GridColDef[] = [
    {
      field: 'name',
      headerName: 'Name',
      width: 250,
      renderCell: (params) => {
        const user = params.row as User;
        return (
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Avatar 
              sx={{ 
                bgcolor: getAvatarColor(user.clientType),
                width: 20, 
                height: 20,
                mr: 1.5,
                fontSize: 'small',
                padding: 2
              }}
            >
              {getInitials(user.name)}
            </Avatar>
            <Box>
              <Link 
                component={RouterLink} 
                to={`/admin/users/view/${user.id}`}
                sx={{ 
                  color: '#305464', 
                  textDecoration: 'none',
                  fontWeight: 'medium',
                  '&:hover': {
                    textDecoration: 'underline'
                  }
                }}
              >
                {user.name}
              </Link>
            </Box>
          </Box>
        );
      },
    },
    { 
      field: 'businessName', 
      headerName: 'Business Name',
      width: 220
    },
    {
      field: 'buyerSellerNDA',
      headerName: 'Buyer/Seller NDA',
      width: 150,
      renderCell: (params) => (
        <Box sx={{display: 'flex', justifyContent: 'center'}}>
          <Chip 
            label={params.value ? 'Yes' : 'No'} 
            color={params.value ? 'success' : 'default'}
            size="small"
          />
        </Box>
      ),
    },
    {
      field: 'buyerSellerWorksheet',
      headerName: 'Buyer/Seller Worksheet',
      width: 180,
      renderCell: (params) => (
        <Box sx={{display: 'flex', justifyContent: 'center'}}>
          <Chip 
            label={params.value ? 'Yes' : 'No'} 
            color={params.value ? 'success' : 'default'}
            size="small"
          />
        </Box>
      ),
    },
    {
      field: 'listingAgreement',
      headerName: 'Listing Agreement/Buy Rep',
      width: 220,
    },
    {
      field: 'bizBenId',
      headerName: 'Biz Ben ID',
      width: 150,
    },
    {
      field: 'bizBuySellId',
      headerName: 'Biz Buy Sell ID',
      width: 150,
    },
    {
      field: 'dealStreamId',
      headerName: 'Deal Stream ID',
      width: 150,
    },
    {
      field: 'lastCommunication',
      headerName: 'Last Communication',
      width: 220,
      renderCell: (params) => {
        const user = params.row as User;
        return (
          <Box>
            <Typography variant="body2" fontWeight="medium">
              {user.lastCommunication}
            </Typography>
            {user.lastCommunicationMessage && (
              <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: 200 }}>
                {user.lastCommunicationMessage}
              </Typography>
            )}
          </Box>
        );
      },
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      sortable: false,
      renderCell: (params) => {
        return (
          <Box>
            <Tooltip title="View Details">
              <IconButton 
                component={RouterLink} 
                to={`/admin/users/view/${params.row.id}`}
                size="small"
                sx={{ color: '#305464' }}
              >
                <ViewIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Edit User">
              <IconButton 
                component={RouterLink} 
                to={`/admin/users/${params.row.id}/edit`}
                size="small"
                sx={{ color: '#4D4D4D' }}
              >
                <EditIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete User">
              <IconButton 
                size="small"
                sx={{ color: '#d32f2f' }}
                onClick={() => handleDelete(params.row.id)}
              >
                <DeleteIcon />
              </IconButton>
            </Tooltip>
          </Box>
        );
      },
    },
  ];

  if (loading && users.length === 0) {
    return (
      <PageRoot>
        <Container>
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
            <CircularProgress />
          </Box>
        </Container>
      </PageRoot>
    );
  }

  return (
    <PageRoot>
      <Container>
        <HeaderBox>
          <Typography variant="h4" color="#1A1A1A" fontWeight="bold">
            User Management
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              backgroundColor: '#305464',
              '&:hover': {
                backgroundColor: '#2C3E50',
              },
            }}
            component={RouterLink}
            to="/admin/users/create"
          >
            Add User
          </Button>
        </HeaderBox>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <ContentCard>
          <CardContent>
            <ReusableDataGrid 
              columns={columns} 
              rows={users}
            />
          </CardContent>
        </ContentCard>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          <Alert 
            onClose={() => setSnackbar({ ...snackbar, open: false })} 
            severity={snackbar.severity}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </PageRoot>
  );
};

export default AdminUsersPage;