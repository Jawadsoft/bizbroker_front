import React from 'react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  Typography, 
  Box, 
  Divider, 
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Avatar,
  styled
} from '@mui/material';
import {
  Description as FormIcon,
  Business as DealIcon,
  InsertDriveFile as DocumentIcon,
  Assignment as TaskIcon
} from '@mui/icons-material';

interface Activity {
  id: number;
  type: 'form' | 'deal' | 'document' | 'task';
  message: string;
  time: string;
}

interface RecentActivityCardProps {
  activities: Activity[] | any;
}

const ActivityCard = styled(Card)(({ theme }) => ({
  height: '100%',
  backgroundColor: 'rgb(225, 228, 232)',
  borderRadius: theme.shape.borderRadius,
  boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.05)',
  transition: 'box-shadow 0.3s ease-in-out',
  '&:hover': {
    boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
  }
}));

const ActivityListItem = styled(ListItem)(({ theme }) => ({
  padding: theme.spacing(1.5, 0),
  borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
  '&:last-child': {
    borderBottom: 'none',
  }
}));

const TimeChip = styled(Chip)(({ theme }) => ({
  backgroundColor: 'rgba(48, 84, 100, 0.1)',
  color: '#305464',
  fontSize: '0.75rem',
  height: 24,
}));

const ActivityAvatar = styled(Avatar)(({ theme }) => ({
  width: 36,
  height: 36,
  backgroundColor: '#305464',
}));

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'form':
      return <FormIcon />;
    case 'deal':
      return <DealIcon />;
    case 'document':
      return <DocumentIcon />;
    case 'task':
      return <TaskIcon />;
    default:
      return <FormIcon />;
  }
};

const RecentActivityCard: React.FC<RecentActivityCardProps> = ({ activities }) => {
  return (
    <ActivityCard>
      <CardHeader 
        title="Recent Activity" 
        titleTypographyProps={{ 
          variant: 'h6', 
          color: '#1A1A1A',
          fontWeight: 'bold' 
        }} 
      />
      <Divider />
      <CardContent>
        <List sx={{ p: 0 }}>
          {activities.map((activity:any) => (
            <ActivityListItem key={activity.id}>
              <ListItemIcon>
                <ActivityAvatar>
                  {getActivityIcon(activity.type)}
                </ActivityAvatar>
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography variant="body1" color="#1A1A1A">
                    {activity.message}
                  </Typography>
                }
              />
              <TimeChip
                label={activity.time}
                size="small"
              />
            </ActivityListItem>
          ))}
        </List>
        
        {activities.length === 0 && (
          <Box display="flex" justifyContent="center" py={4}>
            <Typography variant="body2" color="#4D4D4D">
              No recent activities
            </Typography>
          </Box>
        )}
      </CardContent>
    </ActivityCard>
  );
};

export default RecentActivityCard;