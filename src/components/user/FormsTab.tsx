import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  List,
  ListItem,
  ListItemText,
  Divider,
  InputAdornment,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Stack,
  Snackbar,
  Alert,
  SelectChangeEvent
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  FilterList as FilterListIcon,
  ExpandMore as ExpandMoreIcon,
  Description as DescriptionIcon,
  Launch as LaunchIcon,
} from '@mui/icons-material';

interface FormData {
  id: string;
  name: string;
  status: 'completed' | 'pending' | 'not-started';
  dateSubmitted?: string;
  fields: {
    label: string;
    value: string;
  }[];
}

interface FormTemplate {
  id: string;
  name: string;
  fieldTemplates: {
    label: string;
  }[];
}

const FormsTab: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedForm, setExpandedForm] = useState<string | false>('form-1');
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedFormTemplate, setSelectedFormTemplate] = useState('');
  const [formError, setFormError] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  // Sample forms data (assigned forms) - updated with actual form names
  const [forms, setForms] = useState<FormData[]>([
    {
      id: 'form-1',
      name: 'Agency Confirmation',
      status: 'completed',
      dateSubmitted: '2025-04-15',
      fields: [
        { label: 'Agency Name', value: 'Healthcare Biz Brokers' },
        { label: 'Agent Name', value: 'John Smith' },
        { label: 'Confirmation Date', value: '2025-04-15' },
        { label: 'Client Name', value: 'ABC Medical Practice' },
        { label: 'Property Address', value: '123 Main St, Anytown, CA' },
      ],
    },
    {
      id: 'form-2',
      name: 'Buyer Initial Worksheet',
      status: 'pending',
      fields: [
        { label: 'Buyer Name', value: 'Pending' },
        { label: 'Contact Information', value: 'Pending' },
        { label: 'Preferred Location', value: 'Pending' },
        { label: 'Budget Range', value: 'Pending' },
      ],
    },
    {
      id: 'form-3',
      name: 'Seller Initial Worksheet',
      status: 'not-started',
      fields: [],
    },
  ]);

  // Updated form templates with actual business forms
  const [formTemplates, setFormTemplates] = useState<FormTemplate[]>([
    {
      id: 'template-1',
      name: 'Agency Confirmation',
      fieldTemplates: [
        { label: 'Agency Name' },
        { label: 'Agent Name' },
        { label: 'Confirmation Date' },
        { label: 'Client Name' },
        { label: 'Property Address' },
      ],
    },
    {
      id: 'template-2',
      name: 'Agency Disclosure',
      fieldTemplates: [
        { label: 'Disclosure Date' },
        { label: 'Agent Name' },
        { label: 'Agency Relationship' },
        { label: 'Client Acknowledgment' },
      ],
    },
    {
      id: 'template-3',
      name: 'Broker Co-Op Agreement',
      fieldTemplates: [
        { label: 'Listing Broker' },
        { label: 'Selling Broker' },
        { label: 'Commission Split' },
        { label: 'Property Details' },
      ],
    },
    {
      id: 'template-4',
      name: 'Buyer Initial Worksheet',
      fieldTemplates: [
        { label: 'Buyer Name' },
        { label: 'Contact Information' },
        { label: 'Preferred Location' },
        { label: 'Budget Range' },
        { label: 'Financing Pre-approval' },
      ],
    },
    {
      id: 'template-5',
      name: 'Buyer Representation Agreement',
      fieldTemplates: [
        { label: 'Buyer Name' },
        { label: 'Agent Name' },
        { label: 'Agreement Period' },
        { label: 'Commission Terms' },
        { label: 'Property Search Criteria' },
      ],
    },
    {
      id: 'template-6',
      name: 'Buyer\'s Disclosure Statement',
      fieldTemplates: [
        { label: 'Buyer Name' },
        { label: 'Property Address' },
        { label: 'Disclosure Items' },
        { label: 'Buyer Acknowledgment' },
      ],
    },
    {
      id: 'template-7',
      name: 'Buyer\'s Inspection Advisory (BIA)',
      fieldTemplates: [
        { label: 'Property Address' },
        { label: 'Inspection Type' },
        { label: 'Inspector Information' },
        { label: 'Inspection Date' },
      ],
    },
    {
      id: 'template-8',
      name: 'California Consumer Privacy Act',
      fieldTemplates: [
        { label: 'Consumer Name' },
        { label: 'Privacy Rights Explanation' },
        { label: 'Data Collection Notice' },
        { label: 'Consent Acknowledgment' },
      ],
    },
    {
      id: 'template-9',
      name: 'Clinical Seller Registration Form',
      fieldTemplates: [
        { label: 'Practice Name' },
        { label: 'Medical License Number' },
        { label: 'Specialty' },
        { label: 'Years in Practice' },
      ],
    },
    {
      id: 'template-10',
      name: 'Company Records Book Agreement',
      fieldTemplates: [
        { label: 'Company Name' },
        { label: 'Record Types' },
        { label: 'Access Terms' },
        { label: 'Confidentiality Agreement' },
      ],
    },
    {
      id: 'template-11',
      name: 'Disclosure Information Advisory (DIA)',
      fieldTemplates: [
        { label: 'Property Address' },
        { label: 'Disclosure Requirements' },
        { label: 'Advisory Items' },
        { label: 'Client Acknowledgment' },
      ],
    },
    {
      id: 'template-12',
      name: 'Disclosure Statement (Out of State Seller)',
      fieldTemplates: [
        { label: 'Seller Name' },
        { label: 'Out of State Address' },
        { label: 'Property Location' },
        { label: 'Disclosure Items' },
      ],
    },
    {
      id: 'template-13',
      name: 'Electronic Signature Acknowledgement and Consent',
      fieldTemplates: [
        { label: 'Signatory Name' },
        { label: 'Electronic Signature Method' },
        { label: 'Consent Date' },
        { label: 'Document Type' },
      ],
    },
    {
      id: 'template-14',
      name: 'Fair Housing and Discrimination',
      fieldTemplates: [
        { label: 'Fair Housing Rights' },
        { label: 'Discrimination Policy' },
        { label: 'Complaint Procedure' },
        { label: 'Acknowledgment' },
      ],
    },
    {
      id: 'template-15',
      name: 'FIRPTA',
      fieldTemplates: [
        { label: 'Seller Name' },
        { label: 'Tax ID Number' },
        { label: 'Foreign Status' },
        { label: 'Withholding Amount' },
      ],
    },
    {
      id: 'template-16',
      name: 'Form 4506-T',
      fieldTemplates: [
        { label: 'Taxpayer Name' },
        { label: 'Social Security Number' },
        { label: 'Tax Years Requested' },
        { label: 'Form Types' },
      ],
    },
    {
      id: 'template-17',
      name: 'Healthcare Biz Brokers -W9 Form',
      fieldTemplates: [
        { label: 'Business Name' },
        { label: 'Tax Classification' },
        { label: 'Federal Tax ID' },
        { label: 'Address Information' },
      ],
    },
    {
      id: 'template-18',
      name: 'Invoices',
      fieldTemplates: [
        { label: 'Invoice Number' },
        { label: 'Service Description' },
        { label: 'Amount Due' },
        { label: 'Payment Terms' },
      ],
    },
    {
      id: 'template-19',
      name: 'IRS Form 8822-B',
      fieldTemplates: [
        { label: 'Business Name' },
        { label: 'EIN' },
        { label: 'Old Address' },
        { label: 'New Address' },
      ],
    },
    {
      id: 'template-20',
      name: 'LOI Questionnaire',
      fieldTemplates: [
        { label: 'Buyer Information' },
        { label: 'Purchase Price Offer' },
        { label: 'Financing Terms' },
        { label: 'Contingencies' },
      ],
    },
    {
      id: 'template-21',
      name: 'PRBS',
      fieldTemplates: [
        { label: 'Property Details' },
        { label: 'Broker Information' },
        { label: 'Service Terms' },
        { label: 'Commission Structure' },
      ],
    },
    {
      id: 'template-22',
      name: 'Proof of Funds Advisory (Buyer)',
      fieldTemplates: [
        { label: 'Buyer Name' },
        { label: 'Financial Institution' },
        { label: 'Account Balance' },
        { label: 'Verification Date' },
      ],
    },
    {
      id: 'template-23',
      name: 'Seller FAQ',
      fieldTemplates: [
        { label: 'Property Information' },
        { label: 'Selling Timeline' },
        { label: 'Pricing Expectations' },
        { label: 'Special Considerations' },
      ],
    },
    {
      id: 'template-24',
      name: 'Seller Initial Worksheet',
      fieldTemplates: [
        { label: 'Seller Name' },
        { label: 'Property Address' },
        { label: 'Desired Sale Price' },
        { label: 'Timeline to Sell' },
      ],
    },
    {
      id: 'template-25',
      name: 'Seller\'s Disclosure Statement',
      fieldTemplates: [
        { label: 'Property Address' },
        { label: 'Known Defects' },
        { label: 'Recent Repairs' },
        { label: 'Environmental Hazards' },
      ],
    },
    {
      id: 'template-26',
      name: 'Shareholder Authorization (Out of State)',
      fieldTemplates: [
        { label: 'Corporation Name' },
        { label: 'Shareholder Name' },
        { label: 'Authorization Scope' },
        { label: 'Out of State Address' },
      ],
    },
    {
      id: 'template-27',
      name: 'Shareholder Authorization',
      fieldTemplates: [
        { label: 'Corporation Name' },
        { label: 'Shareholder Name' },
        { label: 'Authorization Details' },
        { label: 'Effective Date' },
      ],
    },
    {
      id: 'template-28',
      name: 'Signature Specimen',
      fieldTemplates: [
        { label: 'Signatory Name' },
        { label: 'Title/Position' },
        { label: 'Signature Sample' },
        { label: 'Date Recorded' },
      ],
    },
    {
      id: 'template-29',
      name: 'Wire Fraud Advisory',
      fieldTemplates: [
        { label: 'Advisory Notice' },
        { label: 'Security Measures' },
        { label: 'Verification Procedures' },
        { label: 'Client Acknowledgment' },
      ],
    },
    {
      id: 'template-30',
      name: 'Wire Instructions',
      fieldTemplates: [
        { label: 'Receiving Bank' },
        { label: 'Account Number' },
        { label: 'Routing Number' },
        { label: 'Wire Amount' },
      ],
    },
  ]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleAccordionChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpandedForm(isExpanded ? panel : false);
  };

  const handleOpenDialog = () => {
    setOpenDialog(true);
    setSelectedFormTemplate('');
    setFormError('');
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleFormTemplateChange = (event: SelectChangeEvent<string>) => {
    setSelectedFormTemplate(event.target.value);
    setFormError('');
  };

  const handleAssignForm = () => {
    if (!selectedFormTemplate) {
      setFormError('Please select a form template');
      return;
    }

    // Check if form is already assigned
    const selectedTemplate = formTemplates.find(template => template.id === selectedFormTemplate);
    const isAlreadyAssigned = forms.some(form => form.name === selectedTemplate?.name);

    if (isAlreadyAssigned) {
      setSnackbarMessage(`Form "${selectedTemplate?.name}" is already assigned to this user.`);
      setSnackbarOpen(true);
      handleCloseDialog();
      return;
    }

    // Create a new form based on the selected template
    if (selectedTemplate) {
      const newForm: FormData = {
        id: `form-${forms.length + 1}`,
        name: selectedTemplate.name,
        status: 'not-started',
        fields: selectedTemplate.fieldTemplates.map(field => ({
          label: field.label,
          value: '',
        })),
      };

      setForms([...forms, newForm]);
      handleCloseDialog();
      
      setSnackbarMessage(`Form "${selectedTemplate.name}" has been successfully assigned.`);
      setSnackbarOpen(true);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  const filteredForms = forms.filter(form => 
    form.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'pending':
        return 'In Progress';
      case 'not-started':
        return 'Not Started';
      default:
        return '';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#10B981';
      case 'pending':
        return '#F59E0B';
      case 'not-started':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Forms</Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          sx={{ borderRadius: 2, bgcolor: '#305464', '&:hover': { bgcolor: '#2C3E50' } }}
          onClick={handleOpenDialog}
        >
          Assign Form
        </Button>
      </Box>

      <Box sx={{ display: 'flex', mb: 3, gap: 2 }}>
        <TextField
          fullWidth
          placeholder="Search forms"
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
        <Button 
          variant="outlined" 
          startIcon={<FilterListIcon />}
          sx={{ minWidth: 120, borderRadius: 2 }}
        >
          Filter
        </Button>
      </Box>

      {filteredForms.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 5 }}>
          <Typography variant="body2" color="text.secondary">
            No forms found
          </Typography>
        </Box>
      ) : (
        <Stack spacing={2}>
          {filteredForms.map((form) => (
            <Accordion 
              key={form.id}
              expanded={expandedForm === form.id}
              onChange={handleAccordionChange(form.id)}
              variant="outlined"
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`${form.id}-content`}
                id={`${form.id}-header`}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                  <DescriptionIcon sx={{ mr: 2, color: 'text.secondary' }} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="body1">{form.name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {form.dateSubmitted ? `Submitted: ${new Date(form.dateSubmitted).toLocaleDateString()}` : 'Not submitted yet'}
                    </Typography>
                  </Box>
                  <Chip
                    size="small"
                    label={getStatusText(form.status)}
                    sx={{
                      bgcolor: `${getStatusColor(form.status)}20`,
                      color: getStatusColor(form.status),
                      borderRadius: 1,
                      ml: 2,
                    }}
                  />
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                {form.status === 'not-started' ? (
                  <Box sx={{ textAlign: 'center', py: 2 }}>
                    <Button 
                      variant="outlined" 
                      startIcon={<LaunchIcon />}
                    >
                      Start Form
                    </Button>
                  </Box>
                ) : (
                  <List disablePadding>
                    {form.fields.map((field, index) => (
                      <React.Fragment key={index}>
                        {index > 0 && <Divider component="li" />}
                        <ListItem sx={{ py: 1.5 }}>
                          <ListItemText
                            primary={field.label}
                            secondary={field.value}
                            primaryTypographyProps={{
                              variant: 'body2',
                              color: 'text.secondary',
                            }}
                            secondaryTypographyProps={{
                              variant: 'body1',
                            }}
                          />
                        </ListItem>
                      </React.Fragment>
                    ))}
                  </List>
                )}
                {form.status !== 'not-started' && (
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                    <Button 
                      variant="outlined" 
                      size="small"
                      startIcon={<LaunchIcon />}
                    >
                      {form.status === 'completed' ? 'View Form' : 'Continue Form'}
                    </Button>
                  </Box>
                )}
              </AccordionDetails>
            </Accordion>
          ))}
        </Stack>
      )}

      {/* Form Assignment Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Assign Form to User</DialogTitle>
        <DialogContent>
          <FormControl fullWidth error={!!formError} sx={{ mt: 2 }}>
            <InputLabel id="form-template-label">Select Form Template</InputLabel>
            <Select
              labelId="form-template-label"
              value={selectedFormTemplate}
              onChange={handleFormTemplateChange}
              label="Select Form Template"
            >
              {formTemplates.map((template) => (
                <MenuItem key={template.id} value={template.id}>
                  {template.name}
                </MenuItem>
              ))}
            </Select>
            {formError && <FormHelperText>{formError}</FormHelperText>}
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button 
            onClick={handleAssignForm} 
            variant="contained"
            sx={{ bgcolor: '#305464', '&:hover': { bgcolor: '#2C3E50' } }}
          >
            Assign
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar 
        open={snackbarOpen} 
        autoHideDuration={6000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbarMessage.includes('already assigned') ? 'warning' : 'success'} 
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default FormsTab;