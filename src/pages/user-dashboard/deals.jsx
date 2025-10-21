import React from 'react';
import { useAuth } from '../../Context/AuthContext';

// Material-UI components
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Chip,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

const UserDeals = () => {
  const { user } = useAuth();

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={3}>
        {/* Header */}
        <Grid item xs={12}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography variant="h4" component="h1">
              My Deals
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              sx={{
                backgroundColor: '#305464',
                '&:hover': {
                  backgroundColor: '#2C3E50',
                },
              }}
            >
              New Deal
            </Button>
          </Box>
        </Grid>

        {/* Content */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Active Deals
              </Typography>
              <Typography color="textSecondary" sx={{ mb: 2 }}>
                You don't have any active deals yet.
              </Typography>
              <Button
                variant="outlined"
                startIcon={<AddIcon />}
                sx={{
                  borderColor: '#305464',
                  color: '#305464',
                  '&:hover': {
                    borderColor: '#2C3E50',
                    backgroundColor: 'rgba(48, 84, 100, 0.04)',
                  },
                }}
              >
                Create Your First Deal
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Deal Statistics */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Deals
              </Typography>
              <Typography variant="h4">
                0
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Active Deals
              </Typography>
              <Typography variant="h4">
                0
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Completed Deals
              </Typography>
              <Typography variant="h4">
                0
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default UserDeals; 