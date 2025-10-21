import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  IconButton,
  Chip,
  Divider,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
  CircularProgress,
  Alert,
  Snackbar,
  Tooltip,
  Badge,
} from '@mui/material';
import {
  Email as EmailIcon,
  Reply as ReplyIcon,
  Delete as DeleteIcon,
  MarkEmailRead as MarkReadIcon,
  MarkEmailUnread as MarkUnreadIcon,
  Send as SendIcon,
  Person as PersonIcon,
  AccessTime as AccessTimeIcon,
  AttachFile as AttachFileIcon,
} from '@mui/icons-material';
import { userAPI } from 'src/services/api';
import EmailComposer from './emailComposer';

const EmailInbox = ({ userId }) => {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [showEmailDialog, setShowEmailDialog] = useState(false);
  const [showComposer, setShowComposer] = useState(false);
  const [replyTo, setReplyTo] = useState(null);
  const [emailType, setEmailType] = useState('all'); // all, sent, received
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  useEffect(() => {
    if (userId) {
      fetchEmails();
    }
  }, [userId, emailType, page]);

  const fetchEmails = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getEmailConversation(userId, {
        page,
        limit: 10,
        type: emailType === 'all' ? undefined : emailType
      });
      
      setEmails(response.emails || []);
      setTotalPages(Math.ceil((response.total || 0) / 10));
    } catch (error) {
      console.error('Failed to fetch emails:', error);
      setSnackbar({
        open: true,
        message: 'Failed to load emails',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEmailClick = (email) => {
    setSelectedEmail(email);
    setShowEmailDialog(true);
  };

  const handleReply = (email) => {
    setReplyTo(email);
    setShowComposer(true);
    setShowEmailDialog(false);
  };

  const handleComposeNew = () => {
    setReplyTo(null);
    setShowComposer(true);
  };

  const handleEmailSent = (sentEmail) => {
    setShowComposer(false);
    setReplyTo(null);
    fetchEmails(); // Refresh the email list
    setSnackbar({
      open: true,
      message: 'Email sent successfully!',
      severity: 'success'
    });
  };

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInHours < 168) {
      return `${Math.floor(diffInHours / 24)}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const getEmailDirection = (email) => {
    return email.direction === 'OUTBOUND' ? 'sent' : 'received';
  };

  const getEmailStatus = (email) => {
    if (email.direction === 'OUTBOUND') {
      return email.status === 'DELIVERED' ? 'Delivered' : 'Failed';
    }
    return email.status === 'READ' ? 'Read' : 'Unread';
  };

  const getStatusColor = (email) => {
    if (email.direction === 'OUTBOUND') {
      return email.status === 'DELIVERED' ? 'success' : 'error';
    }
    return email.status === 'READ' ? 'default' : 'primary';
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" sx={{ color: '#305464', fontWeight: 'bold' }}>
          Email Inbox
        </Typography>
        <Button
          variant="contained"
          startIcon={<SendIcon />}
          onClick={handleComposeNew}
          sx={{
            backgroundColor: '#305464',
            '&:hover': { backgroundColor: '#2C3E50' }
          }}
        >
          Compose
        </Button>
      </Box>

      {/* Email Type Filter */}
      <Box sx={{ mb: 2 }}>
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Email Type</InputLabel>
          <Select
            value={emailType}
            label="Email Type"
            onChange={(e) => setEmailType(e.target.value)}
          >
            <MenuItem value="all">All Emails</MenuItem>
            <MenuItem value="sent">Sent</MenuItem>
            <MenuItem value="received">Received</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Email List */}
      <Paper sx={{ mb: 2 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress />
          </Box>
        ) : emails.length === 0 ? (
          <Box sx={{ textAlign: 'center', p: 4 }}>
            <EmailIcon sx={{ fontSize: 48, color: '#ccc', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
              No emails found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {emailType === 'all' ? 'No emails in your inbox' : 
               emailType === 'sent' ? 'No sent emails' : 'No received emails'}
            </Typography>
          </Box>
        ) : (
          <List>
            {emails.map((email, index) => (
              <React.Fragment key={email.id}>
                <ListItem
                  button
                  onClick={() => handleEmailClick(email)}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(48, 84, 100, 0.04)'
                    }
                  }}
                >
                  <ListItemAvatar>
                    <Avatar
                      sx={{
                        bgcolor: getEmailDirection(email) === 'sent' ? '#E3F2FD' : '#F3E5F5',
                        color: getEmailDirection(email) === 'sent' ? '#1976D2' : '#7B1FA2'
                      }}
                    >
                      <PersonIcon />
                    </Avatar>
                  </ListItemAvatar>
                  
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography
                          variant="subtitle1"
                          sx={{
                            fontWeight: email.status === 'UNREAD' ? 'bold' : 'normal',
                            flex: 1
                          }}
                        >
                          {email.subject}
                        </Typography>
                        <Chip
                          label={getEmailDirection(email)}
                          size="small"
                          color={getEmailDirection(email) === 'sent' ? 'primary' : 'secondary'}
                          variant="outlined"
                        />
                        <Chip
                          label={getStatusColor(email)}
                          size="small"
                          color={getStatusColor(email)}
                          variant="outlined"
                        />
                      </Box>
                    }
                    secondary={
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          {getEmailDirection(email) === 'sent' ? 
                            `To: ${email.recipient?.firstName} ${email.recipient?.lastName} (${email.recipient?.email})` :
                            `From: ${email.sender?.firstName} ${email.sender?.lastName} (${email.sender?.email})`
                          }
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {email.body?.substring(0, 100)}...
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                          <AccessTimeIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {formatTimeAgo(email.sentAt)}
                          </Typography>
                          {email.attachments && email.attachments.length > 0 && (
                            <Tooltip title={`${email.attachments.length} attachment(s)`}>
                              <AttachFileIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                            </Tooltip>
                          )}
                        </Box>
                      </Box>
                    }
                  />
                  
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Tooltip title="Reply">
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleReply(email);
                        }}
                      >
                        <ReplyIcon />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </ListItem>
                {index < emails.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        )}
      </Paper>

      {/* Pagination */}
      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(e, value) => setPage(value)}
            color="primary"
          />
        </Box>
      )}

      {/* Email Detail Dialog */}
      <Dialog
        open={showEmailDialog}
        onClose={() => setShowEmailDialog(false)}
        maxWidth="md"
        fullWidth
      >
        {selectedEmail && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6">{selectedEmail.subject}</Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Chip
                    label={getEmailDirection(selectedEmail)}
                    color={getEmailDirection(selectedEmail) === 'sent' ? 'primary' : 'secondary'}
                    size="small"
                  />
                  <Chip
                    label={getEmailStatus(selectedEmail)}
                    color={getStatusColor(selectedEmail)}
                    size="small"
                  />
                </Box>
              </Box>
            </DialogTitle>
            
            <DialogContent>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  {getEmailDirection(selectedEmail) === 'sent' ? 'To:' : 'From:'}
                </Typography>
                <Typography variant="body1">
                  {getEmailDirection(selectedEmail) === 'sent' ? 
                    `${selectedEmail.recipient?.firstName} ${selectedEmail.recipient?.lastName} (${selectedEmail.recipient?.email})` :
                    `${selectedEmail.sender?.firstName} ${selectedEmail.sender?.lastName} (${selectedEmail.sender?.email})`
                  }
                </Typography>
              </Box>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Date:
                </Typography>
                <Typography variant="body1">
                  {new Date(selectedEmail.sentAt).toLocaleString()}
                </Typography>
              </Box>
              
              {selectedEmail.attachments && selectedEmail.attachments.length > 0 && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Attachments:
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {selectedEmail.attachments.map((attachment, index) => (
                      <Chip
                        key={index}
                        label={attachment.split('/').pop()}
                        size="small"
                        icon={<AttachFileIcon />}
                      />
                    ))}
                  </Box>
                </Box>
              )}
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                {selectedEmail.body}
              </Typography>
            </DialogContent>
            
            <DialogActions>
              <Button onClick={() => setShowEmailDialog(false)}>
                Close
              </Button>
              {getEmailDirection(selectedEmail) === 'received' && (
                <Button
                  variant="contained"
                  startIcon={<ReplyIcon />}
                  onClick={() => handleReply(selectedEmail)}
                  sx={{
                    backgroundColor: '#305464',
                    '&:hover': { backgroundColor: '#2C3E50' }
                  }}
                >
                  Reply
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Email Composer */}
      {showComposer && (
        <EmailComposer
          userId={userId}
          onEmailSent={handleEmailSent}
          onCancel={() => {
            setShowComposer(false);
            setReplyTo(null);
          }}
          replyTo={replyTo}
          show={showComposer}
        />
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

export default EmailInbox; 