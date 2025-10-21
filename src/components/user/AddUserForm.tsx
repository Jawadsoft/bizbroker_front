import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  FormHelperText,
  Container,
  Card,
  CardContent,
  OutlinedInput,
  ListItemText,
  Checkbox,
  Stack,
  CircularProgress,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Save as SaveIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { userAPI } from 'src/services/api';

// Define form data interface matching backend expectations
interface AddUserFormData {
  firstName: string;
  lastName: string;
  title: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  businessName: string;
  leadSource: string;
  stage: string;
  agentId: string;
  preferredContact: string;
  tags: string[];
  assignedForms: string[];
}

// Sample forms data - these should ideally come from an API
const availableForms = [
  { id: 'form-1', name: 'Healthcare Buyer Questionnaire' },
  { id: 'form-2', name: 'Insurance Preference Form' },
  { id: 'form-3', name: 'Provider Selection Form' },
  { id: 'form-4', name: 'Medical History Form' },
  { id: 'form-5', name: 'Coverage Needs Assessment' },
  { id: 'form-6', name: 'Budget Planning Worksheet' },
];

// Sample agents data - these should ideally come from an API
const agents = [
  { id: 'agent-1', name: 'Roger Santos' },
  { id: 'agent-2', name: 'Sarah Johnson' },
  { id: 'agent-3', name: 'Michael Chen' },
  { id: 'agent-4', name: 'Aisha Patel' },
];

// Sample tags
const availableTags = [
  'Active', 'New Lead', 'High Priority', 'Family Plan', 'Individual Plan',
  'Medicare', 'Dental', 'Vision', 'New Orleans', 'Referral', 'Website Lead'
];

// Lead sources
const leadSources = [
  'Website', 'Referral', 'Cold Call', 'Advertisement', 'Social Media', 'Event', 'Partner', 'Other'
];

// Stages
const stages = [
  'New Lead', 'Lead Active', 'Qualified', 'Proposal Sent', 'Contract Sent', 'Closed Won', 'Closed Lost'
];

// Contact methods
const contactMethods = [
  'Email', 'Phone', 'SMS', 'Mail', 'Any'
];

// States
const states = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
];

interface AddUserFormProps {
  onCancel?: () => void;
  onSuccess?: () => void;
}

