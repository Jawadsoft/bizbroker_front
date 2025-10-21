import { useState } from 'react';

import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Box, Card, Typography, Grid, Button, IconButton, Stack, useTheme } from '@mui/material';

import { DashboardContent } from 'src/layouts/dashboard';
import { ConfirmationModal } from 'src/layouts/components/confirmation-modal';

import { CreatePackageModal } from 'src/components/modal/create-package-modal';
import { UpdatePackageModal } from 'src/components/modal/update-package-modal';
// Types for subscription packages
interface SubscriptionPackage {
  id: string;
  title: string;
  packageType: string;
  duration: 'monthly' | 'yearly';
  price: number;
  membersLimit: number;
  perUnitLabel: string;
  features: {
    createPlanWithParent: boolean;
    createPlanWithChild: boolean;
    changeSimulators: boolean;
    liveChangeCoach: boolean;
    generatePlanLimits: boolean;
    analyzePlan: boolean;
  };
}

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
    generatePlanLimits: boolean;
    analyzePlan: boolean;
  };
  membersLimit: string;
}

export function SubscriptionsView() {
  const theme = useTheme();
  const [modalOpen, setModalOpen] = useState(false);
  const [packageModalOpen, setPackageModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<PackageData | null>(null);

  // Save the edited package
  const handleEditSubmit = (updatedData: PackageData) => {
    console.log('Updated package:', updatedData);
    setEditModalOpen(false);
  };

  // Sample subscription packages
  const [packages, setPackages] = useState<SubscriptionPackage[]>([
    {
      id: '1',
      title: 'Basic Plan',
      duration: 'monthly',
      price: 12.99,
      membersLimit: 10,
      perUnitLabel: 'month',
      packageType: 'basic',
      features: {
        createPlanWithParent: true,
        createPlanWithChild: false,
        changeSimulators: false,
        liveChangeCoach: false,
        generatePlanLimits: false,
        analyzePlan: false,
      },
    },
    {
      id: '2',
      title: 'Pro Plan',
      duration: 'yearly',
      price: 149.99,
      membersLimit: 20,
      perUnitLabel: 'Year',
      packageType: 'pro',
      features: {
        createPlanWithParent: true,
        createPlanWithChild: false,
        changeSimulators: false,
        liveChangeCoach: false,
        generatePlanLimits: false,
        analyzePlan: false,
      },
    },
  ]);
 
  // Function to handle adding a new package
  const handleAddPackage = () => {
    setPackageModalOpen(true);
  };

  const handleEditPackage = (packageId: string) => {
    const pkg = packages.find((p) => p.id === packageId);
    if (pkg) {
      setSelectedPackage({
        title: pkg.title, // Provide a default or appropriate value
        duration: pkg.duration,
        price: pkg.price.toString(),
        packageType: pkg.packageType, // Provide a default or appropriate value
        features: {
          createPlanWithParent: pkg.features.createPlanWithParent, // Provide default or appropriate values
          createPlanWithChild: pkg.features.createPlanWithChild,
          changeSimulators: pkg.features.changeSimulators,
          liveChangeCoach: pkg.features.liveChangeCoach,
          generatePlanLimits: pkg.features.generatePlanLimits,
          analyzePlan: pkg.features.analyzePlan,
        },
        membersLimit: pkg.membersLimit.toString(),
      }); // Set package for editing
      setEditModalOpen(true); // Open the modal
    }
  };

  const handleDeletePackage = (id: string) => {
    // Implementation for deleting a package
    setModalOpen(true);
    console.log('Deleting package', id);
  };

    // Modal close handler
  const handleModalClose = () => {
    setModalOpen(false);
    setPackageModalOpen(false);
  };
  const handleModalConfirm = () => {
    console.log('Package deleted');
    setModalOpen(false);
  };

  const handlePackageSubmit = (data: any) => {
    console.log("Package Data Submitted:", data);
    setPackages([...packages, data])
    setPackageModalOpen(false);
  };

  return (
    <DashboardContent>
      <Card
        sx={{
          mt: 2,
          p: 3,
          borderRadius: '9px',
          bgcolor: '#fbfbfb',
          minHeight: 'calc(100vh - 190px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'flex-start', flexWrap: 'wrap', gap: 3 }}>
          {/* <Grid container spacing={3}> */}
            {packages.map((pkg) => (
              // <Grid size={{ xs: 12, sm: 6, md: 4, lg: 4 }} key={pkg.id}>
                <Card
                  key={pkg.id}
                  sx={{
                    p: 3,
                    height: '100%',
                    bgcolor: theme.palette.primary.darkGreen,
                    color: theme.palette.common.white,
                    borderRadius: '12px',
                    position: 'relative',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    maxWidth: '350px',
                    width: '100%',
                  }}
                >

                  {/* Actions */}
                  <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center',}}>
                    {/* Package duration Label */}
                    <Typography
                      variant="subtitle2"
                      sx={{
                        textTransform: 'uppercase',
                        letterSpacing: '2px',
                        fontWeight: 400,
                        color: theme.palette.grey[500],
                        fontSize: '14px',
                      }}
                    >
                      {pkg.duration}
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <IconButton
                        size="small"
                        sx={{
                          color: theme.palette.common.white,
                          opacity: 1,
                          '&:hover': { opacity: 0.7, },
                        }}
                        onClick={() => handleEditPackage(pkg.id)}
                      >
                        <img alt="Edit Icon" src="/assets/icons/glass/ic-edit.svg" />
                      </IconButton>
                      <IconButton
                        size="small"
                        sx={{
                          color: theme.palette.common.white,
                          opacity: 1,
                          '&:hover': { opacity: 0.7, },
                        }}
                        onClick={() => handleDeletePackage(pkg.id)}
                      >
                        <img alt="Delete Icon" src="/assets/icons/glass/ic-delete.svg" />
                      </IconButton>
                    </Box>
                  </Box>

                  {/* Price */}
                  <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, fontSize: '24px' }}>
                    ${pkg.price}/{pkg.duration === 'monthly' ? 'Month' : 'Year'}
                  </Typography>

                  {/* Members */}
                  <Typography
                    variant="body2"
                    sx={{
                      bgcolor: 'rgba(39, 184, 111, 0.1)',
                      color: '#27B86F',
                      display: 'inline-block',
                      fontSize: '10px',
                      px: 2,
                      py: 0.8,
                      borderRadius: '50px',
                    }}
                  >
                    {pkg.membersLimit} Members
                  </Typography>

                  {/* Description */}
                  <Typography
                    variant="caption"
                    sx={{
                      display: 'block',
                      color: theme.palette.grey[500],
                      mt: 2,
                      fontWeight: 600,
                      fontSize: '10px',
                    }}
                  >
                    {`Then you'll be charged`}
                    <Typography
                      variant="body2"
                      sx={{
                        color: theme.palette.common.white,
                        display: 'inline-block',
                        mx: 0.5,
                        fontSize: '10px',
                      }}
                    >
                      ${pkg.price} per {pkg.duration === 'monthly' ? 'month' : 'year'}
                    </Typography>
                    You can cancel anytime.
                  </Typography>
                </Card>
              // </Grid>
            ))}
          {/* </Grid> */}
        </Box>

        {/* Add New Package Button */}
        <Box sx={{ mt: 4 }}>
          <Button
            variant="contained"
            sx={{
              bgcolor: theme.palette.primary.main,
              fontSize: '16px', 
              fontWeight: 400,
               maxWidth: '269px',
               width: '100%'
            }}
            size='large'
            onClick={handleAddPackage}
          >
            Add New Package
          </Button>
        </Box>
      </Card>

      <ConfirmationModal
        open={modalOpen}
        title="DELETE"
        message="Are you sure you want to delete this Package?"
        onClose={handleModalClose}
        onConfirm={handleModalConfirm}
      />

      <CreatePackageModal
        open={packageModalOpen}
        title="ADD NEW PACKAGE"
        onClose={handleModalClose}
        onSubmit={handlePackageSubmit}
      />

      <UpdatePackageModal
        open={editModalOpen}
        initialData={selectedPackage}
        onClose={() => setEditModalOpen(false)}
        onSubmit={handleEditSubmit}
      />
    </DashboardContent>
  );
}
