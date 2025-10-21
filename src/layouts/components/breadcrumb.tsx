// import React from 'react';

// import { Box, Typography } from '@mui/material';

// export type BreadcrumbProps = {
//   data?: {
//     // icon?: React.ReactNode;
//     title: string;
//     desc: string;
//   }[];
// };

// export function Breadcrumb({ data = [], ...other }: BreadcrumbProps) {
//   return (
//     <Box sx={{p: 2, maxWidth: '1000px', ...other}}>
//       <Typography variant="h3">Dashboardsssssss</Typography>
//       <Typography variant="body2">Content</Typography>
//     </Box>
//   );
// }

import { Box, Typography, Stack } from '@mui/material';

export type BreadcrumbProps = {
  data?: {
    title: string;
    description: string;
    icon: string;
    // You can add more properties like icon if needed
  };
  sx?: any;
};

export function Breadcrumb({ data, sx, ...other }: BreadcrumbProps) {
  return (
    <Box sx={{ p: 2, maxWidth: '1000px', ...sx }} {...other}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <img src={`/assets/icons/navbar/${data?.icon}`} alt={data?.title}/>
        <Typography variant="h4">{data?.title || ''}</Typography>
      </Box>
      {/* <Typography variant="body2">{data?.description || ''}</Typography> */}
    </Box>
  );
}