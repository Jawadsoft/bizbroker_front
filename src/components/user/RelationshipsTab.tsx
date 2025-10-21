import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Card,
  CardContent,
  Avatar,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Link as LinkIcon,
} from '@mui/icons-material';

interface Relationship {
  id: string;
  name: string;
  type: 'personal' | 'business';
  relationshipType: string;
  email?: string;
  phone?: string;
  company?: string;
  notes?: string;
}

const RelationshipsTab: React.FC = () => {
  const [relationships, setRelationships] = useState<Relationship[]>([
    {
      id: '1',
      name: 'Maria Rivera',
      type: 'personal',
      relationshipType: 'Spouse',
      email: 'maria.rivera@example.com',
      phone: '(323) 555-9876',
      notes: 'Secondary decision maker for healthcare plans.',
    },
    {
      id: '2',
      name: 'Tom Johnson',
      type: 'business',
      relationshipType: 'Financial Advisor',
      email: 'tjohnson@financialpartners.com',
      phone: '(504) 321-4567',
      company: 'Financial Partners LLC',
      notes: 'Provides input on budget considerations for healthcare plans.',
    },
  ]);

  const [openDialog, setOpenDialog] = useState(false);
  const [editingRelationship, setEditingRelationship] = useState<Relationship | null>(null);
  const [newRelationship, setNewRelationship] = useState<Relationship>({
    id: '',
    name: '',
    type: 'personal',
    relationshipType: '',
    email: '',
    phone: '',
    company: '',
    notes: '',
  });

  const handleOpenDialog = (relationship?: Relationship) => {
    if (relationship) {
      setEditingRelationship(relationship);
      setNewRelationship({ ...relationship });
    } else {
      setEditingRelationship(null);
      setNewRelationship({
        id: `rel-${relationships.length + 1}`,
        name: '',
        type: 'personal',
        relationshipType: '',
        email: '',
        phone: '',
        company: '',
        notes: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleSaveRelationship = () => {
    if (editingRelationship) {
      // Update existing relationship
      setRelationships(relationships.map(rel => 
        rel.id === editingRelationship.id ? newRelationship : rel
      ));
    } else {
      // Add new relationship
      setRelationships([...relationships, newRelationship]);
    }
    setOpenDialog(false);
  };

  const handleDeleteRelationship = (id: string) => {
    setRelationships(relationships.filter(rel => rel.id !== id));
  };

  const handleInputChange = (field: keyof Relationship, value: string) => {
    setNewRelationship({
      ...newRelationship,
      [field]: value,
    });
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Relationships</Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
          sx={{ borderRadius: 2 }}
        >
          Add Relationship
        </Button>
      </Box>

      {relationships.length === 0 ? (
        <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            No relationships added yet
          </Typography>
          <Button 
            variant="outlined" 
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
            sx={{ mt: 2 }}
          >
            Add Relationship
          </Button>
        </Paper>
      ) : (
        <List sx={{ p: 0 }}>
          {relationships.map((relationship, index) => (
            <Paper 
              key={relationship.id} 
              variant="outlined"
              sx={{ mb: 2 }}
            >
              <ListItem alignItems="flex-start" sx={{ p: 2 }}>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: relationship.type === 'personal' ? '#E0F2FE' : '#E0E7FF' }}>
                    {relationship.type === 'personal' ? 
                      <PersonIcon sx={{ color: '#0284C7' }} /> : 
                      <BusinessIcon sx={{ color: '#4F46E5' }} />
                    }
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Typography variant="body1" fontWeight="medium">
                        {relationship.name}
                      </Typography>
                      <Chip 
                        label={relationship.relationshipType} 
                        size="small"
                        sx={{ 
                          ml: 1,
                          bgcolor: relationship.type === 'personal' ? '#E0F2FE' : '#E0E7FF',
                          color: relationship.type === 'personal' ? '#0284C7' : '#4F46E5',
                        }}
                      />
                    </Box>
                  }
                  secondary={
                    <Box sx={{ mt: 1 }}>
                      {relationship.company && (
                        <Typography 
                          variant="body2" 
                          component="div" 
                          sx={{ mb: 0.5 }}
                        >
                          {relationship.company}
                        </Typography>
                      )}
                      
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 1 }}>
                        {relationship.email && (
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <EmailIcon fontSize="small" sx={{ mr: 0.5, color: 'text.secondary' }} />
                            <Typography variant="body2">{relationship.email}</Typography>
                          </Box>
                        )}
                        
                        {relationship.phone && (
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <PhoneIcon fontSize="small" sx={{ mr: 0.5, color: 'text.secondary' }} />
                            <Typography variant="body2">{relationship.phone}</Typography>
                          </Box>
                        )}
                      </Box>
                      
                      {relationship.notes && (
                        <Typography 
                          variant="body2" 
                          color="text.secondary" 
                          sx={{ mt: 1 }}
                        >
                          {relationship.notes}
                        </Typography>
                      )}
                    </Box>
                  }
                />
                <ListItemSecondaryAction>
                  <IconButton 
                    edge="end" 
                    aria-label="edit"
                    onClick={() => handleOpenDialog(relationship)}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton 
                    edge="end" 
                    aria-label="delete"
                    onClick={() => handleDeleteRelationship(relationship.id)}
                    sx={{ ml: 1 }}
                  >
                    <DeleteIcon />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            </Paper>
          ))}
        </List>
      )}

      {/* Add/Edit Relationship Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingRelationship ? 'Edit Relationship' : 'Add New Relationship'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid size={{xs: 12}}>
              <FormControl fullWidth>
                <InputLabel>Relationship Type</InputLabel>
                <Select
                  value={newRelationship.type}
                  label="Relationship Type"
                  onChange={(e) => handleInputChange('type', e.target.value)}
                >
                  <MenuItem value="personal">Personal</MenuItem>
                  <MenuItem value="business">Business</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid size={{xs: 12}}>
              <TextField
                fullWidth
                label="Name"
                value={newRelationship.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
              />
            </Grid>
            
            <Grid size={{xs: 12}}>
              <TextField
                fullWidth
                label="Relationship Description"
                value={newRelationship.relationshipType}
                onChange={(e) => handleInputChange('relationshipType', e.target.value)}
                placeholder="e.g. Spouse, Financial Advisor, Attorney"
              />
            </Grid>
            
            {newRelationship.type === 'business' && (
              <Grid size={{xs: 12}}>
                <TextField
                  fullWidth
                  label="Company"
                  value={newRelationship.company || ''}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                />
              </Grid>
            )}
            
            <Grid size={{xs:12, sm:6}}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={newRelationship.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
            </Grid>
            
            <Grid size={{xs:12, sm:6}}>
              <TextField
                fullWidth
                label="Phone"
                value={newRelationship.phone || ''}
                onChange={(e) => handleInputChange('phone', e.target.value)}
              />
            </Grid>
            
            <Grid size={{xs: 12}}>
              <TextField
                fullWidth
                label="Notes"
                multiline
                rows={3}
                value={newRelationship.notes || ''}
                onChange={(e) => handleInputChange('notes', e.target.value)}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleSaveRelationship}
            disabled={!newRelationship.name || !newRelationship.relationshipType}
          >
            {editingRelationship ? 'Save Changes' : 'Add Relationship'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default RelationshipsTab;