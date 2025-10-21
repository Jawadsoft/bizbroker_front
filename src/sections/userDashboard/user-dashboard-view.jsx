import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { useAuth } from 'src/Context/AuthContext';
import { useRouter } from 'src/routes/hooks';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function UserDashboardView() {
  const theme = useTheme();
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/sign-in');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleViewDeals = () => {
    router.push('/deals');
  };

  return (
    <Container maxWidth="lg">
      <Stack spacing={3}>
        {/* Header */}
        <Box sx={{ pt: 3 }}>
          <Typography variant="h4" sx={{ mb: 1 }}>
            Welcome back, {user?.firstName}!
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Manage your business deals and track your progress
          </Typography>
        </Box>

        {/* Quick Actions */}
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Quick Actions
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="contained"
                startIcon={<Iconify icon="solar:folder-with-files-bold" />}
                onClick={handleViewDeals}
                sx={{ height: 80 }}
              >
                View Deals
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Iconify icon="solar:document-bold" />}
                sx={{ height: 80 }}
              >
                Documents
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Iconify icon="solar:task-bold" />}
                sx={{ height: 80 }}
              >
                Tasks
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Iconify icon="solar:chat-round-dots-bold" />}
                sx={{ height: 80 }}
              >
                Messages
              </Button>
            </Grid>
          </Grid>
        </Card>

        {/* Recent Activity */}
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Recent Activity
          </Typography>
          <Stack spacing={2}>
            <Box sx={{ p: 2, bgcolor: alpha(theme.palette.primary.main, 0.08), borderRadius: 1 }}>
              <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                Deal Status Updated
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Your business listing has moved to the next stage
              </Typography>
            </Box>
            <Box sx={{ p: 2, bgcolor: alpha(theme.palette.info.main, 0.08), borderRadius: 1 }}>
              <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                New Document Uploaded
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Financial statements have been added to your deal
              </Typography>
            </Box>
            <Box sx={{ p: 2, bgcolor: alpha(theme.palette.warning.main, 0.08), borderRadius: 1 }}>
              <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                Task Assigned
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Complete the buyer questionnaire by Friday
              </Typography>
            </Box>
          </Stack>
        </Card>

        {/* Account Info */}
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Account Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Name
              </Typography>
              <Typography variant="subtitle1">
                {user?.firstName} {user?.lastName}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Email
              </Typography>
              <Typography variant="subtitle1">
                {user?.email}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Role
              </Typography>
              <Typography variant="subtitle1">
                {user?.role}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Account Status
              </Typography>
              <Typography variant="subtitle1" sx={{ color: 'success.main' }}>
                Active
              </Typography>
            </Grid>
          </Grid>
          
          <Divider sx={{ my: 2 }} />
          
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<Iconify icon="solar:user-id-bold" />}
            >
              Edit Profile
            </Button>
            <Button
              variant="outlined"
              color="error"
              startIcon={<Iconify icon="solar:logout-3-bold" />}
              onClick={handleLogout}
            >
              Logout
            </Button>
          </Box>
        </Card>
      </Stack>
    </Container>
  );
} 