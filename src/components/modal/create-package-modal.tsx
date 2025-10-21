import React, { useState, useEffect } from 'react';

import {
  Modal,
  Box,
  Button,
  Typography,
  TextField,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  InputLabel,
  FormControl,
  useTheme,
  Grid,
  InputAdornment,
} from '@mui/material';

import tickIcon from '../../../public/assets/icons/navbar/tick.svg';

interface CreatePackageModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export function CreatePackageModal({ open, title, onClose, onSubmit }: CreatePackageModalProps) {
  const theme = useTheme();

  // Form state
  const [titleInput, setTitleInput] = useState('');
  const [duration, setDuration] = useState('');
  const [price, setPrice] = useState('');
  const [packageType, setPackageType] = useState('');
  const [features, setFeatures] = useState({
    createPlanWithParent: false,
    createPlanWithChild: false,
    changeSimulators: false,
    liveChangeCoach: false,
    generatePlanLimits: false,
    analyzePlan: false,
  });
  const [membersLimit, setMembersLimit] = useState('');

  const sessionOptions = ['30 sessions', '60 sessions', '100 sessions', 'Unlimited sessions'];

  // Validation state
  const [errors, setErrors] = useState({
    title: '',
    price: '',
    membersLimit: '',
    duration: '',
    packageType: '',
  });

  const [isFormValid, setIsFormValid] = useState(false);

  // const handleFeatureChange = (event: React.ChangeEvent<HTMLInputElement>, feature: string) => {
  //   setFeatures((prev) => ({ ...prev, [feature]: event.target.checked }));
  // };
  const [generatePlanSessions, setGeneratePlanSessions] = useState<string[]>([]);
  const [analyzePlanSessions, setAnalyzePlanSessions] = useState<string[]>([]);

  const handleFeatureChange = (e: React.ChangeEvent<HTMLInputElement>, feature: string) => {
    setFeatures((prev) => ({
      ...prev,
      [feature]: e.target.checked,
    }));

    // Reset sessions if feature unchecked
    if (!e.target.checked) {
      if (feature === 'generatePlanLimits') setGeneratePlanSessions([]);
      if (feature === 'analyzePlan') setAnalyzePlanSessions([]);
    }
  };

  const handleSessionChange =
    (feature: string, session: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
      if (feature === 'generatePlanLimits') {
        if (e.target.checked) {
          setGeneratePlanSessions((prev) => [...prev, session]);
        } else {
          setGeneratePlanSessions((prev) => prev.filter((s) => s !== session));
        }
      }

      if (feature === 'analyzePlan') {
        if (e.target.checked) {
          setAnalyzePlanSessions((prev) => [...prev, session]);
        } else {
          setAnalyzePlanSessions((prev) => prev.filter((s) => s !== session));
        }
      }
    };

  useEffect(() => {
    // Validate form
    const formIsValid = Boolean(
      titleInput &&
        duration &&
        price &&
        packageType &&
        membersLimit &&
        !Object.values(errors).some((error) => error !== '')
    );

    setIsFormValid(formIsValid);
  }, [titleInput, duration, price, packageType, membersLimit, errors]);

