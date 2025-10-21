import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  CircularProgress,
  Alert,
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
  Stack,
} from '@mui/material';
import {
  PictureAsPdf as PdfIcon,
  Description as DocIcon,
  InsertDriveFile as FileIcon,
  CloudUpload as UploadIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { GridColDef } from '@mui/x-data-grid';
// import { ReusableDataGrid } from 'src/components/table';
import { ReusableDataGrid } from 'src/components/datagrid/Datagrid';
import { filesApi } from 'src/services/filesApi';

interface File {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadDate: string;
  uploadedBy: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  fileUrl?: string;
}

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  name: string;
}

const FilesPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<globalThis.File | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  
  // Files data from API
  const [files, setFiles] = useState<File[]>([]);

  // Fetch files from API
  const fetchFiles = async () => {
    try {
      setLoading(true);
      const response = await filesApi.getAllFiles();
      setFiles(response.data || []);
    } catch (error: any) {
      console.error('Error fetching files:', error);
      setError(error.response?.data?.message || 'Failed to fetch files');
    } finally {
      setLoading(false);
    }
  };

  // Fetch users for dropdown
  const fetchUsers = async () => {
    try {
      const response = await fetch('http://104.236.234.69:5:5000/api/users');
      const data = await response.json();

      
      if (data.users) {
        // Transform user data to include name field
        const transformedUsers = data.users.map((user: any) => ({
          ...user,
          name: `${user.name}`
        }));
        setUsers(transformedUsers);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  // Load files and users on component mount
  useEffect(() => {
    fetchFiles();
    fetchUsers();
  }, []);



  const handleDialogOpen = () => {
    setOpenDialog(true);
    setSelectedFile(null);
    setSelectedUserId('');
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setSelectedFile(null);
    setSelectedUserId('');
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file
      const validation = filesApi.validateFile(file);
      if (!validation.isValid) {
        alert(validation.errors.join(', '));
        return;
      }
      setSelectedFile(file as globalThis.File);
    }
  };

  const handleUploadFile = async () => {
    if (!selectedFile || !selectedUserId) {
      alert('Please select both a file and a user');
      return;
    }

    try {
      setUploading(true);
      console.log('Uploading file for userId:', selectedUserId);
      await filesApi.uploadFile(selectedUserId, selectedFile);
      console.log('File uploaded successfully');
      await fetchFiles(); // Refresh files list
      handleDialogClose();
    } catch (error: any) {
      console.error('Upload error:', error);
      alert(error.response?.data?.message || 'Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  const getFileIcon = (fileName: string) => {
    if (fileName.endsWith('.pdf')) {
      return <PdfIcon style={{ color: '#EF4444' }} />;
    } else if (fileName.endsWith('.doc') || fileName.endsWith('.docx')) {
      return <DocIcon style={{ color: '#3B82F6' }} />;
    } else {
      return <FileIcon style={{ color: '#6B7280' }} />;
    }
  };

  // Define columns for DataGrid
  const columns: GridColDef[] = [
    { 
      field: 'name', 
      headerName: 'File Name', 
      width: 250,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {getFileIcon(params.value)}
          <Typography variant="body2">{params.value}</Typography>
        </Box>
      )
    },
    { field: 'type', headerName: 'File Type', width: 180 },
    // { field: 'size', headerName: 'Size', width: 100 },
    // { 
    //   field: 'uploadDate', 
    //   headerName: 'Upload Date', 
    //   width: 120,
    //   valueFormatter: (params: { value: string }) => {
    //     return new Date(params.value).toLocaleDateString();
    //   }
    // },
    { field: 'uploadedBy', headerName: 'Uploaded By', width: 150 },
    { 
      field: 'user', 
      headerName: 'User', 
      width: 200,
      renderCell: (params: any) => {
        const user = params.value;
        return user ? `${user.firstName} ${user.lastName}` : 'Unknown';
      }
    },
    { 
      field: 'actions', 
      headerName: 'Actions', 
      width: 200,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button 
            variant="outlined" 
            size="small"
            sx={{ 
              borderRadius: 1,
              color: '#305464',
              borderColor: '#305464',
            }}
            onClick={() => {
              if (params.row.fileUrl) {
                filesApi.downloadFile(params.row.fileUrl);
              }
            }}
          >
            Download
          </Button>
          <Button 
            variant="outlined" 
            size="small"
            color="error"
            sx={{ borderRadius: 1 }}
            onClick={async () => {
              if (confirm('Are you sure you want to delete this file?')) {
                try {
                  await filesApi.deleteFile(params.row.id);
                  await fetchFiles(); // Refresh files list
                } catch (error: any) {
                  alert(error.response?.data?.message || 'Failed to delete file');
                }
              }
            }}
          >
            Delete
          </Button>
        </Box>
      )
    },
  ];



  return (
    <Box sx={{ p: 3 }}>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" color="#1A1A1A">Files Management</Typography>
        <Button 
          variant="contained" 
          startIcon={<UploadIcon />}
          onClick={handleDialogOpen}
          sx={{ 
            bgcolor: '#305464', 
            '&:hover': { bgcolor: '#2C3E50' },
            borderRadius: 2,
          }}
        >
          Upload File
        </Button>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      ) : (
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
          <ReusableDataGrid rows={files} columns={columns} />
        </Paper>
      )}

      {/* File Upload Dialog */}
      <Dialog open={openDialog} onClose={handleDialogClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            Upload New File
            <IconButton onClick={handleDialogClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3} sx={{ mt: 1 }}>
            <input
              accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.gif"
              style={{ display: 'none' }}
              id="file-upload"
              type="file"
              onChange={handleFileSelect}
            />
            <label htmlFor="file-upload">
              <Box
                sx={{
                  border: '2px dashed #e0e0e0',
                  borderRadius: 1,
                  p: 3,
                  textAlign: 'center',
                  cursor: 'pointer',
                  '&:hover': {
                    backgroundColor: 'rgba(0, 0, 0, 0.04)',
                  },
                }}
              >
                <UploadIcon sx={{ fontSize: 48, color: '#9e9e9e', mb: 1 }} />
                <Typography variant="body1">
                  {selectedFile ? selectedFile.name : 'Click to select file'}
                </Typography>
                {selectedFile && (
                  <Typography variant="caption" color="text.secondary" display="block" mt={1}>
                    Size: {filesApi.formatFileSize(selectedFile.size)}
                  </Typography>
                )}
              </Box>
            </label>
            
            <FormControl fullWidth>
              <InputLabel>Select User</InputLabel>
              <Select
                value={selectedUserId}
                label="Select User"
                onChange={(e) => setSelectedUserId(e.target.value)}
              >
                {users.map(user => (
                  <MenuItem key={user.id} value={user.id}>
                   {user.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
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
            onClick={handleUploadFile} 
            variant="contained"
            sx={{ bgcolor: '#305464', '&:hover': { bgcolor: '#2C3E50' } }}
            disabled={!selectedFile || !selectedUserId || uploading}
            startIcon={uploading ? <CircularProgress size={16} /> : undefined}
          >
            {uploading ? 'Uploading...' : 'Upload File'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default FilesPage;