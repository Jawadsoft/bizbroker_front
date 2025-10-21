import React from 'react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  Typography, 
  Box, 
  Divider, 
  LinearProgress,
  styled
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import ErrorIcon from '@mui/icons-material/Error';

interface TaskSummaryData {
  completed: number;
  pending: number;
  overdue: number;
}

interface TaskSummaryCardProps {
  data: TaskSummaryData;
}

const SummaryCard = styled(Card)(({ theme }) => ({
  height: '100%',
  backgroundColor: 'rgb(225, 228, 232)',
  borderRadius: theme.shape.borderRadius,
  boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.05)',
  transition: 'box-shadow 0.3s ease-in-out',
  '&:hover': {
    boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
  }
}));

const TaskItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  marginBottom: theme.spacing(2),
}));

const TaskProgress = styled(LinearProgress)(({ theme }) => ({
  height: 8,
  borderRadius: 4,
  marginTop: theme.spacing(1),
  marginBottom: theme.spacing(1),
}));

const TaskSummaryCard: React.FC<TaskSummaryCardProps> = ({ data }) => {
  const total = data.completed + data.pending + data.overdue;
  
  const completedPercent = 0;
  const pendingPercent = 0;
  const overduePercent = 0;

  return (
    <SummaryCard>
      <CardHeader 
        title="Task Summary" 
        titleTypographyProps={{ 
          variant: 'h6', 
          color: '#1A1A1A',
          fontWeight: 'bold' 
        }} 
      />
      <Divider />
      <CardContent>
        <TaskItem>
          <CheckCircleIcon sx={{ color: '#305464', mr: 1.5 }} />
          <Box sx={{ width: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body1" color="#1A1A1A" fontWeight="medium">
                Completed
              </Typography>
              <Typography variant="body1" color="#1A1A1A">
                {data.completed}
              </Typography>
            </Box>
            <TaskProgress 
              variant="determinate" 
              value={completedPercent} 
              sx={{ 
                backgroundColor: 'rgba(48, 84, 100, 0.1)',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: '#305464'
                }
              }} 
            />
          </Box>
        </TaskItem>

        <TaskItem>
          <PendingIcon sx={{ color: '#4D4D4D', mr: 1.5 }} />
          <Box sx={{ width: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body1" color="#1A1A1A" fontWeight="medium">
                Pending
              </Typography>
              <Typography variant="body1" color="#1A1A1A">
                {data.pending}
              </Typography>
            </Box>
            <TaskProgress 
              variant="determinate" 
              value={pendingPercent} 
              sx={{ 
                backgroundColor: 'rgba(77, 77, 77, 0.1)',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: '#4D4D4D'
                }
              }} 
            />
          </Box>
        </TaskItem>

        <TaskItem>
          <ErrorIcon sx={{ color: '#2C3E50', mr: 1.5 }} />
          <Box sx={{ width: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body1" color="#1A1A1A" fontWeight="medium">
                Overdue
              </Typography>
              <Typography variant="body1" color="#1A1A1A">
                {data.overdue}
              </Typography>
            </Box>
            <TaskProgress 
              variant="determinate" 
              value={overduePercent} 
              sx={{ 
                backgroundColor: 'rgba(44, 62, 80, 0.1)',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: '#2C3E50'
                }
              }} 
            />
          </Box>
        </TaskItem>

        <Box mt={2} display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="body2" color="#4D4D4D">
            Total Tasks
          </Typography>
          <Typography variant="h6" color="#1A1A1A" fontWeight="bold">
            {total}
          </Typography>
        </Box>
      </CardContent>
    </SummaryCard>
  );
};

export default TaskSummaryCard;