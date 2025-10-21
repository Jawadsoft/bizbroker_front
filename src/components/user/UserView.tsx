import React, { useState } from 'react';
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
} from '@mui/material';
import { 
  Email as EmailIcon, 
  Phone as PhoneIcon, 
  LocationOn as LocationIcon,
  ArrowBack as ArrowBackIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import ActivityTab from './activityTab';
import TasksTab from './TasksTab';
import FilesTab from './FilesTab';
import DealsTab from './DealsTab';
import DetailsTab from './DetailsTab';
import RelationshipsTab from './RelationshipsTab';
import FormsTab from './FormsTab';
import SocialProfileTab from './SocialProfileTab';
import BackgroundTab from './BackgroundTab';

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

const UserView: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  // Sample user data (replace with actual data)
  const userData = {
    id: "hcb#12341",
    name: "Saud Khalid (Rivera)",
    title: "Lead Communication & New Orleans Rep",
    lastActive: "2 hours ago",
    email: "saudkhalid@hcbpros.com",
    phone: "(323) 522-0150 (Mobile)",
    address: "4234 Adams Ave",
    stage: "CLD - Lead Active",
    agent: "Roger Santos",
    price: "$0",
    timeline: "Today",
    tags: ["Active"],
    relationships: "No relationships",
  };
``
  return (
    <Container sx={{ mt: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <IconButton onClick={()=>history.back()} sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6">Person 2 of 9</Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Left Column - User Info */}
        <Grid size={{xs: 12 , md: 3}}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Avatar 
                sx={{ width: 60, height: 60, bgcolor: '#F79E7D' }}
              >
                SK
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
              {userData.title}
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <PhoneIcon fontSize="small" sx={{ color: 'text.secondary', mr: 1 }} />
              <Typography variant="body2">{userData.phone}</Typography>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <EmailIcon fontSize="small" sx={{ color: 'text.secondary', mr: 1 }} />
              <Typography variant="body2">{userData.email}</Typography>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <LocationIcon fontSize="small" sx={{ color: 'text.secondary', mr: 1 }} />
              <Typography variant="body2">{userData.address}</Typography>
            </Box>
            
            <Divider sx={{ mb: 3 }} />
            
            <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold' }}>
              No relationships
            </Typography>
            
            <Divider sx={{ my: 3 }} />
            
            {/* User Details Section */}
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" fontWeight="bold">Details</Typography>
            </Box>
            
            <Box sx={{ mb: 1 }}>
              <Typography variant="body2" color="text.secondary">Stage</Typography>
              <Typography variant="body2">{userData.stage}</Typography>
            </Box>
            
            <Box sx={{ mb: 1 }}>
              <Typography variant="body2" color="text.secondary">Agent</Typography>
              <Typography variant="body2">{userData.agent}</Typography>
            </Box>
            
            <Box sx={{ mb: 1 }}>
              <Typography variant="body2" color="text.secondary">Price</Typography>
              <Typography variant="body2">{userData.price}</Typography>
            </Box>
            
            <Box sx={{ mb: 1 }}>
              <Typography variant="body2" color="text.secondary">Timeline</Typography>
              <Typography variant="body2">{userData.timeline}</Typography>
            </Box>
            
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
        <Grid  size={{xs:12 ,  md: 9}}>
          <Paper>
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
                {/* <Tab label="Action Plans" {...a11yProps(3)} /> */}
                <Tab label="Files" {...a11yProps(4)} />
                <Tab label="Deals" {...a11yProps(5)} />
                <Tab label="Collaborators" {...a11yProps(6)} />
                <Tab label="Forms" {...a11yProps(7)} />
              </Tabs>
            </Box>
            
            <TabPanel value={tabValue} index={0}>
              <ActivityTab />
            </TabPanel>
            <TabPanel value={tabValue} index={1}>
              <TasksTab />
            </TabPanel>
            <TabPanel value={tabValue} index={2}>
              <Typography variant="body2" color="text.secondary">No upcoming appointments</Typography>
            </TabPanel>
            <TabPanel value={tabValue} index={3}>
              <Typography variant="body2" color="text.secondary">No action plans assigned</Typography>
            </TabPanel>
            <TabPanel value={tabValue} index={4}>
              <FilesTab userId={userData.id} />
            </TabPanel>
            <TabPanel value={tabValue} index={5}>
              <DealsTab  />
            </TabPanel>
            <TabPanel value={tabValue} index={6}>
              <Typography variant="body2" color="text.secondary">No activity in this yet</Typography>
            </TabPanel>
            <TabPanel value={tabValue} index={7}>
              <FormsTab />
            </TabPanel>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default UserView;