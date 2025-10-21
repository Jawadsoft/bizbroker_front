import React, { useState, useEffect } from 'react';

import {
  Box,
  Modal,
  Button,
  useTheme,
  TextField,
  Typography,
  FormControl,
  InputLabel,
  MenuItem,
} from '@mui/material';

interface AddNewCorporateModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export function AddNewCorporateModal({
  open,
  title,
  onClose,
  onSubmit,
}: AddNewCorporateModalProps) {
  const theme = useTheme();

  // Form state
  const [corporateName, setCorporateName] = useState('');
  const [corporateAdminName, setCorporateAdminName] = useState('');
  const [email, setEmail] = useState('');
  const [planName, setPlanName] = useState('');
  const [membersLimit, setMembersLimit] = useState('');

  // Validation state
  const [errors, setErrors] = useState({
    nameInput: '',
    adminNameInput: '',
    emailInput: '',
    planNameInput: '',
    membersLimitInput: '',
  });

  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    // Validate form
    const formIsValid = Boolean(
      corporateName &&
        corporateAdminName &&
        email &&
        planName &&
        membersLimit &&
        !Object.values(errors).some((error) => error !== '')
    );

    setIsFormValid(formIsValid);
  }, [corporateName, corporateAdminName, email, planName, membersLimit, errors]);

  const validateForm = () => {
    const newErrors = {
      nameInput: corporateName ? '' : 'Corporate Name is required',
      adminNameInput: corporateAdminName ? '' : 'Corporate Admin Name is required',
      emailInput: email ? '' : 'Email is required',
      planNameInput: planName ? '' : 'Plan Name is required',
      membersLimitInput: membersLimit ? '' : 'Members Limit is required',
    };

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error !== '');
  };

  const handleSubmit = () => {
    if (validateForm()) {
      const packageData = {
        nameInput: corporateName,
        corporateAdminName,
        email,
        planName,
        membersLimit,
      };
      onSubmit(packageData); // Submit form data to parent component
      resetForm(); // Reset the form after submission
    }
  };

  const resetForm = () => {
    setCorporateName('');
    setCorporateAdminName('');
    setEmail('');
    setPlanName('');
    setMembersLimit('');
    setErrors({
      nameInput: '',
      adminNameInput: '',
      emailInput: '',
      planNameInput: '',
      membersLimitInput: '',
    });
  };

  // Reset the form when the modal is closed or reopened
  useEffect(() => {
    if (!open) {
      resetForm();
    }
  }, [open]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="create-package-modal-title"
      aria-describedby="create-package-modal-description"
    >
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 514,
          bgcolor: theme.palette.common.white,
          px: 4,
          py: 5,
          borderRadius: 1,
          boxShadow: 24,
        }}
      >
        <Typography
          variant="h6"
          id="create-package-modal-title"
          sx={{
            fontSize: '1rem',
            fontWeight: 600,
            textAlign: 'center',
            color: theme.palette.grey[600],
            textTransform: 'uppercase', 
          }}
        >
          {title}
        </Typography>

        <form>
          <FormControl fullWidth>
            <InputLabel
              htmlFor="corporate-input"
              sx={{
                position: 'relative',
                top: 10,
                left: -12,
                fontSize: '13px',
                fontWeight: 400,
                color: theme.palette.grey[900],
              }}
            >
              Corporate Name :
            </InputLabel>
            <TextField
              placeholder="Type here"
              variant="outlined"
              fullWidth
              value={corporateName}
              onChange={(e) => setCorporateName(e.target.value)}
              sx={{ mt: 4 }}
              error={!!errors.nameInput}
              helperText={errors.nameInput}
              size="small"
              id="corporate-input"
            />
          </FormControl>

          <FormControl fullWidth>
            <InputLabel
              htmlFor="corporate-input"
              sx={{
                position: 'relative',
                top: 10,
                left: -12,
                fontSize: '13px',
                fontWeight: 400,
                color: theme.palette.grey[900],
              }}
            >
              Admin Name :
            </InputLabel>
            <TextField
              placeholder="Type here"
              variant="outlined"
              fullWidth
              value={corporateAdminName}
              onChange={(e) => setCorporateAdminName(e.target.value)}
              sx={{ mt: 4 }}
              error={!!errors.adminNameInput}
              helperText={errors.adminNameInput}
              size="small"
              id="corporate-input"
            />
          </FormControl>

          <FormControl fullWidth>
            <InputLabel
              htmlFor="email-input"
              sx={{
                position: 'relative',
                top: 10,
                left: -12,
                fontSize: '13px',
                fontWeight: 400,
                color: theme.palette.grey[900],
              }}
            >
              Email :
            </InputLabel>
            <TextField
              placeholder="Type here"
              variant="outlined"
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ mt: 4 }}
              error={!!errors.emailInput}
              helperText={errors.emailInput}
              size="small"
              id="email-input"
            />
          </FormControl>

          <FormControl fullWidth>
            <InputLabel
              htmlFor="duration-dropdown"
              sx={{
                position: 'relative',
                top: 10,
                left: -12,
                fontSize: '13px',
                fontWeight: 400,
                color: theme.palette.grey[900],
              }}
            >
              Plan :
            </InputLabel>
            <TextField
              value={planName}
              onChange={(e) => setPlanName(e.target.value)}
              select // tell TextField to render select
              placeholder="Duration"
              id="duration-dropdown"
              size="small"
              sx={{ mt: 4 }}
              error={!!errors.planNameInput}
              helperText={errors.planNameInput}
            >
              <MenuItem value="monthly">Monthly</MenuItem>
              <MenuItem value="yearly">Yearly</MenuItem>
            </TextField>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel
              htmlFor="members-input"
              sx={{
                position: 'relative',
                top: 10,
                left: -12,
                fontSize: '13px',
                fontWeight: 400,
                color: theme.palette.grey[900],
              }}
            >
              Members Limit :
            </InputLabel>
            <TextField
              placeholder="Type here"
              variant="outlined"
              fullWidth
              value={membersLimit}
              onChange={(e) => setMembersLimit(e.target.value)}
              sx={{ mt: 4 }}
              error={!!errors.membersLimitInput}
              helperText={errors.membersLimitInput}
              type='number'
              size="small"
              id="members-input"
            />
          </FormControl>

          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmit}
              disabled={!isFormValid}
              size="large"
              sx={{ fontSize: '16px', fontWeight: 400, maxWidth: '251px', width: '100%' }}
            >
              Add Corporate
            </Button>
          </Box>
        </form>
        <Button onClick={onClose} variant="text" sx={{ position: 'absolute', top: 20, right: 20 }}>
          <img alt="Cross Icon" src="/assets/icons/glass/ic-glass-cross.svg" />
        </Button>
      </Box>
    </Modal>
  );
}
