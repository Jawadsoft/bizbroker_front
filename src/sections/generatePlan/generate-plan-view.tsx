import {
  Box,
  Card,
  Typography,
} from '@mui/material';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomTextEditor } from 'src/components/text-editor/text-editor';

export function GeneratePlansView() {

  return (
    <DashboardContent>

      <Box
        sx={{
          my: 3,
        }}
      >
        <Typography variant="h4">Instructions for generate new plan</Typography>
      </Box>

      <Card sx={{ p: 3, borderRadius: '9px', mb: 3 }}>
        <CustomTextEditor />
      </Card>
    </DashboardContent>
  );
}
