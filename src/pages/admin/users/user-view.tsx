import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Avatar, 
  Grid, 
  Paper, 
  Tabs, 
  Tab, 
  Divider,
  Chip,
  Button,
  IconButton,
  Container,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  Snackbar,
} from '@mui/material';
import { 
  Email as EmailIcon, 
  Phone as PhoneIcon, 
  LocationOn as LocationIcon,
  ArrowBack as ArrowBackIcon,
  Add as AddIcon,
} from '@mui/icons-material';

import ActivityTab from 'src/components/user/activityTab';
import TasksTab from 'src/components/user/TasksTab';
import FilesTab from 'src/components/user/FilesTab';
import DealsTab from 'src/components/user/DealsTab';
import FormsTab from 'src/components/user/FormsTab';
import AppointmentsTab from 'src/components/user/Appointments';
import { userAPI } from 'src/services/api';
import api from 'src/services/api';
import axios from 'axios';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ pt: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

interface UserData {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  title?: string;
  businessName?: string;
  stage?: string;
  agentId?: string;
  lastCommunication?: string;
  tags: string[];
  // Activity data
  emails: any[];
  tasks: any[];
  activities: any[];
  notes: any[];
}

const UserView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error'
  });

  // Fetch user data on component mount
  useEffect(() => {
    if (id) {
      fetchUserData();
    }
  }, [id]);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await userAPI.getUserById(id!);
      setUserData(response);
      
    } catch (error: any) {
      console.error('Failed to fetch user data:', error);
      const errorMessage = error.response?.data?.error || 'Failed to load user data';
      setError(errorMessage);
      setSnackbar({
        open: true,
        message: errorMessage,
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleGoBack = () => {
    navigate('/admin/users');
  };

  const getInitials = (name: string): string => {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  // Loading state
  if (loading) {
    return (
      <Container sx={{ mt: 2 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  // Error state
  if (error || !userData) {
    return (
      <Container sx={{ mt: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <IconButton onClick={handleGoBack} sx={{ mr: 1 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6">Back to Users</Typography>
        </Box>
        <Alert severity="error">
          {error || 'User not found'}
        </Alert>
      </Container>
    );
  }

 
  return (
    <Container sx={{ mt: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <IconButton onClick={handleGoBack} sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6">User Profile - {userData.name}</Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Left Column - User Info */}
        <Grid size={{xs: 12, md: 3}}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Avatar 
                sx={{ width: 60, height: 60, bgcolor: '#305464', fontSize: '1.5rem' }}
              >
                {getInitials(userData.name)}
              </Avatar>
              <Box sx={{ display: 'flex', ml: 'auto' }}>
                <IconButton size="small" sx={{ bgcolor: '#E0F2FE', mr: 1 }}>
                  <AddIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" sx={{ bgcolor: '#E0F2FE' }}>
                  <AddIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>
            
            <Typography variant="h6" fontWeight="bold">
              {userData.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              {userData.title || 'No title provided'}
            </Typography>
            
            {userData.phone && (
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <PhoneIcon fontSize="small" sx={{ color: 'text.secondary', mr: 1 }} />
                <Typography variant="body2">{userData.phone}</Typography>
              </Box>
            )}
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <EmailIcon fontSize="small" sx={{ color: 'text.secondary', mr: 1 }} />
              <Typography variant="body2">{userData.email}</Typography>
            </Box>
            
            {userData.address && (
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <LocationIcon fontSize="small" sx={{ color: 'text.secondary', mr: 1 }} />
                <Typography variant="body2">{userData.address}</Typography>
              </Box>
            )}
            
            <Divider sx={{ mb: 3 }} />
            
            {/* User Details Section */}
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" fontWeight="bold">Details</Typography>
            </Box>
            
            {userData.stage && (
              <Box sx={{ mb: 1 }}>
                <Typography variant="body2" color="text.secondary">Stage</Typography>
                <Typography variant="body2">{userData.stage}</Typography>
              </Box>
            )}
            
            {userData.businessName && (
              <Box sx={{ mb: 1 }}>
                <Typography variant="body2" color="text.secondary">Business Name</Typography>
                <Typography variant="body2">{userData.businessName}</Typography>
              </Box>
            )}
            
            {userData.lastCommunication && (
              <Box sx={{ mb: 1 }}>
                <Typography variant="body2" color="text.secondary">Last Communication</Typography>
                <Typography variant="body2">{userData.lastCommunication}</Typography>
              </Box>
            )}
            
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" color="text.secondary">Tags</Typography>
              <Box sx={{ mt: 1, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {userData.tags.map((tag, index) => (
                  <Chip 
                    key={index} 
                    label={tag} 
                    size="small" 
                    sx={{ bgcolor: '#E0F2FE', color: '#0284C7' }}
                  />
                ))}
                <IconButton size="small" sx={{ bgcolor: '#E0F2FE', width: 24, height: 24 }}>
                  <AddIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>
            
            <Divider sx={{ mb: 3 }} />
            
            <Box>
              <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                Background
              </Typography>
              <Button 
                variant="outlined" 
                startIcon={<AddIcon />}
                size="small"
                sx={{ textTransform: 'none', borderRadius: 2 }}
              >
                Add
              </Button>
            </Box>
          </Paper>
          
          <Paper sx={{ p: 3 }}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" fontWeight="bold">Social Profile</Typography>
            </Box>
            <Button 
              variant="outlined" 
              startIcon={<AddIcon />}
              size="small"
              sx={{ textTransform: 'none', borderRadius: 2 }}
            >
              Add
            </Button>
          </Paper>
        </Grid>
        
        {/* Right Column - Tabs */}
        <Grid size={{xs: 12, md: 9}}>
          <Paper sx={{p: 2}}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs 
                value={tabValue} 
                onChange={handleTabChange} 
                aria-label="user tabs"
                variant="scrollable"
                scrollButtons="auto"
              >
                <Tab label="Activity" {...a11yProps(0)} />
                <Tab label="Tasks" {...a11yProps(1)} />
                <Tab label="Appointments" {...a11yProps(2)} />
                <Tab label="Action Plans" {...a11yProps(3)} />
                <Tab label="Files" {...a11yProps(4)} />
                <Tab label="Deals" {...a11yProps(5)} />
                <Tab label="Forms" {...a11yProps(6)} />
              </Tabs>
            </Box>
            
            <TabPanel value={tabValue} index={0}>
              <ActivityTab />
            </TabPanel>
            <TabPanel value={tabValue} index={1}>
              <TasksTab />
            </TabPanel>
            <TabPanel value={tabValue} index={2}>
              <AppointmentsTab />
            </TabPanel>
            <TabPanel value={tabValue} index={3}>
              <Typography variant="body2" color="text.secondary">No action plans assigned</Typography>
            </TabPanel>
            <TabPanel value={tabValue} index={4}>
                              <FilesTab userId={id ?? ''} />
            </TabPanel>
            <TabPanel value={tabValue} index={5}>
              <DealsTab  />
            </TabPanel>
            <TabPanel value={tabValue} index={6}>
              <FormsTab />
            </TabPanel>
          </Paper>
        </Grid>
      </Grid>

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
  );
};

export default UserView;