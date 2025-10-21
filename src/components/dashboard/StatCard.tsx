import React from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  Avatar, 
  Box 
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { 
  Business as BusinessIcon,
  Person as PersonIcon, 
  Storefront as StorefrontIcon,
  Description as DescriptionIcon
} from '@mui/icons-material';

interface StatCardProps {
  title: string;
  value: number;
  icon: string;
  color: string;
}

const CardWrapper = styled(Card)(({ theme }) => ({
  height: '100%',
  backgroundColor: 'rgb(225, 228, 232)',
  borderRadius: theme.shape.borderRadius,
  boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.05)',
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
  }
}));

const IconWrapper = styled(Avatar)(({ theme }) => ({
  width: 48,
  height: 48,
  marginRight: theme.spacing(2)
}));

// Function to render the appropriate icon
const renderIcon = (iconName: string) => {
  switch (iconName) {
    case 'business':
      return <BusinessIcon />;
    case 'person':
      return <PersonIcon />;
    case 'storefront':
      return <StorefrontIcon />;
    case 'description':
      return <DescriptionIcon />;
    default:
      return <BusinessIcon />;
  }
};

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => {
  return (
    <CardWrapper>
      <CardContent>
        <Box display="flex" alignItems="center">
          <IconWrapper sx={{ bgcolor: color }}>
            {renderIcon(icon)}
          </IconWrapper>
          <Box>
            <Typography variant="h6" component="div" color="#1A1A1A" sx={{ fontWeight: 'medium' }}>
              {title}
            </Typography>
            <Typography variant="h4" component="div" color={color} sx={{ fontWeight: 'bold' }}>
              {value}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </CardWrapper>
  );
};

export default StatCard;