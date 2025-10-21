import React, { useState } from 'react';
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Paper,
  Divider,
  TextField,
  Button,
  Switch,
  FormControl,
  FormControlLabel,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Alert,
  Snackbar,
  IconButton,
  Avatar,
  InputAdornment,
  SelectChangeEvent,
} from '@mui/material';
import {
  Save as SaveIcon,
  Security as SecurityIcon,
  Business as BusinessIcon,
  Email as EmailIcon,
  Notifications as NotificationsIcon,
  Storage as StorageIcon,
  People as PeopleIcon,
  PersonAdd as PersonAddIcon,
  Edit as EditIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
} from '@mui/icons-material';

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
      id={`settings-tabpanel-${index}`}
      aria-labelledby={`settings-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const AdminSettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Company profile state
  const [companyProfile, setCompanyProfile] = useState({
    name: 'Healthcare Biz Brokers',
    address: '123 Medical Plaza, Suite 400',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94107',
    phone: '(555) 123-4567',
    email: 'admin@healthcarebizbrokers.com',
    website: 'www.healthcarebizbrokers.com',
    logo: '/path/to/logo.png'
  });

  // Security settings state
  const [securitySettings, setSecuritySettings] = useState({
    password: '••••••••••••',
    twoFactorEnabled: true,
    sessionTimeout: '30',
    passwordExpiry: '90',
    minPasswordLength: '10',
    requireSpecialChars: true,
  });

  // Email settings state
  const [emailSettings, setEmailSettings] = useState({
    smtpServer: 'smtp.healthcarebizbrokers.com',
    smtpPort: '587',
    smtpUsername: 'notifications@healthcarebizbrokers.com',
    smtpPassword: '••••••••••••',
    fromEmail: 'notifications@healthcarebizbrokers.com',
    fromName: 'Healthcare Biz Brokers',
    enableSSL: true,
  });

  // Notification settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    taskReminders: true,
    dealUpdates: true,
    newClientSignups: true,
    formSubmissions: true,
    documentUploads: true,
  });

  // Storage settings
  const [storageSettings, setStorageSettings] = useState({
    provider: 'aws',
    bucketName: 'hbb-documents',
    region: 'us-west-2',
    accessKey: 'AKIAXXXXXXXX',
    secretKey: '••••••••••••',
    defaultExpiry: '30',
    maxUploadSize: '50',
  });

  // User management settings
  const [userSettings, setUserSettings] = useState({
    defaultRole: 'buyer',
    autoApproveUsers: false,
    requireEmailVerification: true,
    onboardingTemplate: 'default',
  });

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>,
    settingType: string
  ) => {
    const { name, value, checked } = e.target as HTMLInputElement;
    
    switch (settingType) {
      case 'company':
        setCompanyProfile(prev => ({ ...prev, [name as string]: value }));
        break;
      case 'security':
        setSecuritySettings(prev => ({ 
          ...prev, 
          [name as string]: checked !== undefined ? checked : value 
        }));
        break;
      case 'email':
        setEmailSettings(prev => ({ 
          ...prev, 
          [name as string]: checked !== undefined ? checked : value 
        }));
        break;
      case 'notification':
        setNotificationSettings(prev => ({ 
          ...prev, 
          [name as string]: checked !== undefined ? checked : value 
        }));
        break;
      case 'storage':
        setStorageSettings(prev => ({ ...prev, [name as string]: value }));
        break;
      case 'user':
        setUserSettings(prev => ({ 
          ...prev, 
          [name as string]: checked !== undefined ? checked : value 
        }));
        break;
    }
  };

  const handleSave = () => {
    // Save settings logic would go here
    setShowSuccess(true);
  };

  const handleCloseSnackbar = () => {
    setShowSuccess(false);
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" color="#1A1A1A">Company Settings</Typography>
      </Box>

      <Paper 
        elevation={0} 
        sx={{ 
          width: '100%', 
          bgcolor: 'rgb(225, 228, 232)', 
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        <Tabs 
          value={activeTab} 
          onChange={handleTabChange} 
          aria-label="settings tabs"
          sx={{ 
            borderBottom: 1, 
            padding: 1,
            borderColor: 'divider', 
            bgcolor: 'rgba(48, 84, 100, 0.1)',
            '& .MuiTab-root': {
              color: '#4D4D4D',
              '&.Mui-selected': {
                color: '#305464',
                fontWeight: 'bold',
              }
            },
            '& .MuiTabs-indicator': {
              backgroundColor: '#305464',
            }
          }}
        >
          <Tab icon={<BusinessIcon />} label="Company Profile" />
          <Tab icon={<SecurityIcon />} label="Security" />
          <Tab icon={<EmailIcon />} label="Email" />
          {/* <Tab icon={<NotificationsIcon />} label="Notifications" /> */}
          {/* <Tab icon={<StorageIcon />} label="Storage" /> */}
          {/* <Tab icon={<PeopleIcon />} label="User Management" /> */}
        </Tabs>

        {/* Company Profile Tab */}
        <TabPanel value={activeTab} index={0}>
          <Grid container spacing={3}>
            <Grid  size={{xs: 12, md: 4}} sx={{ textAlign: 'center' }}>
              <Avatar
                src={companyProfile.logo}
                alt="Company Logo"
                sx={{ 
                  width: 150, 
                  height: 150, 
                  margin: '0 auto 16px', 
                  border: '4px solid white',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                }}
              />
              <Button 
                variant="outlined"
                startIcon={<EditIcon />}
                sx={{ 
                  mt: 2,
                  color: '#305464',
                  borderColor: '#305464',
                }}
              >
                Change Logo
              </Button>
            </Grid>
            <Grid size={{xs: 12, md: 8}}>
              <Typography variant="h6" mb={2}>Company Information</Typography>
              <Grid container spacing={2}>
                <Grid size={{xs: 12}}>
                  <TextField
                    fullWidth
                    label="Company Name"
                    name="name"
                    value={companyProfile.name}
                    onChange={(e) => handleInputChange(e, 'company')}
                  />
                </Grid>
                <Grid size={{xs: 12}}>
                  <TextField
                    fullWidth
                    label="Address"
                    name="address"
                    value={companyProfile.address}
                    onChange={(e) => handleInputChange(e, 'company')}
                  />
                </Grid>
                <Grid size={{xs: 4}}>
                  <TextField
                    fullWidth
                    label="City"
                    name="city"
                    value={companyProfile.city}
                    onChange={(e) => handleInputChange(e, 'company')}
                  />
                </Grid>
                <Grid size={{xs: 4}}>
                  <TextField
                    fullWidth
                    label="State"
                    name="state"
                    value={companyProfile.state}
                    onChange={(e) => handleInputChange(e, 'company')}
                  />
                </Grid>
                <Grid size={{xs: 4}}>
                  <TextField
                    fullWidth
                    label="ZIP Code"
                    name="zipCode"
                    value={companyProfile.zipCode}
                    onChange={(e) => handleInputChange(e, 'company')}
                  />
                </Grid>
                <Grid size={{xs: 6}}>
                  <TextField
                    fullWidth
                    label="Phone"
                    name="phone"
                    value={companyProfile.phone}
                    onChange={(e) => handleInputChange(e, 'company')}
                  />
                </Grid>
                <Grid size={{xs: 6}}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    value={companyProfile.email}
                    onChange={(e) => handleInputChange(e, 'company')}
                  />
                </Grid>
                <Grid size={{xs: 12}}>
                  <TextField
                    fullWidth
                    label="Website"
                    name="website"
                    value={companyProfile.website}
                    onChange={(e) => handleInputChange(e, 'company')}
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Security Tab */}
        <TabPanel value={activeTab} index={1}>
          <Typography variant="h6" mb={2}>Security Settings</Typography>
          <Grid container spacing={3}>
            <Grid size={{xs: 12, md: 6}}>
              <TextField
                fullWidth
                label="Password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={securitySettings.password}
                onChange={(e) => handleInputChange(e, 'security')}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={toggleShowPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <FormControlLabel
                control={
                  <Switch
                    checked={securitySettings.twoFactorEnabled}
                    onChange={(e) => handleInputChange(e, 'security')}
                    name="twoFactorEnabled"
                    color="primary"
                  />
                }
                label="Enable Two-Factor Authentication"
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <TextField
                fullWidth
                label="Session Timeout (minutes)"
                name="sessionTimeout"
                type="number"
                value={securitySettings.sessionTimeout}
                onChange={(e) => handleInputChange(e, 'security')}
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <TextField
                fullWidth
                label="Password Expiry (days)"
                name="passwordExpiry"
                type="number"
                value={securitySettings.passwordExpiry}
                onChange={(e) => handleInputChange(e, 'security')}
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <TextField
                fullWidth
                label="Minimum Password Length"
                name="minPasswordLength"
                type="number"
                value={securitySettings.minPasswordLength}
                onChange={(e) => handleInputChange(e, 'security')}
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <FormControlLabel
                control={
                  <Switch
                    checked={securitySettings.requireSpecialChars}
                    onChange={(e) => handleInputChange(e, 'security')}
                    name="requireSpecialChars"
                    color="primary"
                  />
                }
                label="Require Special Characters in Password"
              />
            </Grid>
          </Grid>
        </TabPanel>

        {/* Email Tab */}
        <TabPanel value={activeTab} index={2}>
          <Typography variant="h6" mb={2}>Email Configuration</Typography>
          <Grid container spacing={3}>
            <Grid size={{xs: 12, md: 8}}>
              <TextField
                fullWidth
                label="SMTP Server"
                name="smtpServer"
                value={emailSettings.smtpServer}
                onChange={(e) => handleInputChange(e, 'email')}
              />
            </Grid>
            <Grid size={{xs: 12, md: 4}}>
              <TextField
                fullWidth
                label="SMTP Port"
                name="smtpPort"
                value={emailSettings.smtpPort}
                onChange={(e) => handleInputChange(e, 'email')}
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <TextField
                fullWidth
                label="SMTP Username"
                name="smtpUsername"
                value={emailSettings.smtpUsername}
                onChange={(e) => handleInputChange(e, 'email')}
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <TextField
                fullWidth
                label="SMTP Password"
                name="smtpPassword"
                type="password"
                value={emailSettings.smtpPassword}
                onChange={(e) => handleInputChange(e, 'email')}
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <TextField
                fullWidth
                label="From Email"
                name="fromEmail"
                value={emailSettings.fromEmail}
                onChange={(e) => handleInputChange(e, 'email')}
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <TextField
                fullWidth
                label="From Name"
                name="fromName"
                value={emailSettings.fromName}
                onChange={(e) => handleInputChange(e, 'email')}
              />
            </Grid>
            <Grid size={{xs: 12}}>
              <FormControlLabel
                control={
                  <Switch
                    checked={emailSettings.enableSSL}
                    onChange={(e) => handleInputChange(e, 'email')}
                    name="enableSSL"
                    color="primary"
                  />
                }
                label="Enable SSL/TLS"
              />
            </Grid>
            <Grid size={{xs: 12}}>
              <Button 
                variant="outlined"
                sx={{ 
                  color: '#305464',
                  borderColor: '#305464',
                }}
              >
                Test Email Configuration
              </Button>
            </Grid>
          </Grid>

          <Divider sx={{ my: 4 }} />

          <Typography variant="h6" mb={2}>Email Templates</Typography>
          <Grid container spacing={3}>
            <Grid size={{xs: 12, md: 4}}>
              <Paper 
                elevation={1} 
                sx={{ 
                  p: 2, 
                  borderRadius: 2,
                  border: '1px solid rgba(0,0,0,0.12)',
                  ':hover': {
                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                  }
                }}
              >
                <Typography variant="subtitle1" fontWeight="bold">Onboarding Template</Typography>
                <Typography variant="body2" color="text.secondary" mb={2}>
                  Email template sent to new users
                </Typography>
                <Button 
                  variant="outlined" 
                  size="small"
                  sx={{ 
                    color: '#305464',
                    borderColor: '#305464',
                  }}
                >
                  Edit Template
                </Button>
              </Paper>
            </Grid>
            <Grid size={{xs: 12, md: 4}}>
              <Paper 
                elevation={1} 
                sx={{ 
                  p: 2, 
                  borderRadius: 2,
                  border: '1px solid rgba(0,0,0,0.12)',
                  ':hover': {
                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                  }
                }}
              >
                <Typography variant="subtitle1" fontWeight="bold">Form Assignment</Typography>
                <Typography variant="body2" color="text.secondary" mb={2}>
                  Email template for form assignments
                </Typography>
                <Button 
                  variant="outlined" 
                  size="small"
                  sx={{ 
                    color: '#305464',
                    borderColor: '#305464',
                  }}
                >
                  Edit Template
                </Button>
              </Paper>
            </Grid>
            <Grid size={{xs: 12, md: 4}}>
              <Paper 
                elevation={1} 
                sx={{ 
                  p: 2, 
                  borderRadius: 2,
                  border: '1px solid rgba(0,0,0,0.12)',
                  ':hover': {
                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                  }
                }}
              >
                <Typography variant="subtitle1" fontWeight="bold">Task Notification</Typography>
                <Typography variant="body2" color="text.secondary" mb={2}>
                  Email template for task assignments
                </Typography>
                <Button 
                  variant="outlined" 
                  size="small"
                  sx={{ 
                    color: '#305464',
                    borderColor: '#305464',
                  }}
                >
                  Edit Template
                </Button>
              </Paper>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Notifications Tab */}
        <TabPanel value={activeTab} index={3}>
          <Typography variant="h6" mb={2}>Notification Preferences</Typography>
          <Grid container spacing={2}>
            <Grid size={{xs: 12}}>
              <FormControlLabel
                control={
                  <Switch
                    checked={notificationSettings.emailNotifications}
                    onChange={(e) => handleInputChange(e, 'notification')}
                    name="emailNotifications"
                    color="primary"
                  />
                }
                label="Enable Email Notifications"
              />
            </Grid>
            <Grid size={{xs: 12}}>
              <Divider />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <FormControlLabel
                control={
                  <Switch
                    checked={notificationSettings.taskReminders}
                    onChange={(e) => handleInputChange(e, 'notification')}
                    name="taskReminders"
                    color="primary"
                  />
                }
                label="Task Reminders"
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <FormControlLabel
                control={
                  <Switch
                    checked={notificationSettings.dealUpdates}
                    onChange={(e) => handleInputChange(e, 'notification')}
                    name="dealUpdates"
                    color="primary"
                  />
                }
                label="Deal Updates"
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <FormControlLabel
                control={
                  <Switch
                    checked={notificationSettings.newClientSignups}
                    onChange={(e) => handleInputChange(e, 'notification')}
                    name="newClientSignups"
                    color="primary"
                  />
                }
                label="New Client Signups"
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <FormControlLabel
                control={
                  <Switch
                    checked={notificationSettings.formSubmissions}
                    onChange={(e) => handleInputChange(e, 'notification')}
                    name="formSubmissions"
                    color="primary"
                  />
                }
                label="Form Submissions"
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <FormControlLabel
                control={
                  <Switch
                    checked={notificationSettings.documentUploads}
                    onChange={(e) => handleInputChange(e, 'notification')}
                    name="documentUploads"
                    color="primary"
                  />
                }
                label="Document Uploads"
              />
            </Grid>
          </Grid>
        </TabPanel>

        {/* Storage Tab */}
        <TabPanel value={activeTab} index={4}>
          <Typography variant="h6" mb={2}>Storage Configuration</Typography>
          <Grid container spacing={3}>
            <Grid size={{xs: 12, md: 6}}>
              <FormControl fullWidth>
                <InputLabel>Storage Provider</InputLabel>
                <Select
                  name="provider"
                  value={storageSettings.provider}
                  label="Storage Provider"
                  onChange={(e) => handleInputChange(e as React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>, 'storage')}
                >
                  <MenuItem value="aws">Amazon S3</MenuItem>
                  <MenuItem value="gcp">Google Cloud Storage</MenuItem>
                  <MenuItem value="azure">Azure Blob Storage</MenuItem>
                  <MenuItem value="cloudinary">Cloudinary</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <TextField
                fullWidth
                label="Bucket/Container Name"
                name="bucketName"
                value={storageSettings.bucketName}
                onChange={(e) => handleInputChange(e, 'storage')}
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <TextField
                fullWidth
                label="Region"
                name="region"
                value={storageSettings.region}
                onChange={(e) => handleInputChange(e, 'storage')}
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <TextField
                fullWidth
                label="Access Key"
                name="accessKey"
                value={storageSettings.accessKey}
                onChange={(e) => handleInputChange(e, 'storage')}
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <TextField
                fullWidth
                label="Secret Key"
                name="secretKey"
                type="password"
                value={storageSettings.secretKey}
                onChange={(e) => handleInputChange(e, 'storage')}
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <TextField
                fullWidth
                label="Default File Expiry (days)"
                name="defaultExpiry"
                type="number"
                value={storageSettings.defaultExpiry}
                onChange={(e) => handleInputChange(e, 'storage')}
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <TextField
                fullWidth
                label="Max Upload Size (MB)"
                name="maxUploadSize"
                type="number"
                value={storageSettings.maxUploadSize}
                onChange={(e) => handleInputChange(e, 'storage')}
              />
            </Grid>
            <Grid size={{xs: 12}}>
              <Button 
                variant="outlined"
                sx={{ 
                  color: '#305464',
                  borderColor: '#305464',
                }}
              >
                Test Connection
              </Button>
            </Grid>
          </Grid>
        </TabPanel>

        {/* User Management Tab */}
        <TabPanel value={activeTab} index={5}>
          <Typography variant="h6" mb={2}>User Management Settings</Typography>
          <Grid container spacing={3}>
            <Grid size={{xs: 12, md: 6}}>
              <FormControl fullWidth>
                <InputLabel>Default User Role</InputLabel>
                <Select
                  name="defaultRole"
                  value={userSettings.defaultRole}
                  label="Default User Role"
                  onChange={(e) => handleInputChange(e as React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>, 'user')}
                >
                  <MenuItem value="admin">Admin</MenuItem>
                  <MenuItem value="buyer">Buyer</MenuItem>
                  <MenuItem value="seller">Seller</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <FormControl fullWidth>
                <InputLabel>Onboarding Template</InputLabel>
                <Select
                  name="onboardingTemplate"
                  value={userSettings.onboardingTemplate}
                  label="Onboarding Template"
                  onChange={(e) => handleInputChange(e as React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>, 'user')}
                >
                  <MenuItem value="default">Default Template</MenuItem>
                  <MenuItem value="detailed">Detailed Onboarding</MenuItem>
                  <MenuItem value="minimal">Minimal</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <FormControlLabel
                control={
                  <Switch
                    checked={userSettings.autoApproveUsers}
                    onChange={(e) => handleInputChange(e, 'user')}
                    name="autoApproveUsers"
                    color="primary"
                  />
                }
                label="Auto-approve New Users"
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <FormControlLabel
                control={
                  <Switch
                    checked={userSettings.requireEmailVerification}
                    onChange={(e) => handleInputChange(e, 'user')}
                    name="requireEmailVerification"
                    color="primary"
                  />
                }
                label="Require Email Verification"
              />
            </Grid>
          </Grid>

          <Divider sx={{ my: 4 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6">Quick Add User</Typography>
            <Button 
              variant="contained" 
              startIcon={<PersonAddIcon />}
              sx={{ 
                bgcolor: '#305464', 
                '&:hover': { bgcolor: '#2C3E50' },
                borderRadius: 2,
              }}
            >
              Add User
            </Button>
          </Box>

          <Alert 
            severity="info" 
            sx={{ mb: 3 }}
          >
            Users added here will receive an onboarding email with login credentials.
          </Alert>
        </TabPanel>

        {/* Save Button (Fixed at Bottom) */}
        <Box sx={{ p: 2, borderTop: '1px solid rgba(0,0,0,0.12)', display: 'flex', justifyContent: 'flex-end' }}>
          <Button 
            variant="contained" 
            startIcon={<SaveIcon />}
            onClick={handleSave}
            sx={{ 
              bgcolor: '#305464', 
              '&:hover': { bgcolor: '#2C3E50' },
              borderRadius: 2,
            }}
          >
            Save Settings
          </Button>
        </Box>
      </Paper>

      {/* Success Snackbar */}
      <Snackbar
        open={showSuccess}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
          Settings saved successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AdminSettingsPage;