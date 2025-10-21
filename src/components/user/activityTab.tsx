// components/ActivityTab.jsx - Updated with Email Conversation View
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Paper, 
  Tabs, 
  Tab, 
  TextField,
  Button,
  Tooltip,
  Divider,
  Stack,
  Avatar,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
  Grid,
  Chip,
  CircularProgress,
  Alert,
  Snackbar,
  Card,
  CardContent,
  CardActions,
  Badge,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import { 
  Email as EmailIcon, 
  Note as NoteIcon, 
  Task as TaskIcon,
  AttachFile as AttachFileIcon,
  Send as SendIcon,
  Person as PersonIcon,
  AccessTime as AccessTimeIcon,
  Link as LinkIcon,
  Reply as ReplyIcon,
  Refresh as RefreshIcon,
  FilterList as FilterIcon,
  Inbox as InboxIcon,
  Outbox as OutboxIcon,
  AllInbox as AllIcon,
} from '@mui/icons-material';
import ReactDatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import EmailComposer from './emailComposer.jsx'; // Import the email composer we just created
import { userAPI } from 'src/services/api';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function ActionTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`action-tabpanel-${index}`}
      aria-labelledby={`action-tab-${index}`}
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

interface ActivityItem {
  id: string;
  type: 'note' | 'email' | 'task';
  title: string;
  content: string;
  date: string;
  user: {
    name: string;
    avatar: string;
  };
}

interface EmailItem {
  id: string;
  subject: string;
  body: string;
  htmlBody: string;
  direction: 'INBOUND' | 'OUTBOUND';
  status: string;
  sentAt: string;
  readAt?: string;
  deliveredAt?: string;
  attachments?: any[];
  messageId?: string;
  inReplyTo?: string;
  references?: string;
  sender: {
    id: string;
    name: string;
    email: string;
    avatar: string;
    role: string;
  };
  recipient: {
    id: string;
    name: string;
    email: string;
    avatar: string;
    role: string;
  };
  isFromUser: boolean;
  isToUser: boolean;
  timeAgo: string;
}

