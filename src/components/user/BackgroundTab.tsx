import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  TextField,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Card,
  CardContent,
  CardActions,
  Stack,
  Chip,
  Divider,
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  EventNote as EventNoteIcon,
} from '@mui/icons-material';

interface BackgroundEntry {
  id: string;
  date: string;
  title: string;
  description: string;
  tags: string[];
}

const BackgroundTab: React.FC = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [editingEntry, setEditingEntry] = useState<BackgroundEntry | null>(null);
  
  // Sample background data
  const [backgroundEntries, setBackgroundEntries] = useState<BackgroundEntry[]>([
    {
      id: '1',
      date: '2025-03-15',
      title: 'Initial Consultation',
      description: 'First meeting with client to discuss healthcare needs. Client is looking for comprehensive family coverage with dental and vision options.',
      tags: ['Consultation', 'Family Plan'],
    },
    {
      id: '2',
      date: '2025-04-01',
      title: 'Follow-up Call',
      description: 'Discussed budget constraints and priority coverage areas. Client prefers Blue Cross network providers and needs coverage for existing conditions.',
      tags: ['Call Log', 'Budget', 'Provider Preference'],
    },
  ]);

  const [newEntry, setNewEntry] = useState<BackgroundEntry>({
    id: '',
    date: '',
    title: '',
    description: '',
    tags: [],
  });

  const [newTag, setNewTag] = useState('');

  const handleOpenDialog = (entry?: BackgroundEntry) => {
    if (entry) {
      setEditingEntry(entry);
      setNewEntry({ ...entry });
    } else {
      setEditingEntry(null);
      setNewEntry({
        id: `bg-${backgroundEntries.length + 1}`,
        date: new Date().toISOString().split('T')[0],
        title: '',
        description: '',
        tags: [],
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setNewTag('');
  };

  const handleSaveEntry = () => {
    if (editingEntry) {
      // Update existing entry
      setBackgroundEntries(backgroundEntries.map(entry => 
        entry.id === editingEntry.id ? newEntry : entry
      ));
    } else {
      // Add new entry
      setBackgroundEntries([...backgroundEntries, newEntry]);
    }
    setOpenDialog(false);
    setNewTag('');
  };

  const handleDeleteEntry = (id: string) => {
    setBackgroundEntries(backgroundEntries.filter(entry => entry.id !== id));
  };

  const handleInputChange = (field: keyof BackgroundEntry, value: string) => {
    setNewEntry({
      ...newEntry,
      [field]: value,
    });
  };

  const handleAddTag = () => {
    if (newTag.trim() !== '' && !newEntry.tags.includes(newTag.trim())) {
      setNewEntry({
        ...newEntry,
        tags: [...newEntry.tags, newTag.trim()],
      });
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setNewEntry({
      ...newEntry,
      tags: newEntry.tags.filter(tag => tag !== tagToRemove),
    });
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Background Information</Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
          sx={{ borderRadius: 2 }}
        >
          Add Entry
        </Button>
      </Box>

      {backgroundEntries.length === 0 ? (
        <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            No background information added yet
          </Typography>
          <Button 
            variant="outlined" 
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
            sx={{ mt: 2 }}
          >
            Add Background Entry
          </Button>
        </Paper>
      ) : (
        <Stack spacing={2}>
          {backgroundEntries.map((entry) => (
            <Card key={entry.id} variant="outlined">
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      {formatDate(entry.date)}
                    </Typography>
                    <Typography variant="h6" sx={{ mt: 0.5 }}>
                      {entry.title}
                    </Typography>
                  </Box>
                  <Box>
                    <IconButton 
                      size="small" 
                      onClick={() => handleOpenDialog(entry)}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton 
                      size="small"
                      onClick={() => handleDeleteEntry(entry.id)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
                
                <Typography variant="body2" sx={{ my: 2 }}>
                  {entry.description}
                </Typography>
                
                {entry.tags.length > 0 && (
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                    {entry.tags.map((tag, index) => (
                      <Chip 
                        key={index} 
                        label={tag} 
                        size="small" 
                        sx={{ bgcolor: '#E0F2FE', color: '#0284C7' }}
                      />
                    ))}
                  </Box>
                )}
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}

      {/* Add/Edit Background Entry Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingEntry ? 'Edit Background Entry' : 'Add Background Entry'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                label="Date"
                type="date"
                value={newEntry.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
                fullWidth
                InputLabelProps={{
                  shrink: true,
                }}
              />
              <TextField
                fullWidth
                label="Title"
                value={newEntry.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="e.g. Initial Consultation, Call Log, Meeting Notes"
              />
            </Box>
            
            <TextField
              fullWidth
              label="Description"
              multiline
              rows={4}
              value={newEntry.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Enter detailed notes about the interaction or background information"
            />
            
            <Box>
              <Typography variant="subtitle2" gutterBottom>Tags</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <TextField
                  size="small"
                  placeholder="Add a tag"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                />
                <Button 
                  variant="outlined" 
                  onClick={handleAddTag}
                  disabled={newTag.trim() === ''}
                >
                  Add
                </Button>
              </Box>
              
              {newEntry.tags.length > 0 && (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                  {newEntry.tags.map((tag, index) => (
                    <Chip 
                      key={index} 
                      label={tag} 
                      size="small" 
                      onDelete={() => handleRemoveTag(tag)}
                      sx={{ bgcolor: '#E0F2FE', color: '#0284C7' }}
                    />
                  ))}
                </Box>
              )}
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleSaveEntry}
            disabled={!newEntry.title || !newEntry.date}
          >
            {editingEntry ? 'Save Changes' : 'Add Entry'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BackgroundTab;