import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  CircularProgress,
} from '@mui/material';
import {
  Construction as ConstructionIcon,
  ArrowBack as ArrowBackIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const PageUnderDevelopment: React.FC = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1); // Go back to previous page
  };

  return (
    <Box 
      sx={{ 
        p: 3, 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        height: 'calc(100vh - 100px)',
      }}
    >
      <Paper 
        elevation={0} 
        sx={{
          p: 5,
          bgcolor: 'rgb(225, 228, 232)',
          borderRadius: 4,
          maxWidth: 600,
          width: '100%',
          textAlign: 'center',
          border: '1px solid rgba(48, 84, 100, 0.1)',
        }}
      >
        <ConstructionIcon 
          sx={{ 
            fontSize: 80, 
            color: '#305464', 
            mb: 3,
            animation: 'rotate 3s infinite linear',
            '@keyframes rotate': {
              '0%': {
                transform: 'rotate(0deg)',
              },
              '100%': {
                transform: 'rotate(360deg)',
              },
            },
          }} 
        />
        
        <Typography variant="h4" color="#305464" gutterBottom>
          Page Under Development
        </Typography>

        <Typography variant="body1" color="#4D4D4D" sx={{ mb: 3 }}>
        Currently working on this feature. It's in development process, 
          and this section will be available soon. Thank you for your patience!
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 4 }}>
          <CircularProgress 
            size={20} 
            thickness={5} 
            sx={{ mr: 2, color: '#305464' }} 
          />
          <Typography variant="body2" color="#4D4D4D">
            Estimated completion: Coming soon
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<ArrowBackIcon />}
          onClick={handleBack}
          sx={{ 
            bgcolor: '#305464', 
            '&:hover': { bgcolor: '#2C3E50' },
            borderRadius: 2,
          }}
        >
          Go Back
        </Button>
      </Paper>
    </Box>
  );
};

export default PageUnderDevelopment;