import React from 'react';
import { useAuth } from '../Context/AuthContext';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
} from '@mui/material';

const TestUserDashboard = () => {
  const { user, isAuthenticated } = useAuth();

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Card>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            Test User Dashboard
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            This is a test page to verify user dashboard routing is working.
          </Typography>
          
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6">User Information:</Typography>
            <Typography>Is Authenticated: {isAuthenticated ? 'Yes' : 'No'}</Typography>
            <Typography>User Role: {user?.role || 'No role'}</Typography>
            <Typography>User Name: {user?.firstName} {user?.lastName}</Typography>
            <Typography>User Email: {user?.email}</Typography>
          </Box>

          <Button 
            variant="contained" 
            onClick={() => window.location.href = '/user/dashboard'}
            sx={{ mr: 2 }}
          >
            Go to Real User Dashboard
          </Button>
          
          <Button 
            variant="outlined" 
            onClick={() => window.location.href = '/admin/dashboard'}
          >
            Go to Admin Dashboard
          </Button>
        </CardContent>
      </Card>
    </Container>
  );
};

export default TestUserDashboard; 