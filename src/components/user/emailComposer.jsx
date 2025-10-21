// components/EmailComposer.jsx
import React, { useState, useRef } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  IconButton,
  Tooltip,
  Stack,
  CircularProgress,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Send as SendIcon,
  AttachFile as AttachFileIcon,
  FormatBold as BoldIcon,
  FormatItalic as ItalicIcon,
  FormatUnderlined as UnderlineIcon,
  Code as CodeIcon,
  Close as CloseIcon,
  FormatListBulleted as BulletIcon,
  FormatListNumbered as NumberIcon,
} from '@mui/icons-material';

// Rich Text Editor Component
const RichTextEditor = ({ value, onChange, placeholder, minHeight = 200 }) => {
  const editorRef = useRef(null);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);

  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
    updateToolbarState();
  };

  const updateToolbarState = () => {
    setIsBold(document.queryCommandState('bold'));
    setIsItalic(document.queryCommandState('italic'));
    setIsUnderline(document.queryCommandState('underline'));
  };

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleKeyUp = () => {
    updateToolbarState();
  };

  const handlePaste = (e) => {
    // Allow pasting but clean up the HTML
    setTimeout(() => {
      if (editorRef.current) {
        onChange(editorRef.current.innerHTML);
      }
    }, 10);
  };

  return (
    <Paper variant="outlined" sx={{ mt: 2 }}>
      {/* Toolbar */}
      <Box sx={{ 
        p: 1, 
        display: 'flex', 
        flexWrap: 'wrap', 
        borderBottom: '1px solid #e0e0e0',
        backgroundColor: '#f8f9fa'
      }}>
        <Tooltip title="Bold (Ctrl+B)">
          <IconButton
            size="small"
            onClick={() => execCommand('bold')}
            sx={{ 
              color: isBold ? '#305464' : 'inherit',
              backgroundColor: isBold ? 'rgba(48, 84, 100, 0.1)' : 'transparent'
            }}
          >
            <BoldIcon />
          </IconButton>
        </Tooltip>
        
        <Tooltip title="Italic (Ctrl+I)">
          <IconButton
            size="small"
            onClick={() => execCommand('italic')}
            sx={{ 
              color: isItalic ? '#305464' : 'inherit',
              backgroundColor: isItalic ? 'rgba(48, 84, 100, 0.1)' : 'transparent'
            }}
          >
            <ItalicIcon />
          </IconButton>
        </Tooltip>
        
        <Tooltip title="Underline (Ctrl+U)">
          <IconButton
            size="small"
            onClick={() => execCommand('underline')}
            sx={{ 
              color: isUnderline ? '#305464' : 'inherit',
              backgroundColor: isUnderline ? 'rgba(48, 84, 100, 0.1)' : 'transparent'
            }}
          >
            <UnderlineIcon />
          </IconButton>
        </Tooltip>
        
        <Box sx={{ width: 1, height: 24, backgroundColor: '#e0e0e0', mx: 1 }} />
        
        <Tooltip title="Bullet List">
          <IconButton size="small" onClick={() => execCommand('insertUnorderedList')}>
            <BulletIcon />
          </IconButton>
        </Tooltip>
        
        <Tooltip title="Numbered List">
          <IconButton size="small" onClick={() => execCommand('insertOrderedList')}>
            <NumberIcon />
          </IconButton>
        </Tooltip>
        
        <Box sx={{ width: 1, height: 24, backgroundColor: '#e0e0e0', mx: 1 }} />
        
        <Tooltip title="Code Block">
          <IconButton size="small" onClick={() => execCommand('formatBlock', '<pre>')}>
            <CodeIcon />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Editor */}
      <Box
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        onKeyUp={handleKeyUp}
        onPaste={handlePaste}
        sx={{
          minHeight,
          p: 2,
          outline: 'none',
          fontSize: '14px',
          lineHeight: 1.6,
          fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
          '&:focus': {
            backgroundColor: 'rgba(48, 84, 100, 0.02)',
          },
          '&:empty:before': {
            content: `"${placeholder}"`,
            color: '#999',
            fontStyle: 'italic',
          },
          // Style the content
          '& p': {
            margin: '0 0 8px 0',
          },
          '& ul, & ol': {
            margin: '8px 0',
            paddingLeft: '20px',
          },
          '& pre': {
            backgroundColor: '#f5f5f5',
            padding: '8px',
            borderRadius: '4px',
            border: '1px solid #e0e0e0',
            fontFamily: 'monospace',
            fontSize: '13px',
            overflow: 'auto',
          },
          '& strong': {
            fontWeight: 'bold',
          },
          '& em': {
            fontStyle: 'italic',
          },
          '& u': {
            textDecoration: 'underline',
          },
        }}
        dangerouslySetInnerHTML={{ __html: value }}
      />
    </Paper>
  );
};

