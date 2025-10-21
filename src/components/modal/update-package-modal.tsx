import React, { useState, useEffect } from 'react';

import { useTheme } from '@mui/material/styles';
import {
  Modal,
  Box,
  Button,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
  Checkbox,
  FormControlLabel,
  InputAdornment,
} from '@mui/material';

import { Scrollbar } from '../scrollbar';
import tickIcon from '../../../public/assets/icons/navbar/tick.svg';


interface PackageData {
  title: string;
  duration: string;
  price: string;
  packageType: string;
  features: {
    createPlanWithParent: boolean;
    createPlanWithChild: boolean;
    changeSimulators: boolean;
    liveChangeCoach: boolean;
    analyzePlan: boolean;
    generatePlanLimits: boolean;
  };
  membersLimit: string;
}

interface UpdatePackageModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: PackageData) => void;
  initialData: PackageData | null; // The existing package to edit
}

export function UpdatePackageModal({
  open,
  onClose,
  onSubmit,
  initialData,
}: UpdatePackageModalProps) {
  const theme = useTheme();

  const [features, setFeatures] = useState({
    createPlanWithParent: false,
    createPlanWithChild: false,
    changeSimulators: false,
    liveChangeCoach: false,
    generatePlanLimits: false,
    analyzePlan: false,
  });
  const sessionOptions = ['30 sessions', '60 sessions', '100 sessions', 'Unlimited sessions'];

  const [formData, setFormData] = useState<PackageData>({
    title: '',
    duration: '',
    price: '',
    packageType: '',
    features: {
      createPlanWithParent: false,
      createPlanWithChild: false,
      changeSimulators: false,
      liveChangeCoach: false,
      generatePlanLimits: false,
      analyzePlan: false,
    },
    membersLimit: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData); // Populate the form fields with existing data
    }
  }, [initialData]);

  const handleInputChange = (field: keyof PackageData, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = () => {
    onSubmit(formData); // Send updated data back to parent
  };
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
  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="edit-package-modal"
      aria-describedby="edit-package-modal-description"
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
        <Scrollbar>
          <Typography
            variant="h6"
            sx={{
              fontSize: '1rem',
              fontWeight: 600,
              textAlign: 'center',
              color: theme.palette.grey[600],
              mb: 3,
            }}
          >
            Edit Package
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
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                sx={{ mt: 3 }}
                size="small"
                id="title-input"
              />
            </FormControl>

            <FormControl fullWidth>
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
                value={formData.duration}
                onChange={(e) => handleInputChange('duration', e.target.value)}
                select // tell TextField to render select
                placeholder="Duration"
                id="duration-dropdown"
                size="small"
                sx={{ mt: 3 }}
              >
                <MenuItem value="monthly">Monthly</MenuItem>
                <MenuItem value="yearly">Yearly</MenuItem>
              </TextField>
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
                value={formData.price}
                type="number"
                onChange={(e) => handleInputChange('price', e.target.value)}
                sx={{ mt: 3 }}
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

            <FormControl fullWidth sx={{ mb: 2 }}>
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
                value={formData.packageType}
                onChange={(e) => handleInputChange('packageType', e.target.value)}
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

                    {/* Show session options separately */}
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
                                    <img
                                      style={{ position: 'absolute', width: 50 }}
                                      src={tickIcon}
                                    />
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
                                    <img
                                      style={{ position: 'absolute', width: 50 }}
                                      src={tickIcon}
                                    />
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
                value={formData.membersLimit}
                onChange={(e) => handleInputChange('membersLimit', e.target.value)}
                sx={{ mt: 3 }}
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
              >
                Update Package
              </Button>
            </Box>
          </form>
        </Scrollbar>
        <Button onClick={onClose} variant="text" sx={{ position: 'absolute', top: 20, right: 20 }}>
          <img alt="Purchase orders" src="/assets/icons/glass/ic-glass-cross.svg" />
        </Button>
      </Box>
    </Modal>
  );
}
