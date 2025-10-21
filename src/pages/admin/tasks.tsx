import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Stack,
  Paper,
  SelectChangeEvent,
} from '@mui/material';
import {
  Add as AddIcon,
  Close as CloseIcon,
  Flag as FlagIcon,
} from '@mui/icons-material';
import { GridColDef, GridRowsProp } from '@mui/x-data-grid';
// import { ReusableDataGrid } from './DataGrid';
import { ReusableDataGrid } from 'src/components/datagrid/Datagrid';

import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface Task {
  id: string;
  title: string;
  dueDate: string;
  assignee: string;
  priority: 'high' | 'medium' | 'low';
  status: 'completed' | 'in-progress' | 'pending';
  related: string;
}

// Dummy users for assignee dropdown
const users = [
  { id: 'user1', name: 'Roger Santos' },
  { id: 'user2', name: 'Maria Garcia' },
  { id: 'user3', name: 'John Smith' },
  { id: 'user4', name: 'Admin User' },
];

const TasksPage: React.FC = () => {
  const [openDialog, setOpenDialog] = useState(false);
  
  // New task form state
  const [newTask, setNewTask] = useState<Omit<Task, 'id'>>({
    title: '',
    dueDate: new Date().toISOString().split('T')[0],
    assignee: '',
    priority: 'medium',
    status: 'pending',
    related: '',
  });

  // Sample tasks data
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Send healthcare plan options',
      dueDate: '2025-04-30',
      assignee: 'Roger Santos',
      priority: 'high',
      status: 'in-progress',
      related: 'Plan Selection',
    },
    {
      id: '2',
      title: 'Follow up with client on documentation',
      dueDate: '2025-05-02',
      assignee: 'John Smith',
      priority: 'medium',
      status: 'pending',
      related: 'Onboarding',
    },
    {
      id: '3',
      title: 'Schedule call with healthcare provider',
      dueDate: '2025-05-05',
      assignee: 'Maria Garcia',
      priority: 'medium',
      status: 'pending',
      related: 'Provider Selection',
    },
    {
      id: '4',
      title: 'Review insurance policy details',
      dueDate: '2025-05-10',
      assignee: 'Admin User',
      priority: 'low',
      status: 'pending',
      related: 'Policy Review',
    },
  ]);

  const handleDialogOpen = () => {
    setOpenDialog(true);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    // Reset form
    setNewTask({
      title: '',
      dueDate: new Date().toISOString().split('T')[0],
      assignee: '',
      priority: 'medium',
      status: 'pending',
      related: '',
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>) => {
    const { name, value } = e.target;
    setNewTask((prev) => ({
      ...prev,
      [name as string]: value,
    }));
  };

  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    const { name, value } = event.target;
    setNewTask((prev) => ({
      ...prev,
      [name as string]: value,
    }));
  };

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setNewTask((prev) => ({
//       ...prev,
//       [name as string]: value,
//     }));
//   };

  const handleDateChange = (date: Date | null) => {
    if (date) {
      setNewTask((prev) => ({
        ...prev,
        dueDate: date.toISOString().split('T')[0],
      }));
    }
  };

  const handleAddTask = () => {
    const newId = (tasks.length + 1).toString();
    setTasks([...tasks, { id: newId, ...newTask }]);
    handleDialogClose();
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return '#EF4444';
      case 'medium':
        return '#F59E0B';
      case 'low':
        return '#10B981';
      default:
        return '#6B7280';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#10B981';
      case 'in-progress':
        return '#3B82F6';
      case 'pending':
        return '#F59E0B';
      default:
        return '#6B7280';
    }
  };

  // Define columns for DataGrid
  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'title', headerName: 'Task', width: 250 },
    { 
      field: 'dueDate', 
      headerName: 'Due Date', 
      width: 120,
      valueFormatter: (params: { value: string }) => {
        return new Date(params.value).toLocaleDateString();
      }
    },
    { field: 'assignee', headerName: 'Assignee', width: 150 },
    { 
      field: 'priority', 
      headerName: 'Priority', 
      width: 120,
      renderCell: (params) => (
        <Chip
          size="small"
          label={params.value}
          icon={<FlagIcon style={{ color: getPriorityColor(params.value as string) }} />}
          sx={{
            bgcolor: `${getPriorityColor(params.value as string)}20`,
            color: getPriorityColor(params.value as string),
            borderRadius: 1,
            textTransform: 'capitalize',
          }}
        />
      )
    },
    { 
      field: 'status', 
      headerName: 'Status', 
      width: 130,
      renderCell: (params) => (
        <Chip
          size="small"
          label={params.value}
          sx={{
            bgcolor: `${getStatusColor(params.value as string)}20`,
            color: getStatusColor(params.value as string),
            borderRadius: 1,
            textTransform: 'capitalize',
          }}
        />
      )
    },
    { field: 'related', headerName: 'Related To', width: 150 },
  ];

  // Add custom styles for react-datepicker
  const datePickerStyles = `
    .react-datepicker-wrapper {
      width: 100%;
    }
    .react-datepicker__input-container {
      width: 100%;
    }
    .react-datepicker__input-container input {
      width: 100%;
      height: 40px;
      padding: 0 14px;
      border: 1px solid rgba(0, 0, 0, 0.23);
      border-radius: 4px;
      font-size: 1rem;
    }
  `;

  return (
    <Box sx={{ p: 3 }}>
      {/* Add styles for datepicker */}
      <style>{datePickerStyles}</style>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" color="#1A1A1A">Tasks Management</Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={handleDialogOpen}
          sx={{ 
            bgcolor: '#305464', 
            '&:hover': { bgcolor: '#2C3E50' },
            borderRadius: 2,
          }}
        >
          Add New Task
        </Button>
      </Box>

      <Paper 
        elevation={0} 
        sx={{ 
          height: 'calc(100vh - 200px)', 
          width: '100%', 
          bgcolor: 'rgb(225, 228, 232)', 
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        <ReusableDataGrid rows={tasks} columns={columns} />
      </Paper>

      {/* Add Task Dialog */}
      <Dialog open={openDialog} onClose={handleDialogClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            Add New Task
            <IconButton onClick={handleDialogClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
          </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Task Title"
              name="title"
              value={newTask.title}
              onChange={handleInputChange}
              variant="outlined"
            />
            
            <FormControl fullWidth>
              <InputLabel shrink>Due Date</InputLabel>
              <Box sx={{ mt: 2 }}>
                <DatePicker
                  selected={new Date(newTask.dueDate)}
                  onChange={handleDateChange}
                  dateFormat="MM/dd/yyyy"
                  customInput={
                    <TextField 
                      fullWidth 
                      variant="outlined"
                      size="small"
                    />
                  }
                />
              </Box>
            
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Assignee</InputLabel>
              <Select
                name="assignee"
                value={newTask.assignee}
                label="Assignee"
                onChange={handleSelectChange}
              >
                {users.map(user => (
                  <MenuItem key={user.id} value={user.name}>{user.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            
            <FormControl fullWidth>
              <InputLabel>Priority</InputLabel>
              <Select
                name="priority"
                value={newTask.priority}
                label="Priority"
                onChange={handleSelectChange}
              >
                <MenuItem value="high">High</MenuItem>
                <MenuItem value="medium">Medium</MenuItem>
                <MenuItem value="low">Low</MenuItem>
              </Select>
            </FormControl>
            
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                name="status"
                value={newTask.status}
                label="Status"
                onChange={handleSelectChange}
              >
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="in-progress">In Progress</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
              </Select>
            </FormControl>
            
            <TextField
              fullWidth
              label="Related To"
              name="related"
              value={newTask.related}
              onChange={handleInputChange}
              variant="outlined"
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={handleDialogClose} 
            color="inherit"
            variant="outlined"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleAddTask} 
            variant="contained"
            sx={{ bgcolor: '#305464', '&:hover': { bgcolor: '#2C3E50' } }}
            disabled={!newTask.title || !newTask.assignee}
          >
            Add Task
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TasksPage;