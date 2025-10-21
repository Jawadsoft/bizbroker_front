import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  TextField,
  Divider,
  IconButton,
  Chip,
} from '@mui/material';
import {
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Add as AddIcon,
} from '@mui/icons-material';

interface DetailField {
  id: string;
  label: string;
  value: string;
  type: 'text' | 'date' | 'email' | 'phone' | 'address' | 'select';
  options?: string[];
}

const DetailsTab: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  
  // Sample details data
  const [detailFields, setDetailFields] = useState<DetailField[]>([
    {
      id: 'name',
      label: 'Full Name',
      value: 'Saud Khalid (Rivera)',
      type: 'text',
    },
    {
      id: 'title',
      label: 'Job Title',
      value: 'Lead Communication & New Orleans Rep',
      type: 'text',
    },
    {
      id: 'email',
      label: 'Email Address',
      value: 'saudkhalid@hcbpros.com',
      type: 'email',
    },
    {
      id: 'phone',
      label: 'Phone Number',
      value: '(323) 522-0150',
      type: 'phone',
    },
    {
      id: 'address',
      label: 'Address',
      value: '4234 Adams Ave, New Orleans, LA',
      type: 'address',
    },
    {
      id: 'preferred-contact',
      label: 'Preferred Contact Method',
      value: 'Email',
      type: 'select',
      options: ['Email', 'Phone', 'SMS'],
    },
    {
      id: 'lead-source',
      label: 'Lead Source',
      value: 'Referral',
      type: 'select',
      options: ['Website', 'Referral', 'Cold Call', 'Advertisement'],
    },
    {
      id: 'stage',
      label: 'Stage',
      value: 'CLD - Lead Active',
      type: 'select',
      options: ['New Lead', 'Lead Active', 'Qualified', 'Proposal Sent', 'Contract Sent'],
    },
  ]);

  const handleStartEditing = () => {
    setIsEditing(true);
  };

  const handleCancelEditing = () => {
    setIsEditing(false);
  };

  const handleSaveChanges = () => {
    // In a real application, you would save the changes to your backend
    setIsEditing(false);
  };

  const handleFieldChange = (id: string, value: string) => {
    setDetailFields(detailFields.map(field => 
      field.id === id ? { ...field, value } : field
    ));
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Details</Typography>
        {isEditing ? (
          <Box>
            <Button 
              variant="outlined" 
              startIcon={<CancelIcon />}
              onClick={handleCancelEditing}
              sx={{ mr: 1 }}
            >
              Cancel
            </Button>
            <Button 
              variant="contained" 
              startIcon={<SaveIcon />}
              onClick={handleSaveChanges}
            >
              Save
            </Button>
          </Box>
        ) : (
          <Button 
            variant="outlined" 
            startIcon={<EditIcon />}
            onClick={handleStartEditing}
          >
            Edit
          </Button>
        )}
      </Box>

      <Paper variant="outlined" sx={{ p: 3 }}>
        <Grid container spacing={3}>
          {detailFields.map((field) => (
            <Grid size={{xs: 12 , sm: 6}} key={field.id}>
              <Typography 
                variant="body2" 
                color="text.secondary"
                gutterBottom
              >
                {field.label}
              </Typography>
              
              {isEditing ? (
                field.type === 'select' ? (
                  <TextField
                    select
                    fullWidth
                    size="small"
                    value={field.value}
                    onChange={(e) => handleFieldChange(field.id, e.target.value)}
                    SelectProps={{
                      native: true,
                    }}
                  >
                    {field.options?.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </TextField>
                ) : (
                  <TextField
                    fullWidth
                    size="small"
                    type={field.type}
                    value={field.value}
                    onChange={(e) => handleFieldChange(field.id, e.target.value)}
                  />
                )
              ) : (
                <Typography variant="body1">{field.value}</Typography>
              )}
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Box>
          <Typography variant="subtitle2" gutterBottom>Tags</Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            <Chip 
              label="Active" 
              size="small" 
              sx={{ bgcolor: '#E0F2FE', color: '#0284C7' }}
              onDelete={isEditing ? () => {} : undefined}
            />
            <Chip 
              label="New Orleans" 
              size="small" 
              sx={{ bgcolor: '#E0F2FE', color: '#0284C7' }}
              onDelete={isEditing ? () => {} : undefined}
            />
            <Chip 
              label="Healthcare" 
              size="small" 
              sx={{ bgcolor: '#E0F2FE', color: '#0284C7' }}
              onDelete={isEditing ? () => {} : undefined}
            />
            {isEditing && (
              <IconButton size="small" sx={{ bgcolor: '#E0F2FE', width: 24, height: 24 }}>
                <AddIcon fontSize="small" />
              </IconButton>
            )}
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default DetailsTab;