const ActivityTab: React.FC = () => {
  const { id: userId } = useParams<{ id: string }>();
  const [actionTabValue, setActionTabValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [activityItems, setActivityItems] = useState<ActivityItem[]>([]);
  
  // Email conversation state
  const [emailConversation, setEmailConversation] = useState<EmailItem[]>([]);
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailFilter, setEmailFilter] = useState<'all' | 'sent' | 'received'>('all');
  const [emailPagination, setEmailPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });
  const [emailSummary, setEmailSummary] = useState({
    total: 0,
    sent: 0,
    received: 0,
    unread: 0
  });
  
  // Email composer state
  const [showComposer, setShowComposer] = useState(false);
  const [replyToEmail, setReplyToEmail] = useState<EmailItem | null>(null);
  
  // Form states for other tabs
  const [noteContent, setNoteContent] = useState('');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskAssignee, setTaskAssignee] = useState('');
  const [taskDueDate, setTaskDueDate] = useState<Date | null>(null);
  const [taskPriority, setTaskPriority] = useState('MEDIUM');
  const [taskRelatedTo, setTaskRelatedTo] = useState('');
  
  // UI states
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error'
  });

  // Fetch activities on component mount
  useEffect(() => {
    if (userId) {
      fetchActivities();
    }
  }, [userId]);

  // Fetch email conversation when email tab is selected
  useEffect(() => {
    if (userId && actionTabValue === 1) { // Email tab index
      fetchEmailConversation();
    }
  }, [userId, actionTabValue, emailFilter]);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      const activities = await userAPI.getUserActivities(userId!);
      setActivityItems(activities);
    } catch (error) {
      console.error('Failed to fetch activities:', error);
      setSnackbar({
        open: true,
        message: 'Failed to load activities',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchEmailConversation = async (page = 1) => {
    try {
      setEmailLoading(true);
      const response = await fetch(`http://104.236.234.69:5:5000/api/users/${userId}/emails?page=${page}&limit=${emailPagination.limit}&type=${emailFilter}`);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch emails');
      }
      
      setEmailConversation(data.emails);
      setEmailPagination(data.pagination);
      setEmailSummary(data.summary);
    } catch (error) {
      console.error('Failed to fetch email conversation:', error);
      setSnackbar({
        open: true,
        message: 'Failed to load email conversation',
        severity: 'error'
      });
    } finally {
      setEmailLoading(false);
    }
  };

  const handleActionTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActionTabValue(newValue);
  };

  const handleEmailFilterChange = (event: React.MouseEvent<HTMLElement>, newFilter: string | null) => {
    if (newFilter !== null) {
      setEmailFilter(newFilter as 'all' | 'sent' | 'received');
      setEmailPagination(prev => ({ ...prev, page: 1 }));
    }
  };

  const handleReplyToEmail = (email: EmailItem) => {
    setReplyToEmail(email);
    setShowComposer(true);
  };

  const handleEmailSent = (emailData: any) => {
    // Refresh email conversation after sending
    fetchEmailConversation();
    setShowComposer(false);
    setReplyToEmail(null);
  };

  const handleCancelComposer = () => {
    setShowComposer(false);
    setReplyToEmail(null);
  };

  const markEmailAsRead = async (emailId: string) => {
    try {
      await fetch(`http://104.236.234.69:5:5000/api/users/emails/${emailId}/read`, {
        method: 'PATCH',
      });
      // Refresh conversation to update read status
      fetchEmailConversation(emailPagination.page);
    } catch (error) {
      console.error('Failed to mark email as read:', error);
    }
  };

  const handleTaskAssigneeChange = (event: SelectChangeEvent) => {
    setTaskAssignee(event.target.value as string);
  };

  const addNote = async () => {
    if (!noteContent.trim() || !userId) return;
    
    try {
      setSubmitting(true);
      
      const response = await userAPI.addNote(userId, {
        content: noteContent,
        contentType: 'html',
        isInternal: false
      });
      
      const newNote: ActivityItem = {
        id: response.note.id,
        type: 'note',
        title: 'Note',
        content: noteContent,
        date: 'Just now',
        user: {
          name: 'You',
          avatar: 'YO',
        },
      };
      
      setActivityItems([newNote, ...activityItems]);
      setNoteContent('');
      
      setSnackbar({
        open: true,
        message: 'Note added successfully',
        severity: 'success'
      });
      
    } catch (error: any) {
      console.error('Failed to add note:', error);
      setSnackbar({
        open: true,
        message: error.response?.data?.error || 'Failed to add note',
        severity: 'error'
      });
    } finally {
      setSubmitting(false);
    }
  };

  const addTask = async () => {
    if (!taskTitle.trim() || !userId) return;
    
    try {
      setSubmitting(true);
      
      const response = await userAPI.createTask(userId, {
        title: taskTitle,
        description: taskDescription,
        priority: taskPriority,
        dueDate: taskDueDate?.toISOString(),
        relatedTo: taskRelatedTo,
      });
      
      const newTask: ActivityItem = {
        id: response.task.id,
        type: 'task',
        title: taskTitle,
        content: `${taskDescription}\nPriority: ${taskPriority}${taskDueDate ? `\nDue: ${taskDueDate.toLocaleDateString()}` : ''}${taskRelatedTo ? `\nRelated to: ${taskRelatedTo}` : ''}`,
        date: 'Just now',
        user: {
          name: 'You',
          avatar: 'YO',
        },
      };
      
      setActivityItems([newTask, ...activityItems]);
      setTaskTitle('');
      setTaskDescription('');
      setTaskAssignee('');
      setTaskDueDate(null);
      setTaskPriority('MEDIUM');
      setTaskRelatedTo('');
      
      setSnackbar({
        open: true,
        message: response.message || 'Task created successfully',
        severity: 'success'
      });
      
    } catch (error: any) {
      console.error('Failed to create task:', error);
      setSnackbar({
        open: true,
        message: error.response?.data?.error || 'Failed to create task',
        severity: 'error'
      });
    } finally {
      setSubmitting(false);
    }
  };

  const renderEmailCard = (email: EmailItem) => (
    <Card 
      key={email.id} 
      sx={{ 
        mb: 2, 
        border: email.direction === 'INBOUND' ? '2px solid #e3f2fd' : '2px solid #f3e5f5',
        backgroundColor: email.direction === 'INBOUND' ? '#fafafa' : '#fff',
        opacity: email.readAt ? 1 : 0.95
      }}
    >
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Avatar 
              sx={{ 
                bgcolor: email.direction === 'INBOUND' ? '#2196f3' : '#9c27b0',
                mr: 2,
                width: 32,
                height: 32
              }}
            >
              {email.direction === 'INBOUND' ? <InboxIcon /> : <OutboxIcon />}
            </Avatar>
            <Box>
              <Typography variant="subtitle1" fontWeight="bold">
                {email.subject}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>From:</strong> {email.sender.name} ({email.sender.email})
                <br />
                <strong>To:</strong> {email.recipient.name} ({email.recipient.email})
                <br />
                <strong>Sent:</strong> {email.timeAgo} • Status: {email.status}
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {!email.readAt && email.direction === 'INBOUND' && (
              <Badge color="primary" variant="dot" sx={{ mr: 1 }} />
            )}
            <Chip
              size="small"
              label={email.direction === 'INBOUND' ? 'Received' : 'Sent'}
              color={email.direction === 'INBOUND' ? 'primary' : 'secondary'}
            />
          </Box>
        </Box>
        
        <Divider sx={{ mb: 2 }} />
        
        <Box 
          sx={{ 
            maxHeight: 200, 
            overflow: 'auto',
            '& p': { margin: '8px 0' },
            '& ul, & ol': { paddingLeft: '20px' },
            '& pre': { 
              backgroundColor: '#f5f5f5', 
              padding: '8px', 
              borderRadius: '4px',
              fontSize: '12px'
            }
          }}
          dangerouslySetInnerHTML={{ __html: email.htmlBody || email.body.replace(/\n/g, '<br>') }}
        />
        
        {email.attachments && email.attachments.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="text.secondary">
              📎 {email.attachments.length} attachment(s)
            </Typography>
          </Box>
        )}
      </CardContent>
      
      <CardActions>
        <Button 
          size="small" 
          startIcon={<ReplyIcon />}
          onClick={() => handleReplyToEmail(email)}
          sx={{ color: '#305464' }}
        >
          Reply
        </Button>
        {!email.readAt && email.direction === 'INBOUND' && (
          <Button 
            size="small"
            onClick={() => markEmailAsRead(email.id)}
            sx={{ color: '#666' }}
          >
            Mark as Read
          </Button>
        )}
      </CardActions>
    </Card>
  );

  return (
    <Box>
      <Paper sx={{ mb: 3 }}>
        <Tabs 
          value={actionTabValue} 
          onChange={handleActionTabChange} 
          aria-label="activity tabs"
          variant="fullWidth"
        >
          <Tab label="Note" icon={<NoteIcon />} iconPosition="start" />
          <Tab 
            label={
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                Email
                {emailSummary.unread > 0 && (
                  <Badge badgeContent={emailSummary.unread} color="error" sx={{ ml: 1 }} />
                )}
              </Box>
            } 
            icon={<EmailIcon />} 
            iconPosition="start" 
          />
          <Tab label="Task" icon={<TaskIcon />} iconPosition="start" />
        </Tabs>
        
        {/* Note Panel */}
        <ActionTabPanel value={actionTabValue} index={0}>
          <Box>
            <TextField
              fullWidth
              multiline
              rows={6}
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Write a note..."
              variant="outlined"
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
              <Button startIcon={<AttachFileIcon />} variant="outlined">
                Attach
              </Button>
              <Button 
                variant="contained" 
                onClick={addNote}
                disabled={noteContent.trim() === '' || submitting}
                sx={{
                  backgroundColor: '#305464',
                  '&:hover': { backgroundColor: '#2C3E50' }
                }}
              >
                {submitting ? <CircularProgress size={20} color="inherit" /> : 'Add Note'}
              </Button>
            </Box>
          </Box>
        </ActionTabPanel>
        
        {/* Email Panel */}
        <ActionTabPanel value={actionTabValue} index={1}>
          <Box>
            {/* Email Controls */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <ToggleButtonGroup
                  value={emailFilter}
                  exclusive
                  onChange={handleEmailFilterChange}
                  size="small"
                >
                  <ToggleButton value="all">
                    <AllIcon sx={{ mr: 1 }} />
                    All ({emailSummary.total})
                  </ToggleButton>
                  <ToggleButton value="received">
                    <InboxIcon sx={{ mr: 1 }} />
                    Received ({emailSummary.received})
                  </ToggleButton>
                  <ToggleButton value="sent">
                    <OutboxIcon sx={{ mr: 1 }} />
                    Sent ({emailSummary.sent})
                  </ToggleButton>
                </ToggleButtonGroup>
                
                <IconButton 
                  onClick={() => fetchEmailConversation(emailPagination.page)}
                  disabled={emailLoading}
                >
                  <RefreshIcon />
                </IconButton>
              </Box>
              
              <Button
                variant="contained"
                startIcon={<EmailIcon />}
                onClick={() => setShowComposer(true)}
                sx={{
                  backgroundColor: '#305464',
                  '&:hover': { backgroundColor: '#2C3E50' }
                }}
              >
                Compose Email
              </Button>
            </Box>

            {/* Email Composer */}
            <EmailComposer
              userId={userId!}
              onEmailSent={handleEmailSent}
              onCancel={handleCancelComposer}
              // replyTo={replyToEmail}
              show={showComposer}
            />

            {/* Email Conversation */}
            {emailLoading ? (
              <Box display="flex" justifyContent="center" py={4}>
                <CircularProgress />
              </Box>
            ) : emailConversation.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <EmailIcon sx={{ fontSize: 64, color: '#ccc', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  No emails yet
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Start a conversation by composing an email
                </Typography>
              </Box>
            ) : (
              <Box>
                {emailConversation.map(renderEmailCard)}
                
                {/* Pagination */}
                {emailPagination.totalPages > 1 && (
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                    <Button
                      variant="outlined"
                      disabled={emailPagination.page === 1}
                      onClick={() => fetchEmailConversation(emailPagination.page - 1)}
                      sx={{ mr: 1 }}
                    >
                      Previous
                    </Button>
                    <Typography sx={{ mx: 2, alignSelf: 'center' }}>
                      Page {emailPagination.page} of {emailPagination.totalPages}
                    </Typography>
                    <Button
                      variant="outlined"
                      disabled={emailPagination.page === emailPagination.totalPages}
                      onClick={() => fetchEmailConversation(emailPagination.page + 1)}
                      sx={{ ml: 1 }}
                    >
                      Next
                    </Button>
                  </Box>
                )}
              </Box>
            )}
          </Box>
        </ActionTabPanel>
        
        {/* Task Panel */}
        <ActionTabPanel value={actionTabValue} index={2}>
          <Box>
            <TextField
              fullWidth
              label="Task Title"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              variant="outlined"
              margin="normal"
              disabled={submitting}
              required
            />
            
            <TextField
              fullWidth
              label="Description"
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
              variant="outlined"
              margin="normal"
              multiline
              rows={3}
              disabled={submitting}
            />
            
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Priority</InputLabel>
                  <Select
                    value={taskPriority}
                    label="Priority"
                    onChange={(e) => setTaskPriority(e.target.value)}
                    disabled={submitting}
                  >
                    <MenuItem value="LOW">Low</MenuItem>
                    <MenuItem value="MEDIUM">Medium</MenuItem>
                    <MenuItem value="HIGH">High</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Related To"
                  value={taskRelatedTo}
                  onChange={(e) => setTaskRelatedTo(e.target.value)}
                  placeholder="e.g., Plan Selection, Onboarding"
                  disabled={submitting}
                />
              </Grid>
              
              <Grid size={{ xs: 12 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Due Date
                  </Typography>
                  <ReactDatePicker
                    selected={taskDueDate}
                    onChange={setTaskDueDate}
                    dateFormat="MM/dd/yyyy"
                    placeholderText="Select due date"
                    disabled={submitting}
                    customInput={
                      <TextField
                        fullWidth
                        variant="outlined"
                      />
                    }
                  />
                </Box>
              </Grid>
            </Grid>
            
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
              <Button 
                variant="contained"
                onClick={addTask}
                disabled={taskTitle.trim() === '' || submitting}
                sx={{
                  backgroundColor: '#305464',
                  '&:hover': { backgroundColor: '#2C3E50' }
                }}
              >
                {submitting ? <CircularProgress size={20} color="inherit" /> : 'Create Task'}
              </Button>
            </Box>
          </Box>
        </ActionTabPanel>
      </Paper>
      
      {/* Activity Timeline */}
      <Typography variant="h6" sx={{ mb: 2 }}>Activity Timeline</Typography>
      
      {loading ? (
        <Box display="flex" justifyContent="center" py={4}>
          <CircularProgress />
        </Box>
      ) : (
        <Stack spacing={3}>
          {activityItems.map((item) => (
            <Paper key={item.id} sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                <Avatar 
                  sx={{ 
                    bgcolor: item.type === 'email' ? '#DBEAFE' : 
                            item.type === 'note' ? '#E0F2FE' : '#FEF3C7',
                    color: item.type === 'email' ? '#2563EB' : 
                           item.type === 'note' ? '#0284C7' : '#D97706',
                    mr: 2 
                  }}
                >
                  {item.type === 'email' ? <EmailIcon /> : 
                   item.type === 'note' ? <NoteIcon /> : <TaskIcon />}
                </Avatar>
                <Box sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="subtitle1" fontWeight="medium">
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.date}
                    </Typography>
                  </Box>
                  <Typography 
                    variant="body2" 
                    sx={{ mb: 2 }}
                    dangerouslySetInnerHTML={{ __html: item.content }}
                  />
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar 
                      sx={{ 
                        width: 24, 
                        height: 24, 
                        fontSize: '0.75rem', 
                        bgcolor: '#E0F2FE',
                        color: '#0284C7',
                        mr: 1 
                      }}
                    >
                      {item.user.avatar}
                    </Avatar>
                    <Typography variant="body2" color="text.secondary">
                      {item.user.name}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Paper>
          ))}
          
          {activityItems.length === 0 && !loading && (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="body2" color="text.secondary">
                No activity yet. Create a note, send an email, or assign a task to get started.
              </Typography>
            </Box>
          )}
        </Stack>
      )}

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
    </Box>
  );
};

export default ActivityTab;