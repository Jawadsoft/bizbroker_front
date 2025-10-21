import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Alert, CircularProgress } from '@mui/material';
import { dealsApi, type Deal } from 'src/services/dealsApi';

const DealsIntegrationTest: React.FC = () => {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [testUserId] = useState('test-user-123'); // Use a test user ID

  const testDealsIntegration = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('🧪 Testing deals integration...');
      
      // Test 1: Fetch user deals
      console.log('📋 Testing getUserDeals...');
      const response = await dealsApi.getUserDeals(testUserId);
      console.log('✅ getUserDeals response:', response);
      
      if (response.success) {
        setDeals(response.data);
        console.log(`✅ Found ${response.data.length} deals for user`);
      } else {
        throw new Error(response.message || 'Failed to fetch deals');
      }
      
    } catch (error: any) {
      console.error('❌ Deals integration test failed:', error);
      setError(error.response?.data?.message || error.message || 'Integration test failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    testDealsIntegration();
  }, []);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 3 }}>
        Deals Integration Test
      </Typography>
      
      {loading && (
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <CircularProgress size={20} sx={{ mr: 2 }} />
          <Typography>Testing deals integration...</Typography>
        </Box>
      )}
      
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      
      {deals.length > 0 && (
        <Alert severity="success" sx={{ mb: 2 }}>
          ✅ Successfully fetched {deals.length} deal(s)
        </Alert>
      )}
      
      <Button 
        variant="contained" 
        onClick={testDealsIntegration}
        disabled={loading}
        sx={{ mb: 2 }}
      >
        {loading ? 'Testing...' : 'Test Integration'}
      </Button>
      
      {deals.length > 0 && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Deals Found:
          </Typography>
          {deals.map((deal) => (
            <Box key={deal.id} sx={{ mb: 2, p: 2, border: '1px solid #ddd', borderRadius: 1 }}>
              <Typography variant="subtitle1">
                {deal.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Status: {deal.status} | Stages: {deal.stages.length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Created: {new Date(deal.createdAt).toLocaleDateString()}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default DealsIntegrationTest; 