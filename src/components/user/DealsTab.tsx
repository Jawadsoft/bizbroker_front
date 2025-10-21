

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Paper,
  Card,
  CardContent,
  Chip,
  Divider,
  LinearProgress,
  Grid,
  Avatar,
  IconButton,
  Stack,
  TextField,
  InputAdornment,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  CircularProgress,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Add as AddIcon,
  MoreVert as MoreVertIcon,
  Search as SearchIcon,
  FilterList as FilterListIcon,
  ExpandMore as ExpandMoreIcon,
  Description as DescriptionIcon,
  Upload as UploadIcon,
  Check as CheckIcon,
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
  InfoOutlined as InfoIcon,
  Delete as DeleteIcon,
  Download as DownloadIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { dealsApi, type Deal, type Stage, type Document } from 'src/services/dealsApi';

// Import types from dealsApi

const DealsTab: React.FC = () => {
  const { id: userId } = useParams<{ id: string }>();
  
  // State for deals data
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // State for search and filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  
  // State for upload dialog
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [currentStageId, setCurrentStageId] = useState('');
  const [currentDealId, setCurrentDealId] = useState('');
  const [documentStatus, setDocumentStatus] = useState<'completed' | 'pending' | 'in-progress'>('pending');
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  // State for document actions menu
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedDocumentId, setSelectedDocumentId] = useState('');
  const [selectedDealId, setSelectedDealId] = useState('');
  const open = Boolean(anchorEl);
  
  // State for notifications
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'info'
  });

  // Fetch deals on component mount
  useEffect(() => {
    if (userId) {
      fetchDeals();
    }
  }, [userId, searchQuery, statusFilter]);

  const fetchDeals = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await dealsApi.getUserDeals(userId!, searchQuery, statusFilter);
      
      if (response.success) {
        setDeals(response.data);
      } else {
        setError(response.message || 'Failed to fetch deals');
      }
    } catch (error: any) {
      console.error('Error fetching deals:', error);
      setError(error.response?.data?.message || 'Failed to fetch deals');
    } finally {
      setLoading(false);
    }
  };

  // Get the first deal (assuming single deal per user for now)
  const currentDeal = deals.length > 0 ? deals[0] : null;
  const stages = currentDeal?.stages || [];

  // Calculate overall progress
  const calculateOverallProgress = () => {
    if (!stages.length) return 0;
    return dealsApi.calculateOverallProgress(stages);
  };

  // Get overall status
  const getOverallStatus = () => {
    if (!stages.length) return 'pending';
    return dealsApi.getOverallStatus(stages);
  };

  // Get status color
  const getStatusColor = (status: 'completed' | 'pending' | 'in-progress') => {
    return dealsApi.getStatusColor(status);
  };

  // Get status icon
  const getStatusIcon = (status: 'completed' | 'pending' | 'in-progress') => {
    switch (status) {
      case 'completed':
        return <CheckIcon fontSize="small" />;
      case 'in-progress':
        return <PlayArrowIcon fontSize="small" />;
      case 'pending':
        return <PauseIcon fontSize="small" />;
      default:
        return <PauseIcon fontSize="small" />;
    }
  };

  // Handle search change
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  // Handle status filter change
  const handleStatusFilterChange = (event: any) => {
    setStatusFilter(event.target.value);
  };

  // Handle document menu open
  const handleDocumentMenuOpen = (event: React.MouseEvent<HTMLElement>, dealId: string, documentId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedDocumentId(documentId);
    setSelectedDealId(dealId);
  };

  // Handle document menu close
  const handleDocumentMenuClose = () => {
    setAnchorEl(null);
    setSelectedDocumentId('');
    setSelectedDealId('');
  };

  // Handle document status change
  const handleDocumentStatusChange = async (status: 'completed' | 'pending' | 'in-progress') => {
    try {
      await dealsApi.updateDocumentStatus(selectedDealId, selectedDocumentId, status.toUpperCase() as 'PENDING' | 'IN_PROGRESS' | 'COMPLETED');
      
      // Refresh deals to get updated data
      await fetchDeals();
      
      setSnackbar({
        open: true,
        message: 'Document status updated successfully',
        severity: 'success'
      });
    } catch (error: any) {
      console.error('Error updating document status:', error);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || 'Failed to update document status',
        severity: 'error'
      });
    } finally {
      handleDocumentMenuClose();
    }
  };

  // Handle document delete
  const handleDocumentDelete = async () => {
    try {
      await dealsApi.deleteDocument(selectedDealId, selectedDocumentId);
      
      // Refresh deals to get updated data
      await fetchDeals();
      
      setSnackbar({
        open: true,
        message: 'Document deleted successfully',
        severity: 'success'
      });
    } catch (error: any) {
      console.error('Error deleting document:', error);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || 'Failed to delete document',
        severity: 'error'
      });
    } finally {
      handleDocumentMenuClose();
    }
  };

  // Handle upload dialog open
  const handleUploadDialogOpen = (dealId: string, stageId: string) => {
    setCurrentDealId(dealId);
    setCurrentStageId(stageId);
    setUploadDialogOpen(true);
  };

  // Handle upload dialog close
  const handleUploadDialogClose = () => {
    setUploadDialogOpen(false);
    setCurrentDealId('');
    setCurrentStageId('');
    setSelectedFile(null);
    setDocumentStatus('pending');
  };

  // Handle file selection
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const validation = dealsApi.validateFile(file);
      if (validation.isValid) {
        setSelectedFile(file);
      } else {
        setSnackbar({
          open: true,
          message: validation.errors.join(', '),
          severity: 'error'
        });
      }
    }
  };

  // Handle document upload
  const handleDocumentUpload = async () => {
    if (!selectedFile || !currentDealId || !currentStageId) return;

    try {
      setUploading(true);
      
      await dealsApi.uploadDocument(currentDealId, currentStageId, selectedFile, documentStatus.toUpperCase() as 'PENDING' | 'IN_PROGRESS' | 'COMPLETED');
      
      // Refresh deals to get updated data
      await fetchDeals();
      
      setSnackbar({
        open: true,
        message: 'Document uploaded successfully',
        severity: 'success'
      });
      
      handleUploadDialogClose();
    } catch (error: any) {
      console.error('Error uploading document:', error);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || 'Failed to upload document',
        severity: 'error'
      });
    } finally {
      setUploading(false);
    }
  };

  // Handle document download
  const handleDocumentDownload = (fileUrl: string) => {
    dealsApi.downloadDocument(fileUrl);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
        <Button 
          variant="contained" 
          onClick={fetchDeals}
          startIcon={<RefreshIcon />}
        >
          Retry
        </Button>
      </Box>
    );
  }

  if (!currentDeal) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
          No deals found
        </Typography>
        <Typography variant="body2" color="text.secondary">
          A deal will be created automatically when you start the process.
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      {/* Overall Progress Section */}
      <Card variant="outlined" sx={{ mb: 3, bgcolor: '#F9FAFB' }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">{currentDeal.name}</Typography>
            <Chip
              icon={getStatusIcon(getOverallStatus())}
              label={getOverallStatus().replace('-', ' ').toUpperCase()}
              sx={{
                bgcolor: `${getStatusColor(getOverallStatus())}20`,
                color: getStatusColor(getOverallStatus()),
                borderRadius: 1,
              }}
            />
          </Box>
          
          <LinearProgress 
            variant="determinate" 
            value={calculateOverallProgress()} 
            sx={{ 
              height: 10, 
              borderRadius: 1,
              bgcolor: '#E5E7EB',
              '& .MuiLinearProgress-bar': {
                bgcolor: getStatusColor(getOverallStatus()),
              }
            }}
          />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
            <Typography variant="body2" color="text.secondary">
              {calculateOverallProgress()}% Complete
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {stages.filter(stage => stage.status === 'completed').length}/{stages.length} Stages
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <Box sx={{ display: 'flex', mb: 3, gap: 2 }}>
        <TextField
          fullWidth
          placeholder="Search stages or documents"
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
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={statusFilter}
            label="Status"
            onChange={handleStatusFilterChange}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="completed">Completed</MenuItem>
            <MenuItem value="in-progress">In Progress</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
          </Select>
        </FormControl>
        <Button 
          variant="outlined" 
          startIcon={<RefreshIcon />}
          onClick={fetchDeals}
          sx={{ minWidth: 120, borderRadius: 2 }}
        >
          Refresh
        </Button>
      </Box>

      {/* Stages Accordion */}
      {stages.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 5 }}>
          <Typography variant="body2" color="text.secondary">
            No stages found
          </Typography>
        </Box>
      ) : (
        <Box>
          {stages.map((stage) => (
            <Accordion key={stage.id} sx={{ mb: 2, border: '1px solid #E5E7EB', borderRadius: '8px !important', '&:before': { display: 'none' } }}>
              <AccordionSummary 
                expandIcon={<ExpandMoreIcon />}
                sx={{ 
                  borderBottom: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  bgcolor: '#F9FAFB',
                }}
              >
                <Box sx={{ display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography variant="subtitle1" fontWeight="medium">
                      {stage.name}
                    </Typography>
                    <Chip
                      size="small"
                      icon={getStatusIcon(stage.status)}
                      label={stage.status.replace('-', ' ').toUpperCase()}
                      sx={{
                        ml: 2,
                        bgcolor: `${getStatusColor(stage.status)}20`,
                        color: getStatusColor(stage.status),
                        borderRadius: 1,
                      }}
                    />
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={stage.progress} 
                    sx={{ 
                      width: '30%',
                      height: 8, 
                      borderRadius: 1,
                      bgcolor: '#E5E7EB',
                      '& .MuiLinearProgress-bar': {
                        bgcolor: getStatusColor(stage.status),
                      }
                    }}
                  />
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                    <InfoIcon fontSize="small" sx={{ mr: 0.5 }} />
                    {stage.description}
                  </Typography>
                </Box>
                
                <Divider sx={{ mb: 2 }} />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="subtitle2">Documents</Typography>
                  <Button 
                    variant="outlined" 
                    startIcon={<UploadIcon />}
                    size="small"
                    onClick={() => handleUploadDialogOpen(currentDeal.id, stage.id)}
                  >
                    Upload Document
                  </Button>
                </Box>
                
                {stage.documents.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 3, bgcolor: '#F9FAFB', borderRadius: 1 }}>
                    <DescriptionIcon sx={{ color: '#D1D5DB', fontSize: 40 }} />
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      No documents uploaded yet
                    </Typography>
                    <Button 
                      variant="text" 
                      startIcon={<UploadIcon />}
                      size="small"
                      sx={{ mt: 1 }}
                      onClick={() => handleUploadDialogOpen(currentDeal.id, stage.id)}
                    >
                      Upload Document
                    </Button>
                  </Box>
                ) : (
                  <List sx={{ width: '100%', bgcolor: '#F9FAFB', borderRadius: 1 }}>
                    {stage.documents.map((document) => (
                      <ListItem
                        key={document.id}
                        secondaryAction={
                          <IconButton edge="end" onClick={(e) => handleDocumentMenuOpen(e, currentDeal.id, document.id)}>
                            <MoreVertIcon />
                          </IconButton>
                        }
                        sx={{ 
                          borderBottom: '1px solid #E5E7EB', 
                          '&:last-child': { borderBottom: 'none' } 
                        }}
                      >
                        <ListItemIcon>
                          <DescriptionIcon />
                        </ListItemIcon>
                        <ListItemText
                          primary={document.name}
                          secondary={
                            <React.Fragment>
                              <Typography
                                component="span"
                                variant="body2"
                                color="text.primary"
                                sx={{ display: 'inline' }}
                              >
                                {document.uploadedBy} • {new Date(document.uploadDate).toLocaleDateString()}
                              </Typography>
                              {" — "}{document.fileSize}
                              <Chip
                                size="small"
                                label={document.status.replace('-', ' ')}
                                sx={{
                                  ml: 1,
                                  height: 20,
                                  fontSize: '0.625rem',
                                  bgcolor: `${getStatusColor(document.status)}20`,
                                  color: getStatusColor(document.status),
                                  borderRadius: 1,
                                }}
                              />
                            </React.Fragment>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                )}
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      )}

      {/* Document Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleDocumentMenuClose}
      >
        <MenuItem onClick={() => handleDocumentStatusChange('completed')}>
          <ListItemIcon>
            <CheckIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Mark as Complete</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleDocumentStatusChange('in-progress')}>
          <ListItemIcon>
            <PlayArrowIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Mark as In Progress</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleDocumentStatusChange('pending')}>
          <ListItemIcon>
            <PauseIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Mark as Pending</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => handleDocumentDownload(selectedDocumentId)}>
          <ListItemIcon>
            <DownloadIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Download</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleDocumentDelete} sx={{ color: 'error.main' }}>
          <ListItemIcon>
            <DeleteIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>

      {/* Upload Document Dialog */}
      <Dialog fullWidth open={uploadDialogOpen} onClose={handleUploadDialogClose}>
        <DialogTitle>Upload Document</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <input
              accept="application/pdf,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/*,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              id="file-upload"
              type="file"
              style={{ display: 'none' }}
              onChange={handleFileSelect}
            />
            <label htmlFor="file-upload">
              <Button 
                variant="outlined" 
                component="span" 
                startIcon={<UploadIcon />}
                fullWidth
                sx={{ height: 100, borderStyle: 'dashed' }}
              >
                {selectedFile ? selectedFile.name : 'Click to select file'}
              </Button>
            </label>
            
            {selectedFile && (
              <Box sx={{ mt: 2, p: 2, bgcolor: '#F9FAFB', borderRadius: 1 }}>
                <Typography variant="body2">
                  <strong>Selected file:</strong> {selectedFile.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Size: {dealsApi.formatFileSize(selectedFile.size)}
                </Typography>
              </Box>
            )}
            
            <FormControl fullWidth margin="normal">
              <InputLabel id="document-status-label">Document Status</InputLabel>
              <Select
                labelId="document-status-label"
                value={documentStatus}
                label="Document Status"
                onChange={(e) => setDocumentStatus(e.target.value as 'completed' | 'pending' | 'in-progress')}
              >
                <MenuItem value="completed">Complete</MenuItem>
                <MenuItem value="in-progress">In Progress</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUploadDialogClose}>Cancel</Button>
          <Button 
            onClick={handleDocumentUpload} 
            variant="contained"
            disabled={!selectedFile || uploading}
          >
            {uploading ? <CircularProgress size={20} color="inherit" /> : 'Upload'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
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

export default DealsTab;