  const validateForm = () => {
    const newErrors = {
      title: titleInput ? '' : 'Title is required',
      price: price && !isNaN(Number(price)) ? '' : 'Price must be a valid number',
      membersLimit: membersLimit ? '' : 'Members limit is required',
      duration: duration ? '' : 'Duration is required',
      packageType: packageType ? '' : 'Package type is required',
    };

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error !== '');
  };

  const handleSubmit = () => {
    if (validateForm()) {
      const packageData = {
        title: titleInput,
        duration,
        price,
        packageType,
        features,
        membersLimit,
      };
      onSubmit(packageData); // Submit form data to parent component
      console.log('Package Data:', packageData);
      resetForm(); // Reset the form after submission
    }
  };

  const resetForm = () => {
    setTitleInput('');
    setDuration('');
    setPrice('');
    setPackageType('');
    setFeatures({
      createPlanWithParent: false,
      createPlanWithChild: false,
      changeSimulators: false,
      liveChangeCoach: false,
      generatePlanLimits: false,
      analyzePlan: false,
    });
    setMembersLimit('');
    setErrors({
      title: '',
      price: '',
      membersLimit: '',
      duration: '',
      packageType: '',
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
          maxWidth: 600,
          width: '100%',
          maxHeight: '95vh',
          overflowY: 'auto',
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
            mb: 3,
          }}
        >
          {title}
        </Typography>

        <form>
          <FormControl fullWidth>
            <InputLabel
              htmlFor="title-input"
              sx={{
                position: 'relative',
                top: 0,
                left: -12,
                fontSize: '13px',
                fontWeight: 400,
                color: theme.palette.grey[900],
              }}
            >
              Title :
            </InputLabel>
            <TextField
              placeholder="Title"
              variant="outlined"
              fullWidth
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              sx={{ mt: 3 }}
              error={!!errors.title}
              helperText={errors.title}
              size="small"
              id="title-input"
            />
          </FormControl>

          <FormControl fullWidth error={!!errors.duration}>
            <InputLabel
              htmlFor="duration-dropdown"
              sx={{
                position: 'relative',
                top: 0,
                left: -12,
                fontSize: '13px',
                fontWeight: 400,
                color: theme.palette.grey[900],
              }}
            >
              Duration
            </InputLabel>
            <TextField
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              select // tell TextField to render select
              placeholder="Duration"
              id="duration-dropdown"
              size="small"
              sx={{ mt: 3 }}
            >
              <MenuItem value="monthly">Monthly</MenuItem>
              <MenuItem value="yearly">Yearly</MenuItem>
            </TextField>
            {errors.duration && (
              <Typography color="error" variant="body2">
                {errors.duration}
              </Typography>
            )}
          </FormControl>

          <FormControl fullWidth>
            <InputLabel
              htmlFor="price-input "
              sx={{
                position: 'relative',
                top: 0,
                left: -12,
                fontSize: '13px',
                fontWeight: 400,
                color: theme.palette.grey[900],
              }}
            >
              Price :
            </InputLabel>
            <TextField
              placeholder="Price"
              variant="outlined"
              fullWidth
              value={price}
              type="number"
              onChange={(e) => setPrice(e.target.value)}
              sx={{ mt: 3 }}
              error={!!errors.price}
              helperText={errors.price}
              size="small"
              id="price-input"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment
                      position="start"
                      sx={{
                        background: '#B6B6B633',
                        color: '#49505780',
                        borderRadius: '4px',
                        padding: '0 8px',
                        marginLeft: '-6px',
                      }}
                    >
                      <Typography variant="body2" sx={{ fontSize: '12px' }}>
                        $
                      </Typography>
                    </InputAdornment>
                  ),
                },
              }}
            />
          </FormControl>

          <FormControl fullWidth sx={{ mb: 2 }} error={!!errors.packageType}>
            <InputLabel
              htmlFor="packageType-dropdown"
              sx={{
                position: 'relative',
                top: 0,
                left: -12,
                fontSize: '13px',
                fontWeight: 400,
                color: theme.palette.grey[900],
              }}
            >
              Type :
            </InputLabel>
            <TextField
              value={packageType}
              onChange={(e) => setPackageType(e.target.value)}
              select // tell TextField to render select
              placeholder="Type"
              id="packageType-dropdown"
              size="small"
              sx={{ mt: 3 }}
            >
              <MenuItem value="Basic">Basic</MenuItem>
              <MenuItem value="Premium">Premium</MenuItem>
              <MenuItem value="Advanced">Advanced</MenuItem>
            </TextField>
            {errors.packageType && (
              <Typography color="error" variant="body2">
                {errors.packageType}
              </Typography>
            )}
          </FormControl>

          <Typography variant="body2" sx={{ mb: 1 }}>
            Features:
          </Typography>

          <Grid pl={1} container>
            {[
              { label: 'Create plan with parent activities', feature: 'createPlanWithParent' },
              { label: 'Change Simulators', feature: 'changeSimulators' },
              { label: 'Create plan with child activities', feature: 'createPlanWithChild' },
              { label: 'Live change coach', feature: 'liveChangeCoach' },
              { label: 'Generate plan limits', feature: 'generatePlanLimits' },
              { label: 'Analyze plan', feature: 'analyzePlan' },
            ].map(({ label, feature }) => (
              <Grid size={{ xs: 12, sm: 6 }} key={feature}>
                <Box
                  sx={{
                    borderRadius: 2,
                  }}
                >
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={features[feature as keyof typeof features]}
                        onChange={(e) => handleFeatureChange(e, feature)}
                        sx={{
                          '&:hover': { bgcolor: 'transparent' },
                          '& .MuiSvgIcon-root': {
                            border: '2px solid black',
                            width: 18,
                            height: 18,
                            borderRadius: 2,
                            backgroundColor: 'transparent',
                          },
                          '&.Mui-checked .MuiSvgIcon-root': {
                            backgroundColor: 'transparent',
                            borderRadius: 2,
                            border: '2px solid black',
                          },
                        }}
                        icon={
                          <span
                            style={{
                              width: 18,
                              height: 18,
                              border: '2px solid black',
                              display: 'block',
                              borderRadius: 2,
                            }}
                          />
                        }
                        checkedIcon={
                          <span
                            style={{
                              width: 18,
                              height: 18,
                              border: '2px solid black',
                              display: 'block',
                              position: 'relative',
                              borderRadius: 2,
                            }}
                          >
                            <img style={{ position: 'absolute', width: 50 }} src={tickIcon} />
                          </span>
                        }
                      />
                    }
                    label={label}
                    sx={{
                      '& .MuiTypography-root': {
                        fontSize: '13px',
                        fontWeight: 400,
                        marginLeft: 1,
                      },
                    }}
                  />

                  {feature === 'generatePlanLimits' && features.generatePlanLimits && (
                    <Box sx={{ ml: 2 }}>
                      {sessionOptions.map((session) => (
                        <FormControlLabel
                          key={`generate-${session}`}
                          control={
                            <Checkbox
                              checked={generatePlanSessions.includes(session)}
                              onChange={handleSessionChange('generatePlanLimits', session)}
                              sx={{
                                '&:hover': { bgcolor: 'transparent' },
                                '& .MuiSvgIcon-root': {
                                  border: '2px solid black',
                                  width: 18,
                                  height: 18,
                                  borderRadius: 2,
                                  backgroundColor: 'transparent',
                                },
                                '&.Mui-checked .MuiSvgIcon-root': {
                                  backgroundColor: 'transparent',
                                  borderRadius: 2,
                                  border: '2px solid black',
                                },
                              }}
                              icon={
                                <span
                                  style={{
                                    width: 18,
                                    height: 18,
                                    border: '2px solid black',
                                    display: 'block',
                                    borderRadius: 2,
                                  }}
                                />
                              }
                              checkedIcon={
                                <span
                                  style={{
                                    width: 18,
                                    height: 18,
                                    border: '2px solid black',
                                    display: 'block',
                                    position: 'relative',
                                    borderRadius: 2,
                                  }}
                                >
                                  <img style={{ position: 'absolute', width: 50 }} src={tickIcon} />
                                </span>
                              }
                            />
                          }
                          sx={{
                            width: '100%',
                            '& .MuiTypography-root': {
                              fontSize: '13px',
                              fontWeight: 400,
                              marginLeft: 1,
                            },
                          }}
                          label={session}
                        />
                      ))}
                    </Box>
                  )}

                  {feature === 'analyzePlan' && features.analyzePlan && (
                    <Box sx={{ ml: 2 }}>
                      {sessionOptions.map((session) => (
                        <FormControlLabel
                          key={`analyze-${session}`}
                          control={
                            <Checkbox
                              checked={analyzePlanSessions.includes(session)}
                              onChange={handleSessionChange('analyzePlan', session)}
                              sx={{
                                '&:hover': { bgcolor: 'transparent' },
                                '& .MuiSvgIcon-root': {
                                  border: '2px solid black',
                                  width: 18,
                                  height: 18,
                                  borderRadius: 2,
                                  backgroundColor: 'transparent',
                                },
                                '&.Mui-checked .MuiSvgIcon-root': {
                                  backgroundColor: 'transparent',
                                  borderRadius: 2,
                                  border: '2px solid black',
                                },
                              }}
                              icon={
                                <span
                                  style={{
                                    width: 18,
                                    height: 18,
                                    border: '2px solid black',
                                    display: 'block',
                                    borderRadius: 2,
                                  }}
                                />
                              }
                              checkedIcon={
                                <span
                                  style={{
                                    width: 18,
                                    height: 18,
                                    border: '2px solid black',
                                    display: 'block',
                                    position: 'relative',
                                    borderRadius: 2,
                                  }}
                                >
                                  <img style={{ position: 'absolute', width: 50 }} src={tickIcon} />
                                </span>
                              }
                            />
                          }
                          sx={{
                            width: '100%',
                            '& .MuiTypography-root': {
                              fontSize: '13px',
                              fontWeight: 400,
                              marginLeft: 1,
                            },
                          }}
                          label={session}
                        />
                      ))}
                    </Box>
                  )}
                </Box>
              </Grid>
            ))}
          </Grid>
          <FormControl fullWidth>
            <InputLabel
              htmlFor="limits-input "
              sx={{
                position: 'relative',
                top: 0,
                left: -12,
                fontSize: '13px',
                fontWeight: 400,
                color: theme.palette.grey[900],
              }}
            >
              Members Limit :
            </InputLabel>
            <TextField
              placeholder="Members Limit"
              variant="outlined"
              fullWidth
              value={membersLimit}
              onChange={(e) => setMembersLimit(e.target.value)}
              sx={{ mt: 3 }}
              error={!!errors.membersLimit}
              helperText={errors.membersLimit}
              size="small"
              id="limits-input"
            />
          </FormControl>

          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmit}
              size="large"
              sx={{ fontSize: '16px', fontWeight: 400, maxWidth: '251px', width: '100%' }}
              disabled={!isFormValid}
            >
              Add Package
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