const EmailComposer = ({ 
  userId, 
  onEmailSent, 
  onCancel, 
  replyTo = null,
  defaultSubject = '',
  show = true 
}) => {
  const [subject, setSubject] = useState(
    replyTo ? `Re: ${replyTo.subject.replace(/^Re:\s*/i, '')}` : defaultSubject
  );
  const [emailContent, setEmailContent] = useState('');
  const [sending, setSending] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  const stripHtml = (html) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  const handleSendEmail = async () => {
    if (!subject.trim() || !emailContent.trim()) {
      setSnackbar({
        open: true,
        message: 'Please fill in both subject and email content',
        severity: 'error'
      });
      return;
    }

    setSending(true);

    try {
      const response = await fetch(`http://104.236.234.69:5:5000/api/users/${userId}/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          subject: subject.trim(),
          body: stripHtml(emailContent), // Plain text version
          htmlBody: emailContent, // Rich HTML version
          // Include threading information for replies
          ...(replyTo && {
            inReplyTo: replyTo.messageId,
            references: replyTo.references ? 
              `${replyTo.references} ${replyTo.messageId}` : 
              replyTo.messageId,
          }),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send email');
      }

      setSnackbar({
        open: true,
        message: data.message || 'Email sent successfully!',
        severity: 'success'
      });

      // Reset form
      setSubject(replyTo ? `Re: ${replyTo.subject.replace(/^Re:\s*/i, '')}` : '');
      setEmailContent('');

      // Call success callback
      if (onEmailSent) {
        onEmailSent(data.email);
      }

    } catch (error) {
      console.error('Error sending email:', error);
      setSnackbar({
        open: true,
        message: error.message || 'Failed to send email. Please try again.',
        severity: 'error'
      });
    } finally {
      setSending(false);
    }
  };

  const handleCancel = () => {
    setSubject(replyTo ? `Re: ${replyTo.subject.replace(/^Re:\s*/i, '')}` : '');
    setEmailContent('');
    if (onCancel) {
      onCancel();
    }
  };

  if (!show) return null;

  return (
    <Paper sx={{ 
      p: 3, 
      mb: 3, 
      border: '2px solid #305464', 
      borderRadius: 2,
      backgroundColor: '#fafafa'
    }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" sx={{ color: '#305464', fontWeight: 'bold' }}>
          {replyTo ? 'Reply to Email' : 'Compose New Email'}
        </Typography>
        <IconButton onClick={handleCancel} size="small">
          <CloseIcon />
        </IconButton>
      </Box>

      <Stack spacing={2}>
        {replyTo && (
          <Alert severity="info" sx={{ mb: 2 }}>
            <Typography variant="body2">
              <strong>Replying to:</strong> "{replyTo.subject}" 
              <br />
              <strong>Original from:</strong> {replyTo.sender?.name || 'Unknown'} ({replyTo.sender?.email})
              <br />
              <strong>Sent:</strong> {replyTo.timeAgo || new Date(replyTo.sentAt).toLocaleString()}
            </Typography>
          </Alert>
        )}

        <TextField
          fullWidth
          label="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          variant="outlined"
          disabled={sending}
          required
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'white',
            }
          }}
        />

        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Email Content *
          </Typography>
          <RichTextEditor
            value={emailContent}
            onChange={setEmailContent}
            placeholder="Write your email message here..."
            minHeight={300}
          />
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
          <Button
            variant="outlined"
            onClick={handleCancel}
            disabled={sending}
            sx={{
              borderColor: '#305464',
              color: '#305464',
              '&:hover': {
                borderColor: '#2C3E50',
                backgroundColor: 'rgba(48, 84, 100, 0.04)'
              }
            }}
          >
            Cancel
          </Button>
          
          <Button
            variant="contained"
            startIcon={sending ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
            onClick={handleSendEmail}
            disabled={sending || !subject.trim() || !emailContent.trim()}
            sx={{
              backgroundColor: '#305464',
              '&:hover': { backgroundColor: '#2C3E50' },
              minWidth: 120
            }}
          >
            {sending ? 'Sending...' : 'Send Email'}
          </Button>
        </Box>
      </Stack>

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
    </Paper>
  );
};

export default EmailComposer;