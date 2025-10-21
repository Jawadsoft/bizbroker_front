import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActionArea,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Snackbar,
  CircularProgress,
} from '@mui/material';
import {
  FilterList as FilterListIcon,
  Search as SearchIcon,
  MoreVert as MoreVertIcon,
  Description as DescriptionIcon,
  PictureAsPdf as PdfIcon,
  Delete as DeleteIcon,
  Download as DownloadIcon,
  Share as ShareIcon,
  CloudUpload as CloudUploadIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { filesApi } from 'src/services/filesApi';

interface File {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'other';
  size: string;
  uploadedBy: string;
  uploadDate: string;
  thumbnail?: string;
  file?: Blob;
  fileUrl?: string;
}

interface FilesTabProps {
  userId: string;
}

const FilesTab: React.FC<FilesTabProps> = ({ userId }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [openUploadDialog, setOpenUploadDialog] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [showError, setShowError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Files data from API
  const [files, setFiles] = useState<File[]>([]);

  // Fetch files from API
  const fetchFiles = async () => {
    try {
      setLoading(true);
      console.log('Fetching files for userId:', userId);
      const response = await filesApi.getUserFiles(userId, searchQuery);
      console.log('Files response:', response);
      setFiles(response.data || []);
    } catch (error: any) {
      console.error('Error fetching files:', error);
      setErrorMessage(error.response?.data?.message || 'Failed to fetch files');
      setShowError(true);
    } finally {
      setLoading(false);
    }
  };

  // Load files on component mount and when search query changes
  useEffect(() => {
    fetchFiles();
  }, [userId, searchQuery]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, fileId: string) => {
    setMenuAnchorEl(event.currentTarget);
    setSelectedFileId(fileId);
  };

  const handleMenuClose = () => {
    setMenuAnchorEl(null);
    setSelectedFileId(null);
  };

  const handleOpenUploadDialog = () => {
    setOpenUploadDialog(true);
    setSelectedFile(null);
    setErrorMessage('');
  };

  const handleCloseUploadDialog = () => {
    setOpenUploadDialog(false);
    setSelectedFile(null);
    setErrorMessage('');
  };

  const handleSelectFile = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    
    if (!file) {
      return;
    }

    // Validate file using API helper
    const validation = filesApi.validateFile(file);
    if (!validation.isValid) {
      setErrorMessage(validation.errors.join(', '));
      setShowError(true);
      return;
    }

    // Format file size
    const fileSize = file.size / (1024 * 1024);
    const formattedSize = fileSize < 1 
      ? `${Math.round(fileSize * 1024)} KB` 
      : `${fileSize.toFixed(1)} MB`;

    const fileType = file.name.toLowerCase().endsWith('.pdf') ? 'pdf' : 'doc';
    
    setSelectedFile({
      id: `temp-${Date.now()}`,
      name: file.name,
      type: fileType,
      size: formattedSize,
      uploadedBy: 'You',
      uploadDate: new Date().toISOString().split('T')[0],
      file: file,
    });
  };

  const handleUploadFile = async () => {
    if (selectedFile?.file) {
      try {
        setUploading(true);
        await filesApi.uploadFile(userId, selectedFile.file);
        await fetchFiles(); // Refresh files list
        setOpenUploadDialog(false);
        setSelectedFile(null);
      } catch (error: any) {
        setErrorMessage(error.response?.data?.message || 'Failed to upload file');
        setShowError(true);
      } finally {
        setUploading(false);
      }
    }
  };

  const handleDeleteFile = async () => {
    if (selectedFileId) {
      try {
        await filesApi.deleteFile(selectedFileId);
        await fetchFiles(); // Refresh files list
        handleMenuClose();
      } catch (error: any) {
        setErrorMessage(error.response?.data?.message || 'Failed to delete file');
        setShowError(true);
      }
    }
  };

  // Files are already filtered by the API based on search query
  const filteredFiles = files;

  const getFileIcon = (fileType: string) => {
    switch (fileType) {
      case 'pdf':
        return <PdfIcon sx={{ fontSize: 40, color: '#EF4444' }} />;
      case 'doc':
        return <DescriptionIcon sx={{ fontSize: 40, color: '#2563EB' }} />;
      default:
        return <DescriptionIcon sx={{ fontSize: 40, color: '#6B7280' }} />;
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Files</Typography>
        <Button 
          variant="contained" 
          startIcon={<CloudUploadIcon />}
          sx={{ borderRadius: 2 }}
          onClick={handleOpenUploadDialog}
        >
          Upload File
        </Button>
      </Box>

      <Box sx={{ display: 'flex', mb: 3, gap: 2 }}>
        <TextField
          fullWidth
          placeholder="Search files"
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
        {/* <Button 
          variant="outlined" 
          startIcon={<FilterListIcon />}
          sx={{ minWidth: 120, borderRadius: 2 }}
        >
          Filter
        </Button> */}
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : filteredFiles.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 5 }}>
          <Typography variant="body2" color="text.secondary">
            No files yet, drop some here
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={2}>
          {filteredFiles.map((file) => (
            <Grid size={{xs: 12, sm:6}} key={file.id}>
              <Card variant="outlined">
                <CardActionArea>
                  <Box sx={{ p: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', height: 100 }}>
                    {getFileIcon(file.type)}
                  </Box>
                </CardActionArea>
                <Divider />
                <CardContent sx={{ py: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="body2" noWrap sx={{ maxWidth: 180 }}>
                        {file.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {file.size} • {new Date(file.uploadDate).toLocaleDateString()}
                      </Typography>
                    </Box>
                    <IconButton 
                      size="small"
                      onClick={(e) => handleMenuOpen(e, file.id)}
                    >
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* File options menu */}
      <Menu
        anchorEl={menuAnchorEl}
        open={Boolean(menuAnchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => {
          const file = files.find(f => f.id === selectedFileId);
          if (file?.fileUrl) {
            filesApi.downloadFile(file.fileUrl);
          }
          handleMenuClose();
        }}>
          <ListItemIcon>
            <DownloadIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Download</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleDeleteFile} sx={{ color: 'error.main' }}>
          <ListItemIcon>
            <DeleteIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>

      {/* Upload Dialog */}
      <Dialog
        open={openUploadDialog}
        onClose={handleCloseUploadDialog}
        aria-labelledby="upload-dialog-title"
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle id="upload-dialog-title">
          Upload File
          <IconButton
            aria-label="close"
            onClick={handleCloseUploadDialog}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ my: 2 }}>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Only PDF and DOC files are accepted
            </Typography>
            
            {selectedFile ? (
              <Box sx={{ 
                border: '1px solid #e0e0e0', 
                borderRadius: 1, 
                p: 2, 
                display: 'flex', 
                alignItems: 'center',
                gap: 2
              }}>
                {getFileIcon(selectedFile.type)}
                <Box>
                  <Typography variant="body2">
                    {selectedFile.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {selectedFile.size}
                  </Typography>
                </Box>
              </Box>
            ) : (
              <Box
                sx={{
                  border: '2px dashed #e0e0e0',
                  borderRadius: 1,
                  p: 4,
                  textAlign: 'center',
                  cursor: 'pointer',
                  '&:hover': {
                    backgroundColor: 'rgba(0, 0, 0, 0.04)',
                  },
                }}
                onClick={handleSelectFile}
              >
                <CloudUploadIcon sx={{ fontSize: 48, color: '#9e9e9e', mb: 1 }} />
                <Typography variant="body1">Click to select file</Typography>
              </Box>
            )}
            
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              style={{ display: 'none' }}
              onChange={handleFileChange}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseUploadDialog}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleUploadFile}
            disabled={!selectedFile || uploading}
            startIcon={uploading ? <CircularProgress size={16} /> : undefined}
          >
            {uploading ? 'Uploading...' : 'Upload'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Error Snackbar */}
      <Snackbar
        open={showError}
        autoHideDuration={6000}
        onClose={() => setShowError(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setShowError(false)} 
          severity="error" 
          sx={{ width: '100%' }}
        >
          {errorMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default FilesTab;