const AddUserForm: React.FC<AddUserFormProps> = ({ onCancel, onSuccess }) => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error'
  });
  
  const { 
    control, 
    handleSubmit, 
    formState: { errors },
    reset,
    setError
  } = useForm<AddUserFormData>({
    defaultValues: {
      firstName: '',
      lastName: '',
      title: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      businessName: '',
      leadSource: '',
      stage: 'New Lead',
      agentId: '',
      preferredContact: 'Email',
      tags: [],
      assignedForms: [],
    }
  });

  const onSubmit = async (data: AddUserFormData) => {
    setSubmitting(true);
    
    try {
      const response = await userAPI.createUser(data);
      
      // Success! Show success message
      setSnackbar({
        open: true,
        message: response.message || 'User created successfully and onboarding email sent!',
        severity: 'success'
      });
      
      // Reset form
      reset();
      
      // Call the onSuccess callback if provided
      if (onSuccess) {
        onSuccess();
      } else {
        // Navigate back to users list after a short delay
        setTimeout(() => {
          navigate('/admin/users');
        }, 2000);
      }
      
    } catch (error: any) {
      console.error('Error creating user:', error);
      
      // Handle validation errors from backend
      if (error.response?.data?.error && Array.isArray(error.response.data.error)) {
        // Zod validation errors
        error.response.data.error.forEach((err: any) => {
          if (err.path && err.path.length > 0) {
            setError(err.path[0] as keyof AddUserFormData, {
              type: 'server',
              message: err.message
            });
          }
        });
      } else {
        // General error
        setSnackbar({
          open: true,
          message: error.response?.data?.error || 'Failed to create user. Please try again.',
          severity: 'error'
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/admin/users');
    }
  };

  const ITEM_HEIGHT = 48;
  const ITEM_PADDING_TOP = 8;
  const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  };

  return (
    <Container>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" mt={2} color="#1A1A1A" fontWeight="bold">
          Add New User
        </Typography>
      </Box>
      
      <Box bgcolor='#fff' borderRadius={2} p={2}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={3}>
            {/* Left Column - Personal Information */}
            <Grid size={{xs:12, md:8}}>
              <Stack spacing={3}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 3 }}>
                      Personal Information
                    </Typography>
                    
                    <Grid container spacing={2}>
                      <Grid size={{xs:12, sm:6}}>
                        <Controller
                          name="firstName"
                          control={control}
                          rules={{ required: 'First name is required' }}
                          render={({ field }: any) => (
                            <TextField
                              {...field}
                              label="First Name"
                              fullWidth
                              error={!!errors.firstName}
                              helperText={errors.firstName?.message}
                              required
                              disabled={submitting}
                            />
                          )}
                        />
                      </Grid>
                      
                      <Grid size={{xs:12, sm:6}}>
                        <Controller
                          name="lastName"
                          control={control}
                          rules={{ required: 'Last name is required' }}
                          render={({ field }: any) => (
                            <TextField
                              {...field}
                              label="Last Name"
                              fullWidth
                              error={!!errors.lastName}
                              helperText={errors.lastName?.message}
                              required
                              disabled={submitting}
                            />
                          )}
                        />
                      </Grid>
                      
                      <Grid size={{xs:12}}>
                        <Controller
                          name="title"
                          control={control}
                          render={({ field }: any) => (
                            <TextField
                              {...field}
                              label="Job Title"
                              fullWidth
                              placeholder="e.g. CEO, Manager, etc."
                              disabled={submitting}
                            />
                          )}
                        />
                      </Grid>
                      
                      <Grid size={{xs:12, sm:6}}>
                        <Controller
                          name="email"
                          control={control}
                          rules={{ 
                            required: 'Email is required',
                            pattern: {
                              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                              message: 'Invalid email address'
                            }
                          }}
                          render={({ field }: any) => (
                            <TextField
                              {...field}
                              label="Email"
                              type="email"
                              fullWidth
                              error={!!errors.email}
                              helperText={errors.email?.message}
                              required
                              disabled={submitting}
                            />
                          )}
                        />
                      </Grid>
                      
                      <Grid size={{xs:12, sm:6}}>
                        <Controller
                          name="phone"
                          control={control}
                          rules={{ 
                            pattern: {
                              value: /^(\+\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/,
                              message: 'Invalid phone number'
                            }
                          }}
                          render={({ field }: any) => (
                            <TextField
                              {...field}
                              label="Phone"
                              fullWidth
                              placeholder="(123) 456-7890"
                              error={!!errors.phone}
                              helperText={errors.phone?.message}
                              disabled={submitting}
                            />
                          )}
                        />
                      </Grid>

                      <Grid size={{xs:12}}>
                        <Controller
                          name="businessName"
                          control={control}
                          render={({ field }: any) => (
                            <TextField
                              {...field}
                              label="Business Name"
                              fullWidth
                              disabled={submitting}
                            />
                          )}
                        />
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
                
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 3 }}>
                      Address
                    </Typography>
                    
                    <Grid container spacing={2}>
                      <Grid size={{xs:12}}>
                        <Controller
                          name="address"
                          control={control}
                          render={({ field }: any) => (
                            <TextField
                              {...field}
                              label="Street Address"
                              fullWidth
                              disabled={submitting}
                            />
                          )}
                        />
                      </Grid>
                      
                      <Grid size={{xs:12, sm:6}}>
                        <Controller
                          name="city"
                          control={control}
                          render={({ field }: any) => (
                            <TextField
                              {...field}
                              label="City"
                              fullWidth
                              disabled={submitting}
                            />
                          )}
                        />
                      </Grid>
                      
                      <Grid size={{xs:12, sm:3}}>
                        <Controller
                          name="state"
                          control={control}
                          render={({ field }: any) => (
                            <FormControl fullWidth>
                              <InputLabel>State</InputLabel>
                              <Select
                                {...field}
                                label="State"
                                disabled={submitting}
                              >
                                {states.map(state => (
                                  <MenuItem key={state} value={state}>
                                    {state}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          )}
                        />
                      </Grid>
                      
                      <Grid size={{xs:12, sm:3}}>
                        <Controller
                          name="zipCode"
                          control={control}
                          rules={{ 
                            pattern: {
                              value: /^\d{5}(-\d{4})?$/,
                              message: 'Invalid ZIP code'
                            }
                          }}
                          render={({ field }: any) => (
                            <TextField
                              {...field}
                              label="ZIP Code"
                              fullWidth
                              error={!!errors.zipCode}
                              helperText={errors.zipCode?.message}
                              disabled={submitting}
                            />
                          )}
                        />
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
                
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 3 }}>
                      Assigned Forms
                    </Typography>
                    
                    <Controller
                      name="assignedForms"
                      control={control}
                      render={({ field }: any) => (
                        <FormControl fullWidth>
                          <InputLabel>Assign Forms</InputLabel>
                          <Select
                            {...field}
                            multiple
                            input={<OutlinedInput label="Assign Forms" />}
                            renderValue={(selected) => (
                              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                {(selected as string[]).map((formId: React.Key | null | undefined) => {
                                  const form = availableForms.find(f => f.id === formId);
                                  return (
                                    <Chip 
                                      key={formId} 
                                      label={form?.name} 
                                      size="small"
                                      sx={{ 
                                        bgcolor: '#E0F2FE', 
                                        color: '#0284C7',
                                        fontWeight: 500,
                                      }}
                                    />
                                  );
                                })}
                              </Box>
                            )}
                            MenuProps={MenuProps}
                            disabled={submitting}
                          >
                            {availableForms.map((form) => (
                              <MenuItem key={form.id} value={form.id}>
                                <Checkbox checked={field.value.indexOf(form.id) > -1} />
                                <ListItemText primary={form.name} />
                              </MenuItem>
                            ))}
                          </Select>
                          <FormHelperText>
                            Select forms to assign to this user
                          </FormHelperText>
                        </FormControl>
                      )}
                    />
                  </CardContent>
                </Card>
              </Stack>
            </Grid>
            
            {/* Right Column - Settings & Metadata */}
            <Grid size={{xs:12, md: 4}}>
              <Stack spacing={3}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 3 }}>
                      User Settings
                    </Typography>
                    
                    <Stack spacing={2}>
                      <Controller
                        name="stage"
                        control={control}
                        rules={{ required: 'Stage is required' }}
                        render={({ field }: any) => (
                          <FormControl fullWidth>
                            <InputLabel>Stage</InputLabel>
                            <Select
                              {...field}
                              label="Stage"
                              error={!!errors.stage}
                              disabled={submitting}
                            >
                              {stages.map(stage => (
                                <MenuItem key={stage} value={stage}>
                                  {stage}
                                </MenuItem>
                              ))}
                            </Select>
                            {errors.stage && (
                              <FormHelperText error>{errors.stage.message}</FormHelperText>
                            )}
                          </FormControl>
                        )}
                      />
                      
                      <Controller
                        name="agentId"
                        control={control}
                        render={({ field }: any) => (
                          <FormControl fullWidth>
                            <InputLabel>Assign Agent</InputLabel>
                            <Select
                              {...field}
                              label="Assign Agent"
                              disabled={submitting}
                            >
                              {agents.map(agent => (
                                <MenuItem key={agent.id} value={agent.id}>
                                  {agent.name}
                                </MenuItem>
                              ))}
                            </Select>
                            <FormHelperText>
                              Agent responsible for this user
                            </FormHelperText>
                          </FormControl>
                        )}
                      />
                      
                      <Controller
                        name="leadSource"
                        control={control}
                        render={({ field }: any) => (
                          <FormControl fullWidth>
                            <InputLabel>Lead Source</InputLabel>
                            <Select
                              {...field}
                              label="Lead Source"
                              disabled={submitting}
                            >
                              {leadSources.map(source => (
                                <MenuItem key={source} value={source}>
                                  {source}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        )}
                      />
                      
                      <Controller
                        name="preferredContact"
                        control={control}
                        render={({ field }: any) => (
                          <FormControl fullWidth>
                            <InputLabel>Preferred Contact Method</InputLabel>
                            <Select
                              {...field}
                              label="Preferred Contact Method"
                              disabled={submitting}
                            >
                              {contactMethods.map(method => (
                                <MenuItem key={method} value={method}>
                                  {method}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        )}
                      />
                    </Stack>
                  </CardContent>
                </Card>
                
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 3 }}>
                      Tags
                    </Typography>
                    
                    <Controller
                      name="tags"
                      control={control}
                      render={({ field }: any) => (
                        <FormControl fullWidth>
                          <InputLabel>Tags</InputLabel>
                          <Select
                            {...field}
                            multiple
                            input={<OutlinedInput label="Tags" />}
                            renderValue={(selected) => (
                              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                {(selected as string[]).map((tag) => (
                                  <Chip 
                                    key={tag} 
                                    label={tag} 
                                    size="small"
                                    sx={{ 
                                      bgcolor: '#E0F2FE', 
                                      color: '#0284C7',
                                      fontWeight: 500,
                                    }}
                                  />
                                ))}
                              </Box>
                            )}
                            MenuProps={MenuProps}
                            disabled={submitting}
                          >
                            {availableTags.map((tag) => (
                              <MenuItem key={tag} value={tag}>
                                <Checkbox checked={field.value.indexOf(tag) > -1} />
                                <ListItemText primary={tag} />
                              </MenuItem>
                            ))}
                          </Select>
                          <FormHelperText>
                            Add tags to categorize this user
                          </FormHelperText>
                        </FormControl>
                      )}
                    />
                  </CardContent>
                </Card>
              </Stack>
            </Grid>
          </Grid>
          
          <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
            <Button 
              variant="outlined" 
              onClick={handleCancel}
              startIcon={<CloseIcon />}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button 
              variant="contained" 
              type="submit"
              startIcon={submitting ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
              disabled={submitting}
              sx={{
                backgroundColor: '#305464',
                '&:hover': {
                  backgroundColor: '#2C3E50',
                },
              }}
            >
              {submitting ? 'Creating User...' : 'Create User'}
            </Button>
          </Box>
        </form>
      </Box>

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

export default AddUserForm;