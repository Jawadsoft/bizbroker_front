import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  Card,
  CardContent,
  IconButton,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Chip,
  Stack,
  FormHelperText,
  Tooltip,
  SelectChangeEvent,
} from '@mui/material';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import {
  Add as AddIcon,
  Event as EventIcon,
  EventBusy as EventBusyIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Close as CloseIcon,
  VideoCall as VideoCallIcon,
  Phone as PhoneIcon,
  PersonPin as PersonPinIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { format } from 'date-fns';


// Define appointment types
interface Appointment {
  id: string;
  title: string;
  clientId: string;
  clientName: string;
  date: Date;
  startTime: Date;
  endTime: Date;
  type: 'in-person' | 'video' | 'phone';
  location?: string;
  notes?: string;
  status: 'scheduled' | 'cancelled' | 'completed';
}

// Sample client data
interface Client {
  id: string;
  name: string;
}

const clients: Client[] = [
  { id: '1', name: 'Saud Khalid' },
  { id: '2', name: 'Roger Santos' },
  { id: '3', name: 'Maria Johnson' },
  { id: '4', name: 'Alex Wu' },
];

const AppointmentsTab: React.FC = () => {
  // State for appointments
  const [appointments, setAppointments] = useState<Appointment[]>([
    // Sample appointment - remove or comment out to test empty state
    /*
    {
      id: '1',
      title: 'Initial Consultation',
      clientId: '1',
      clientName: 'Saud Khalid',
      date: new Date(2025, 4, 15, 10, 0),
      startTime: new Date(2025, 4, 15, 10, 0),
      endTime: new Date(2025, 4, 15, 11, 0),
      type: 'video',
      notes: 'Discuss healthcare business acquisition opportunities',
      status: 'scheduled',
    }
    */
  ]);

  // State for dialog
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogMode, setDialogMode] = useState<'create' | 'edit'>('create');
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  
  // Form state
  const [formData, setFormData] = useState<{
    title: string;
    clientId: string;
    date: Date | null;
    startTime: Date | null;
    endTime: Date | null;
    type: 'in-person' | 'video' | 'phone';
    location: string;
    notes: string;
  }>({
    title: '',
    clientId: '',
    date: null,
    startTime: null,
    endTime: null,
    type: 'video',
    location: '',
    notes: '',
  });

  // Form validation
  const [formErrors, setFormErrors] = useState({
    title: false,
    clientId: false,
    startTime: false,
    endTime: false,
  });

  const validateForm = () => {
    const errors = {
      title: !formData.title,
      clientId: !formData.clientId,
      startTime: !formData.startTime,
      endTime: !formData.endTime,
    };
    
    setFormErrors(errors);
    return !Object.values(errors).some(error => error);
  };

  // Dialog handlers
  const handleOpenCreateDialog = () => {
    setDialogMode('create');
    setFormData({
      title: '',
      clientId: '',
      date: new Date(),
      startTime: new Date(),
      endTime: new Date(new Date().getTime() + 60 * 60 * 1000),
      type: 'video',
      location: '',
      notes: '',
    });
    setOpenDialog(true);
  };

  const handleOpenEditDialog = (appointment: Appointment) => {
    setDialogMode('edit');
    setSelectedAppointment(appointment);
    setFormData({
      title: appointment.title,
      clientId: appointment.clientId,
      date: appointment.date,
      startTime: appointment.startTime,
      endTime: appointment.endTime,
      type: appointment.type,
      location: appointment.location || '',
      notes: appointment.notes || '',
    });
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedAppointment(null);
  };

  // Form handlers
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }> | SelectChangeEvent<string>
  ) => {
    const { name, value } = e.target;
    if (name) {
      setFormData({
        ...formData,
        [name]: value,
      });

      // Clear error when field is filled
      if (formErrors[name as keyof typeof formErrors]) {
        setFormErrors({
          ...formErrors,
          [name]: false,
        });
      }
    }
  };

  const handleDateChange = (date: Date | null, fieldName: string) => {
    setFormData({
      ...formData,
      [fieldName]: date,
    });
  };

  // Save appointment
  const handleSaveAppointment = () => {
    if (!validateForm()) {
      return;
    }
    
    // Find client name based on selected clientId
    const client = clients.find(c => c.id === formData.clientId);
    
    if (dialogMode === 'create') {
      // Create new appointment
      const newAppointment: Appointment = {
        id: `app-${Date.now()}`,
        title: formData.title,
        clientId: formData.clientId,
        clientName: client?.name || 'Unknown Client',
        date: formData.date || new Date(),
        startTime: formData.startTime || new Date(),
        endTime: formData.endTime || new Date(),
        type: formData.type,
        location: formData.location,
        notes: formData.notes,
        status: 'scheduled',
      };
      
      setAppointments([...appointments, newAppointment]);
    } else if (dialogMode === 'edit' && selectedAppointment) {
      // Update existing appointment
      const updatedAppointments = appointments.map(app => 
        app.id === selectedAppointment.id 
          ? {
              ...app,
              title: formData.title,
              clientId: formData.clientId,
              clientName: client?.name || 'Unknown Client',
              date: formData.date || new Date(),
              startTime: formData.startTime || new Date(),
              endTime: formData.endTime || new Date(),
              type: formData.type,
              location: formData.location,
              notes: formData.notes,
            }
          : app
      );
      
      setAppointments(updatedAppointments);
    }
    
    handleCloseDialog();
  };

  // Cancel appointment
  const handleCancelAppointment = (appointmentId: string) => {
    const updatedAppointments = appointments.map(app => 
      app.id === appointmentId 
        ? { ...app, status: 'cancelled' as const }
        : app
    );
    
    setAppointments(updatedAppointments);
  };

  // Delete appointment
  const handleDeleteAppointment = (appointmentId: string) => {
    const updatedAppointments = appointments.filter(app => app.id !== appointmentId);
    setAppointments(updatedAppointments);
  };

  // Get icon for appointment type
  const getAppointmentTypeIcon = (type: 'in-person' | 'video' | 'phone') => {
    switch (type) {
      case 'in-person':
        return <PersonPinIcon />;
      case 'video':
        return <VideoCallIcon />;
      case 'phone':
        return <PhoneIcon />;
      default:
        return <EventIcon />;
    }
  };

  // Format date for display
  const formatAppointmentDate = (date: Date) => {
    return format(date, 'MMM d, yyyy');
  };

  // Format time for display
  const formatAppointmentTime = (date: Date) => {
    return format(date, 'h:mm a');
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Appointments</Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={handleOpenCreateDialog}
          sx={{ borderRadius: 2, bgcolor: '#305464' }}
        >
          New Appointment
        </Button>
      </Box>

      {appointments.length === 0 ? (
        <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'rgb(225, 228, 232)' }}>
          <EventBusyIcon sx={{ fontSize: 48, color: '#305464', opacity: 0.6, mb: 2 }} />
          <Typography variant="body1" color="text.secondary" gutterBottom>
            No upcoming appointments
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Schedule a new appointment with the client by clicking the "New Appointment" button.
          </Typography>
        </Paper>
      ) : (
        <Stack spacing={2}>
          {appointments.map((appointment) => (
            <Card 
              key={appointment.id}
              variant="outlined"
              sx={{
                borderLeft: 4, 
                borderLeftColor: appointment.status === 'cancelled' ? '#d32f2f' : '#305464',
                opacity: appointment.status === 'cancelled' ? 0.7 : 1,
              }}
            >
              <CardContent sx={{ p: 2 }}>
                <Grid container spacing={2}>
                  <Grid size={{xs: 12, sm: 7}}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
                      {getAppointmentTypeIcon(appointment.type)}
                      <Box sx={{ ml: 1 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                          {appointment.title}
                          {appointment.status === 'cancelled' && (
                            <Chip 
                              size="small" 
                              label="Cancelled" 
                              color="error" 
                              sx={{ ml: 1, height: 20 }} 
                            />
                          )}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          With {appointment.clientName}
                        </Typography>
                      </Box>
                    </Box>
                    
                    {appointment.notes && (
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 1 }}>
                        {appointment.notes}
                      </Typography>
                    )}
                  </Grid>
                  
                  <Grid sx={{xs: 12, sm:3}} >
                    <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                      {formatAppointmentDate(appointment.date)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {formatAppointmentTime(appointment.startTime)} - {formatAppointmentTime(appointment.endTime)}
                    </Typography>
                    
                    {appointment.location && (
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {appointment.location}
                      </Typography>
                    )}
                  </Grid>
                  
                  <Grid  size={{xs: 12, sm:2}}  sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                    {appointment.status !== 'cancelled' && (
                      <>
                        <Tooltip title="Edit">
                          <IconButton 
                            size="small" 
                            color="primary" 
                            onClick={() => handleOpenEditDialog(appointment)}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Cancel">
                          <IconButton 
                            size="small" 
                            color="error" 
                            onClick={() => handleCancelAppointment(appointment.id)}
                          >
                            <EventBusyIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </>
                    )}
                    <Tooltip title="Delete">
                      <IconButton 
                        size="small" 
                        onClick={() => handleDeleteAppointment(appointment.id)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}

      {/* Appointment Form Dialog */}
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          {dialogMode === 'create' ? 'Schedule New Appointment' : 'Edit Appointment'}
          <IconButton
            aria-label="close"
            onClick={handleCloseDialog}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        
        <DialogContent dividers>
          <Grid container spacing={3}>
            <Grid size={{xs: 12, sm: 6}} >
              <TextField
                name="title"
                label="Appointment Title"
                fullWidth
                required
                value={formData.title}
                onChange={handleInputChange}
                error={formErrors.title}
                helperText={formErrors.title ? "Title is required" : ""}
                margin="normal"
              />
            </Grid>
            
            <Grid size={{xs: 12, sm: 6}} >
              <FormControl fullWidth required error={formErrors.clientId} margin="normal">
                <InputLabel id="client-select-label">Client</InputLabel>
                <Select
                  labelId="client-select-label"
                  id="client-select"
                  name="clientId"
                  value={formData.clientId}
                  label="Client"
                  onChange={handleInputChange}
                >
                  {clients.map((client) => (
                    <MenuItem key={client.id} value={client.id}>
                      {client.name}
                    </MenuItem>
                  ))}
                </Select>
                {formErrors.clientId && <FormHelperText>Client is required</FormHelperText>}
              </FormControl>
            </Grid>

            <Grid  size={{xs: 12, sm:4}}>
              <Box sx={{ mt: 2, mb: 1 }}>
                <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                  Date
                </Typography>
                <DatePicker
                  selected={formData.date}
                  onChange={(date: Date | null) => handleDateChange(date, 'date')}
                  dateFormat="MMMM d, yyyy"
                  className="react-datepicker-custom"
                  wrapperClassName="datePicker"
                  customInput={
                    <TextField 
                      fullWidth
                      size="small"
                      sx={{ width: '100%' }}
                    />
                  }
                />
              </Box>
            </Grid>
            
            <Grid size={{xs: 12, sm: 4}}>
              <Box sx={{ mt: 2, mb: 1 }}>
                <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                  Start Time*
                </Typography>
                <DatePicker
                  selected={formData.startTime}
                  onChange={(date: Date | null) => handleDateChange(date, 'startTime')}
                  showTimeSelect
                  showTimeSelectOnly
                  timeIntervals={15}
                  timeCaption="Time"
                  dateFormat="h:mm aa"
                  className={`react-datepicker-custom ${formErrors.startTime ? 'error' : ''}`}
                  wrapperClassName="datePicker"
                  customInput={
                    <TextField 
                      fullWidth
                      size="small"
                      error={formErrors.startTime}
                      helperText={formErrors.startTime ? "Start time is required" : ""}
                      sx={{ width: '100%' }}
                    />
                  }
                />
              </Box>
            </Grid>
            
            <Grid size={{xs: 12, sm: 4}}>
              <Box sx={{ mt: 2, mb: 1 }}>
                <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                  End Time*
                </Typography>
                <DatePicker
                  selected={formData.endTime}
                  onChange={(date: Date | null) => handleDateChange(date, 'endTime')}
                  showTimeSelect
                  showTimeSelectOnly
                  timeIntervals={15}
                  timeCaption="Time"
                  dateFormat="h:mm aa"
                  className={`react-datepicker-custom ${formErrors.endTime ? 'error' : ''}`}
                  wrapperClassName="datePicker"
                  customInput={
                    <TextField 
                      fullWidth
                      size="small"
                      error={formErrors.endTime}
                      helperText={formErrors.endTime ? "End time is required" : ""}
                      sx={{ width: '100%' }}
                    />
                  }
                />
              </Box>
            </Grid>

            <Grid size={{xs: 12, sm: 6}} >
              <FormControl fullWidth margin="normal">
                <InputLabel id="type-select-label">Appointment Type</InputLabel>
                <Select
                  labelId="type-select-label"
                  id="type-select"
                  name="type"
                  value={formData.type}
                  label="Appointment Type"
                  onChange={handleInputChange}
                >
                  <MenuItem value="video">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <VideoCallIcon sx={{ mr: 1 }} /> Video Call
                    </Box>
                  </MenuItem>
                  <MenuItem value="phone">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <PhoneIcon sx={{ mr: 1 }} /> Phone Call
                    </Box>
                  </MenuItem>
                  <MenuItem value="in-person">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <PersonPinIcon sx={{ mr: 1 }} /> In-Person
                    </Box>
                  </MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid size={{xs: 12, sm: 6}} >
              <TextField
                name="location"
                label="Location / Meeting Link"
                fullWidth
                value={formData.location}
                onChange={handleInputChange}
                margin="normal"
                placeholder={
                  formData.type === 'video' 
                    ? 'Zoom/Google Meet link' 
                    : formData.type === 'in-person' 
                      ? 'Physical address' 
                      : 'Phone number'
                }
              />
            </Grid>
            
            <Grid  size={{xs: 12}}  >
              <TextField
                name="notes"
                label="Notes"
                multiline
                rows={3}
                fullWidth
                value={formData.notes}
                onChange={handleInputChange}
                margin="normal"
                placeholder="Add any additional details about this appointment"
              />
            </Grid>
          </Grid>
        </DialogContent>
        
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleSaveAppointment}
            sx={{ bgcolor: '#305464' }}
          >
            {dialogMode === 'create' ? 'Schedule' : 'Update'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AppointmentsTab;