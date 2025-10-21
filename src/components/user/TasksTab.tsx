// import React, { useState } from 'react';
// import {
//   Box,
//   Typography,
//   Button,
//   Paper,
//   Checkbox,
//   Chip,
//   Divider,
//   Avatar,
//   IconButton,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TextField,
//   InputAdornment,
//   Stack,
// } from '@mui/material';
// import {
//   Add as AddIcon,
//   Search as SearchIcon,
//   FilterList as FilterListIcon,
//   MoreVert as MoreVertIcon,
//   Flag as FlagIcon,
//   AccessTime as AccessTimeIcon,
// } from '@mui/icons-material';

// interface Task {
//   id: string;
//   title: string;
//   dueDate: string;
//   assignee: string;
//   priority: 'high' | 'medium' | 'low';
//   status: 'completed' | 'in-progress' | 'pending';
//   related: string;
// }

// const TasksTab: React.FC = () => {
//   const [searchQuery, setSearchQuery] = useState('');

//   // Sample tasks data
//   const [tasks, setTasks] = useState<Task[]>([
//     {
//       id: '1',
//       title: 'Send healthcare plan options',
//       dueDate: '2025-04-30',
//       assignee: 'Roger Santos',
//       priority: 'high',
//       status: 'in-progress',
//       related: 'Plan Selection',
//     },
//     {
//       id: '2',
//       title: 'Follow up with client on documentation',
//       dueDate: '2025-05-02',
//       assignee: 'You',
//       priority: 'medium',
//       status: 'pending',
//       related: 'Onboarding',
//     },
//     {
//       id: '3',
//       title: 'Schedule call with healthcare provider',
//       dueDate: '2025-05-05',
//       assignee: 'Healthcare Team',
//       priority: 'medium',
//       status: 'pending',
//       related: 'Provider Selection',
//     },
//   ]);

//   const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setSearchQuery(event.target.value);
//   };

//   const filteredTasks = tasks.filter(task => 
//     task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     task.assignee.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     task.related.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   const toggleTaskStatus = (id: string) => {
//     setTasks(tasks.map(task => {
//       if (task.id === id) {
//         const newStatus = task.status === 'completed' ? 'pending' : 'completed';
//         return {...task, status: newStatus};
//       }
//       return task;
//     }));
//   };

//   const getPriorityColor = (priority: string) => {
//     switch (priority) {
//       case 'high':
//         return '#EF4444';
//       case 'medium':
//         return '#F59E0B';
//       case 'low':
//         return '#10B981';
//       default:
//         return '#6B7280';
//     }
//   };

//   return (
//     <Box>
//       <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
//         <Typography variant="h6">Tasks</Typography>
//         <Button 
//           variant="contained" 
//           startIcon={<AddIcon />}
//           sx={{ borderRadius: 2 }}
//         >
//           New Task
//         </Button>
//       </Box>

//       <Box sx={{ display: 'flex', mb: 3, gap: 2 }}>
//         <TextField
//           fullWidth
//           placeholder="Search tasks"
//           value={searchQuery}
//           onChange={handleSearchChange}
//           size="small"
//           InputProps={{
//             startAdornment: (
//               <InputAdornment position="start">
//                 <SearchIcon fontSize="small" />
//               </InputAdornment>
//             ),
//           }}
//         />
       
//       </Box>

//       {filteredTasks.length === 0 ? (
//         <Box sx={{ textAlign: 'center', py: 5 }}>
//           <Typography variant="body2" color="text.secondary">
//             No open tasks
//           </Typography>
//         </Box>
//       ) : (
//         <TableContainer component={Paper} variant="outlined">
//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell padding="checkbox" />
//                 <TableCell>Task</TableCell>
//                 <TableCell>Due Date</TableCell>
//                 <TableCell>Assignee</TableCell>
//                 <TableCell>Priority</TableCell>
//                 <TableCell>Related To</TableCell>
//                 <TableCell />
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {filteredTasks.map((task) => (
//                 <TableRow 
//                   key={task.id}
//                   sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
//                 >
//                   <TableCell padding="checkbox">
//                     <Checkbox
//                       checked={task.status === 'completed'}
//                       onChange={() => toggleTaskStatus(task.id)}
//                     />
//                   </TableCell>
//                   <TableCell>
//                     <Typography
//                       variant="body2"
//                       sx={{
//                         textDecoration: task.status === 'completed' ? 'line-through' : 'none',
//                         color: task.status === 'completed' ? 'text.secondary' : 'text.primary',
//                       }}
//                     >
//                       {task.title}
//                     </Typography>
//                   </TableCell>
//                   <TableCell>
//                     <Box sx={{ display: 'flex', alignItems: 'center' }}>
//                       <AccessTimeIcon 
//                         fontSize="small" 
//                         sx={{ mr: 1, color: 'text.secondary' }} 
//                       />
//                       <Typography variant="body2">
//                         {new Date(task.dueDate).toLocaleDateString()}
//                       </Typography>
//                     </Box>
//                   </TableCell>
//                   <TableCell>
//                     <Box sx={{ display: 'flex', alignItems: 'center' }}>
//                       <Avatar 
//                         sx={{ 
//                           width: 24, 
//                           height: 24, 
//                           fontSize: '0.75rem', 
//                           mr: 1,
//                           bgcolor: '#E0F2FE',
//                           color: '#0284C7',
//                         }}
//                       >
//                         {task.assignee === 'You' ? 'YO' : 
//                          task.assignee === 'Roger Santos' ? 'RS' : 'HT'}
//                       </Avatar>
//                       <Typography variant="body2">{task.assignee}</Typography>
//                     </Box>
//                   </TableCell>
//                   <TableCell>
//                     <Chip
//                       size="small"
//                       label={task.priority}
//                       sx={{
//                         bgcolor: `${getPriorityColor(task.priority)}20`,
//                         color: getPriorityColor(task.priority),
//                         borderRadius: 1,
//                         textTransform: 'capitalize',
//                       }}
//                       icon={
//                         <FlagIcon 
//                           fontSize="small" 
//                           sx={{ color: getPriorityColor(task.priority) + ' !important' }} 
//                         />
//                       }
//                     />
//                   </TableCell>
//                   <TableCell>
//                     <Typography variant="body2">{task.related}</Typography>
//                   </TableCell>
//                   <TableCell align="right">
//                     <IconButton size="small">
//                       <MoreVertIcon fontSize="small" />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       )}
//     </Box>
//   );
// };

// export default TasksTab;

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Checkbox,
  Chip,
  Divider,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  FilterList as FilterListIcon,
  MoreVert as MoreVertIcon,
  Flag as FlagIcon,
  AccessTime as AccessTimeIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface Task {
  id: string;
  title: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  status: 'completed' | 'in-progress' | 'pending';
  related: string;
}

const TasksTab: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openDialog, setOpenDialog] = useState(false);

  // New task form state
  const [newTask, setNewTask] = useState<Omit<Task, 'id'>>({
    title: '',
    dueDate: new Date().toISOString().split('T')[0],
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
      priority: 'high',
      status: 'in-progress',
      related: 'Plan Selection',
    },
    {
      id: '2',
      title: 'Follow up with client on documentation',
      dueDate: '2025-05-02',
      priority: 'medium',
      status: 'pending',
      related: 'Onboarding',
    },
    {
      id: '3',
      title: 'Schedule call with healthcare provider',
      dueDate: '2025-05-05',
      priority: 'medium',
      status: 'pending',
      related: 'Provider Selection',
    },
  ]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleDialogOpen = () => {
    setOpenDialog(true);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    // Reset form
    setNewTask({
      title: '',
      dueDate: new Date().toISOString().split('T')[0],
      priority: 'medium',
      status: 'pending',
      related: '',
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewTask((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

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

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.related.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleTaskStatus = (id: string) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        const newStatus = task.status === 'completed' ? 'pending' : 'completed';
        return {...task, status: newStatus};
      }
      return task;
    }));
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

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Tasks</Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          sx={{ borderRadius: 2, bgcolor: '#305464', '&:hover': { bgcolor: '#2C3E50' } }}
          onClick={handleDialogOpen}
        >
          New Task
        </Button>
      </Box>

      <Box sx={{ display: 'flex', mb: 3, gap: 2 }}>
        <TextField
          fullWidth
          placeholder="Search tasks"
          value={searchQuery}
          onChange={handleSearchChange}
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {filteredTasks.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 5 }}>
          <Typography variant="body2" color="text.secondary">
            No open tasks
          </Typography>
        </Box>
      ) : (
        <TableContainer component={Paper} variant="outlined" 
          sx={{ bgcolor: 'rgb(225, 228, 232)' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox" />
                <TableCell>Task</TableCell>
                <TableCell>Due Date</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Related To</TableCell>
                <TableCell />
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredTasks.map((task) => (
                <TableRow 
                  key={task.id}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={task.status === 'completed'}
                      onChange={() => toggleTaskStatus(task.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography
                      variant="body2"
                      sx={{
                        textDecoration: task.status === 'completed' ? 'line-through' : 'none',
                        color: task.status === 'completed' ? 'text.secondary' : 'text.primary',
                      }}
                    >
                      {task.title}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <AccessTimeIcon 
                        fontSize="small" 
                        sx={{ mr: 1, color: 'text.secondary' }} 
                      />
                      <Typography variant="body2">
                        {new Date(task.dueDate).toLocaleDateString()}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={task.priority}
                      sx={{
                        bgcolor: `${getPriorityColor(task.priority)}20`,
                        color: getPriorityColor(task.priority),
                        borderRadius: 1,
                        textTransform: 'capitalize',
                      }}
                      icon={
                        <FlagIcon 
                          fontSize="small" 
                          sx={{ color: getPriorityColor(task.priority) + ' !important' }} 
                        />
                      }
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{task.related}</Typography>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small">
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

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
              onChange={(event) => {
                const { name, value } = event.target;
                setNewTask((prev) => ({
                  ...prev,
                  [name]: value,
                }));
              }}
              variant="outlined"
            />
            
            <FormControl fullWidth>
              <InputLabel shrink>Due Date</InputLabel>
              <Box sx={{ mt: 2 }}>
                <DatePicker
                  selected={new Date(newTask.dueDate)}
                  onChange={handleDateChange}
                  dateFormat="MM/dd/yyyy"
                  className="react-datepicker-fullwidth"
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
              <InputLabel>Priority</InputLabel>
              <Select
                name="priority"
                value={newTask.priority}
                label="Priority"
                onChange={(event) => {
                  const { name, value } = event.target;
                  setNewTask((prev) => ({
                    ...prev,
                    [name]: value,
                  }));
                }}
              >
                <MenuItem value="high">High</MenuItem>
                <MenuItem value="medium">Medium</MenuItem>
                <MenuItem value="low">Low</MenuItem>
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
            disabled={!newTask.title}
          >
            Add Task
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TasksTab;