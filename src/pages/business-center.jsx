import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  Grid,
  CardContent,
  CardMedia,
  Button,
  Chip,
  Rating,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  CircularProgress,
  Fab,
  Tooltip,
  Paper,
  Avatar,
  Divider,
  FormHelperText,
  InputAdornment
} from '@mui/material';

import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Business as BusinessIcon,
  LocationOn as LocationIcon,
  AttachMoney as MoneyIcon,
  Star as StarIcon,
  CloudUpload as CloudUploadIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Language as WebsiteIcon,
  People as PeopleIcon,
  CalendarToday as CalendarIcon,
  Home as HomeIcon,
  Close as CloseIcon
} from '@mui/icons-material';

// US States data
const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
  'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
  'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan',
  'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire',
  'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio',
  'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia',
  'Wisconsin', 'Wyoming'
];

// Industry options
const INDUSTRIES = [
  'Technology', 'Healthcare', 'Finance', 'Retail', 'Manufacturing', 'Education',
  'Real Estate', 'Food & Beverage', 'Transportation', 'Entertainment', 'Construction',
  'Energy', 'Automotive', 'Fashion', 'Sports', 'Media', 'Consulting', 'Other'
];

const BusinessCenter = () => {
  const [businesses, setBusinesses] = useState([
    {
      id: 1,
      name: 'Tech Innovations Corp',
      description: 'Leading technology solutions provider specializing in AI and machine learning applications for enterprise clients.',
      state: 'California',
      cashflow: 2500000,
      review: 4.8,
      industry: 'Technology',
      address: '123 Silicon Valley Blvd, San Francisco, CA 94102',
      phone: '(555) 123-4567',
      email: 'contact@techinnovations.com',
      website: 'https://techinnovations.com',
      foundedYear: 2018,
      employeeCount: 150,
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Green Earth Solutions',
      description: 'Sustainable energy consulting firm helping businesses transition to renewable energy sources.',
      state: 'New York',
      cashflow: 1800000,
      review: 4.6,
      industry: 'Energy',
      address: '456 Broadway Ave, New York, NY 10001',
      phone: '(555) 987-6543',
      email: 'info@greenearthsolutions.com',
      website: 'https://greenearthsolutions.com',
      foundedYear: 2015,
      employeeCount: 85,
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&h=300&fit=crop'
    }
  ]);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [editingBusiness, setEditingBusiness] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    state: '',
    cashflow: '',
    review: '',
    industry: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    foundedYear: '',
    employeeCount: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Business name is required';
    if (!formData.state) errors.state = 'State is required';
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Invalid email format';
    }
    if (formData.website && !/^https?:\/\/.+/.test(formData.website)) {
      errors.website = 'Website must start with http:// or https://';
    }
    if (formData.cashflow && formData.cashflow < 0) {
      errors.cashflow = 'Cashflow cannot be negative';
    }
    if (formData.review && (formData.review < 0 || formData.review > 5)) {
      errors.review = 'Review must be between 0 and 5';
    }
    if (formData.foundedYear && (formData.foundedYear < 1900 || formData.foundedYear > new Date().getFullYear())) {
      errors.foundedYear = `Year must be between 1900 and ${new Date().getFullYear()}`;
    }
    if (formData.employeeCount && formData.employeeCount < 0) {
      errors.employeeCount = 'Employee count cannot be negative';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOpenModal = (business = null) => {
    if (business) {
      setEditingBusiness(business);
      setFormData({
        name: business.name || '',
        description: business.description || '',
        state: business.state || '',
        cashflow: business.cashflow || '',
        review: business.review || '',
        industry: business.industry || '',
        address: business.address || '',
        phone: business.phone || '',
        email: business.email || '',
        website: business.website || '',
        foundedYear: business.foundedYear || '',
        employeeCount: business.employeeCount || ''
      });
      setImagePreview(business.image || '');
    } else {
      setEditingBusiness(null);
      setFormData({
        name: '',
        description: '',
        state: '',
        cashflow: '',
        review: '',
        industry: '',
        address: '',
        phone: '',
        email: '',
        website: '',
        foundedYear: '',
        employeeCount: ''
      });
      setImagePreview('');
    }
    setFormErrors({});
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setEditingBusiness(null);
    setFormData({
      name: '',
      description: '',
      state: '',
      cashflow: '',
      review: '',
      industry: '',
      address: '',
      phone: '',
      email: '',
      website: '',
      foundedYear: '',
      employeeCount: ''
    });
    setFormErrors({});
    setImageFile(null);
    setImagePreview('');
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size must be less than 5MB');
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    const newBusiness = {
      id: editingBusiness ? editingBusiness.id : Date.now(),
      ...formData,
      cashflow: formData.cashflow ? parseInt(formData.cashflow) : 0,
      review: formData.review ? parseFloat(formData.review) : 0,
      foundedYear: formData.foundedYear ? parseInt(formData.foundedYear) : null,
      employeeCount: formData.employeeCount ? parseInt(formData.employeeCount) : 0,
      image: imagePreview
    };

    if (editingBusiness) {
      setBusinesses(prev => prev.map(b => b.id === editingBusiness.id ? newBusiness : b));
    } else {
      setBusinesses(prev => [...prev, newBusiness]);
    }

    handleCloseModal();
  };

  const handleDelete = (businessId) => {
    if (window.confirm('Are you sure you want to delete this business?')) {
      setBusinesses(prev => prev.filter(b => b.id !== businessId));
    }
  };

  const BusinessCard = ({ business }) => (
    <Card sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column', 
      transition: 'all 0.3s ease',
      '&:hover': { 
        transform: 'translateY(-8px)',
        boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
      }
    }}>
      <CardMedia
        component="img"
        height="200"
        image={business.image || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop'}
        alt={business.name}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 600, lineHeight: 1.3 }}>
            {business.name}
          </Typography>
          <Box>
            <IconButton
              size="small"
              onClick={() => handleOpenModal(business)}
              sx={{ mr: 0.5, color: 'primary.main' }}
            >
              <EditIcon />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => handleDelete(business.id)}
              color="error"
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <LocationIcon sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            {business.state}
          </Typography>
        </Box>

        {business.industry && (
          <Chip
            label={business.industry}
            size="small"
            sx={{ mb: 2, alignSelf: 'flex-start' }}
            color="primary"
            variant="outlined"
          />
        )}

        {business.cashflow && (
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <MoneyIcon sx={{ fontSize: 16, mr: 1, color: 'success.main' }} />
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
              ${business.cashflow.toLocaleString()}
            </Typography>
          </Box>
        )}

        {business.review && (
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Rating value={business.review} readOnly size="small" />
            <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
              ({business.review})
            </Typography>
          </Box>
        )}

        {business.description && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              mt: 'auto',
              lineHeight: 1.5
            }}
          >
            {business.description}
          </Typography>
        )}
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, color: 'primary.main' }}>
          Business Center
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage and view all businesses in our center
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {businesses.map((business) => (
          <Grid xs={12} sm={6} md={4} lg={3} key={business.id}>
            <BusinessCard business={business} />
          </Grid>
        ))}
      </Grid>

      {businesses.length === 0 && !loading && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <BusinessIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No businesses found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Add your first business to get started
          </Typography>
        </Box>
      )}

      {/* Add Business FAB */}
      <Tooltip title="Add Business">
        <Fab
          color="primary"
          aria-label="add business"
          onClick={() => handleOpenModal()}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            boxShadow: 4,
          }}
        >
          <AddIcon />
        </Fab>
      </Tooltip>

      {/* Add/Edit Business Modal */}
      <Dialog
        open={openModal}
        onClose={handleCloseModal}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            maxHeight: '90vh'
          }
        }}
      >
        <DialogTitle sx={{ 
          pb: 2, 
          borderBottom: '1px solid', 
          borderColor: 'divider',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Typography variant="h5" component="div" sx={{ fontWeight: 600 }}>
            {editingBusiness ? 'Edit Business' : 'Add New Business'}
          </Typography>
          <IconButton onClick={handleCloseModal} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        
        <DialogContent sx={{ pt: 3, pb: 0 }}>
  <Grid container spacing={4}>
    {/* Left Column - Image Upload */}
    <Grid item xs={12} md={4}>
      <Paper
        sx={{
          p: 3,
          bgcolor: 'grey.50',
          borderRadius: 2,
          height: 'fit-content',
          position: 'sticky',
          top: 16,
        }}
      >
        <Typography
          variant="h6"
          gutterBottom
          sx={{ display: 'flex', alignItems: 'center', mb: 2 }}
        >
          <CloudUploadIcon sx={{ mr: 1 }} />
          Business Images
        </Typography>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <input
            accept="image/*"
            type="file"
            onChange={handleImageChange}
            style={{ display: 'none' }}
            id="image-upload"
          />
          <label htmlFor="image-upload" style={{ width: '100%' }}>
            <Button
              variant="outlined"
              component="span"
              startIcon={<CloudUploadIcon />}
              sx={{ borderRadius: 2, width: '100%' }}
            >
              Choose Image
            </Button>
          </label>

          {imagePreview && (
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <Avatar
                src={imagePreview}
                alt="Preview"
                sx={{ width: 120, height: 120, borderRadius: 2 }}
                variant="rounded"
              />
              <Typography
                variant="caption"
                color="text.secondary"
                textAlign="center"
              >
                Image preview
              </Typography>
            </Box>
          )}
        </Box>
      </Paper>
    </Grid>

    {/* Right Column - Form Fields */}
    <Grid item xs={12} md={8}>
      <Grid container spacing={3}>
        {/* Basic Information Section */}
        <Grid item xs={12}>
          <Typography
            variant="h6"
            gutterBottom
            sx={{ display: 'flex', alignItems: 'center', mb: 2 }}
          >
            <BusinessIcon sx={{ mr: 1 }} />
            Basic Information
          </Typography>
          <Divider sx={{ mb: 3 }} />
        </Grid>

        <Grid item xs={12} lg={6}>
          <TextField
            fullWidth
            label="Business Name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            required
            error={!!formErrors.name}
            helperText={formErrors.name}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
          />
        </Grid>

        <Grid item xs={12} lg={6}>
          <FormControl fullWidth required error={!!formErrors.state}>
            <InputLabel>State</InputLabel>
            <Select
              value={formData.state}
              onChange={(e) => handleInputChange('state', e.target.value)}
              label="State"
              sx={{ borderRadius: 2 }}
            >
              {US_STATES.map((state) => (
                <MenuItem key={state} value={state}>
                  {state}
                </MenuItem>
              ))}
            </Select>
            {formErrors.state && (
              <FormHelperText error>{formErrors.state}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={12} lg={6}>
          <FormControl fullWidth>
            <InputLabel>Industry</InputLabel>
            <Select
              value={formData.industry}
              onChange={(e) => handleInputChange('industry', e.target.value)}
              label="Industry"
              sx={{ borderRadius: 2 }}
            >
              {INDUSTRIES.map((industry) => (
                <MenuItem key={industry} value={industry}>
                  {industry}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} lg={6}>
          <TextField
            fullWidth
            label="Founded Year"
            type="number"
            value={formData.foundedYear}
            onChange={(e) => handleInputChange('foundedYear', e.target.value)}
            inputProps={{ min: 1900, max: new Date().getFullYear() }}
            error={!!formErrors.foundedYear}
            helperText={
              formErrors.foundedYear ||
              `Year between 1900 and ${new Date().getFullYear()}`
            }
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <CalendarIcon sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
          />
        </Grid>

        {/* Financial Information Section */}
        <Grid item xs={12}>
          <Typography
            variant="h6"
            gutterBottom
            sx={{
              display: 'flex',
              alignItems: 'center',
              mb: 2,
              mt: 3,
            }}
          >
            <MoneyIcon sx={{ mr: 1 }} />
            Financial & Performance
          </Typography>
          <Divider sx={{ mb: 3 }} />
        </Grid>

        <Grid item xs={12} lg={4}>
          <TextField
            fullWidth
            label="Annual Cashflow"
            type="number"
            value={formData.cashflow}
            onChange={(e) => handleInputChange('cashflow', e.target.value)}
            error={!!formErrors.cashflow}
            helperText={formErrors.cashflow}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Typography>$</Typography>
                </InputAdornment>
              ),
            }}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
          />
        </Grid>

        <Grid item xs={12} lg={4}>
          <TextField
            fullWidth
            label="Review Rating"
            type="number"
            value={formData.review}
            onChange={(e) => handleInputChange('review', e.target.value)}
            inputProps={{ min: 0, max: 5, step: 0.1 }}
            error={!!formErrors.review}
            helperText={formErrors.review || 'Rating from 0 to 5'}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <StarIcon sx={{ color: 'warning.main' }} />
                </InputAdornment>
              ),
            }}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
          />
        </Grid>

        <Grid item xs={12} lg={4}>
          <TextField
            fullWidth
            label="Employee Count"
            type="number"
            value={formData.employeeCount}
            onChange={(e) => handleInputChange('employeeCount', e.target.value)}
            error={!!formErrors.employeeCount}
            helperText={formErrors.employeeCount}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PeopleIcon sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
          />
        </Grid>

        {/* Contact Information Section */}
        <Grid item xs={12}>
          <Typography
            variant="h6"
            gutterBottom
            sx={{
              display: 'flex',
              alignItems: 'center',
              mb: 2,
              mt: 3,
            }}
          >
            <PhoneIcon sx={{ mr: 1 }} />
            Contact Information
          </Typography>
          <Divider sx={{ mb: 3 }} />
        </Grid>

        <Grid item xs={12} lg={4}>
          <TextField
            fullWidth
            label="Phone"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PhoneIcon sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
          />
        </Grid>

        <Grid item xs={12} lg={4}>
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            error={!!formErrors.email}
            helperText={formErrors.email}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
          />
        </Grid>

        <Grid item xs={12} lg={4}>
          <TextField
            fullWidth
            label="Website"
            value={formData.website}
            onChange={(e) => handleInputChange('website', e.target.value)}
            error={!!formErrors.website}
            helperText={formErrors.website}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <WebsiteIcon sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Address"
            multiline
            rows={2}
            value={formData.address}
            onChange={(e) => handleInputChange('address', e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <HomeIcon sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Business Description"
            multiline
            rows={4}
            value={formData.description}
            onChange={(e) =>
              handleInputChange('description', e.target.value)
            }
            placeholder="Describe your business, services, and what makes it unique..."
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
          />
        </Grid>
      </Grid>
    </Grid>
  </Grid>
</DialogContent>

        
        <DialogActions sx={{ p: 3, borderTop: '1px solid', borderColor: 'divider' }}>
          <Button onClick={handleCloseModal} sx={{ borderRadius: 2 }}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            variant="contained" 
            size="large"
            sx={{ borderRadius: 2, px: 4 }}
          >
            {editingBusiness ? 'Update Business' : 'Create Business'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default BusinessCenter;