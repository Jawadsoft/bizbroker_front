import React from 'react';
import { Box, Container } from '@mui/material';
import AddUserForm from 'src/components/user/AddUserForm';

interface AddUserPageProps {
  onCancel?: () => void;
  onSuccess?: () => void;
}

const AddUserPage: React.FC<AddUserPageProps> = ({ }) => {

    function onCancel() {

    }
     function onSuccess() {
        
     }
  return (
    <Box sx={{ bgcolor: '#F9FAFB', minHeight: '100vh', py: 3 }}>
      <AddUserForm onCancel={onCancel} onSuccess={onSuccess} />
    </Box>
  );
};

export default AddUserPage;