import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  CircularProgress,
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  LinkedIn as LinkedInIcon,
  Instagram as InstagramIcon,
  Language as WebsiteIcon,
  OpenInNew as OpenInNewIcon,
} from '@mui/icons-material';

interface SocialProfile {
  id: string;
  type: 'facebook' | 'twitter' | 'linkedin' | 'instagram' | 'website' | 'other';
  url: string;
  username?: string;
}

const SocialProfileTab: React.FC = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editingProfile, setEditingProfile] = useState<SocialProfile | null>(null);
  
  // Sample social profiles data
  const [socialProfiles, setSocialProfiles] = useState<SocialProfile[]>([
    {
      id: '1',
      type: 'linkedin',
      url: 'https://www.linkedin.com/in/saudkhalid',
      username: 'saudkhalid',
    },
    {
      id: '2',
      type: 'twitter',
      url: 'https://twitter.com/saudkhalidrivera',
      username: '@saudkhalidrivera',
    },
  ]);

  const [newProfile, setNewProfile] = useState<SocialProfile>({
    id: '',
    type: 'linkedin',
    url: '',
    username: '',
  });

  const handleOpenDialog = (profile?: SocialProfile) => {
    if (profile) {
      setEditingProfile(profile);
      setNewProfile({ ...profile });
    } else {
      setEditingProfile(null);
      setNewProfile({
        id: `social-${socialProfiles.length + 1}`,
        type: 'linkedin',
        url: '',
        username: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleSaveProfile = () => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (editingProfile) {
        // Update existing profile
        setSocialProfiles(socialProfiles.map(profile => 
          profile.id === editingProfile.id ? newProfile : profile
        ));
      } else {
        // Add new profile
        setSocialProfiles([...socialProfiles, newProfile]);
      }
      setLoading(false);
      setOpenDialog(false);
    }, 500);
  };

  const handleDeleteProfile = (id: string) => {
    setSocialProfiles(socialProfiles.filter(profile => profile.id !== id));
  };

  const handleInputChange = (field: keyof SocialProfile, value: string) => {
    setNewProfile({
      ...newProfile,
      [field]: value,
    });
  };

  const getSocialIcon = (type: string) => {
    switch (type) {
      case 'facebook':
        return <FacebookIcon sx={{ color: '#1877F2' }} />;
      case 'twitter':
        return <TwitterIcon sx={{ color: '#1DA1F2' }} />;
      case 'linkedin':
        return <LinkedInIcon sx={{ color: '#0A66C2' }} />;
      case 'instagram':
        return <InstagramIcon sx={{ color: '#E4405F' }} />;
      case 'website':
      default:
        return <WebsiteIcon sx={{ color: '#718096' }} />;
    }
  };

  const getSocialName = (type: string) => {
    switch (type) {
      case 'facebook':
        return 'Facebook';
      case 'twitter':
        return 'Twitter';
      case 'linkedin':
        return 'LinkedIn';
      case 'instagram':
        return 'Instagram';
      case 'website':
        return 'Website';
      default:
        return 'Other';
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Social Profiles</Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
          sx={{ borderRadius: 2 }}
        >
          Add Profile
        </Button>
      </Box>

      {socialProfiles.length === 0 ? (
        <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            No social profiles added yet
          </Typography>
          <Button 
            variant="outlined" 
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
            sx={{ mt: 2 }}
          >
            Add Social Profile
          </Button>
        </Paper>
      ) : (
        <Paper variant="outlined">
          <List sx={{ p: 0 }}>
            {socialProfiles.map((profile, index) => (
              <React.Fragment key={profile.id}>
                {index > 0 && <Divider component="li" />}
                <ListItem
                  secondaryAction={
                    <Box>
                      <IconButton 
                        edge="end" 
                        aria-label="edit"
                        onClick={() => handleOpenDialog(profile)}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton 
                        edge="end" 
                        aria-label="delete"
                        onClick={() => handleDeleteProfile(profile.id)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  }
                >
                  <ListItemIcon>
                    {getSocialIcon(profile.type)}
                  </ListItemIcon>
                  <ListItemText
                    primary={getSocialName(profile.type)}
                    secondary={
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        {profile.username && (
                          <Typography variant="body2" component="span" sx={{ mr: 1 }}>
                            {profile.username}
                          </Typography>
                        )}
                        <IconButton 
                          size="small" 
                          href={profile.url} 
                          target="_blank"
                          sx={{ ml: 'auto' }}
                        >
                          <OpenInNewIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    }
                  />
                </ListItem>
              </React.Fragment>
            ))}
          </List>
        </Paper>
      )}

      {/* Add/Edit Social Profile Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingProfile ? 'Edit Social Profile' : 'Add Social Profile'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControl fullWidth>
              <InputLabel>Platform</InputLabel>
              <Select
                value={newProfile.type}
                label="Platform"
                onChange={(e) => handleInputChange('type', e.target.value)}
              >
                <MenuItem value="linkedin">LinkedIn</MenuItem>
                <MenuItem value="twitter">Twitter</MenuItem>
                <MenuItem value="facebook">Facebook</MenuItem>
                <MenuItem value="instagram">Instagram</MenuItem>
                <MenuItem value="website">Website</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </Select>
            </FormControl>
            
            <TextField
              fullWidth
              label="URL"
              value={newProfile.url}
              onChange={(e) => handleInputChange('url', e.target.value)}
              placeholder="https://"
            />
            
            <TextField
              fullWidth
              label="Username/Handle (Optional)"
              value={newProfile.username || ''}
              onChange={(e) => handleInputChange('username', e.target.value)}
              placeholder="@username"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} disabled={loading}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleSaveProfile}
            disabled={loading || !newProfile.url}
            startIcon={loading ? <CircularProgress size={20} /> : null}
          >
            {editingProfile ? 'Save Changes' : 'Add Profile'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SocialProfileTab;