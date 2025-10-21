import React from 'react';
import { Card, CardContent, CardHeader, Box, useTheme } from '@mui/material';
import { styled } from '@mui/material/styles';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface DealStatusData {
  name: string;
  count: number;
}

interface DealStatusChartProps {
  data: DealStatusData[];
}

const ChartCard = styled(Card)(({ theme }) => ({
  height: '100%',
  backgroundColor: 'rgb(225, 228, 232)',
  borderRadius: theme.shape.borderRadius,
  boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.05)',
  transition: 'box-shadow 0.3s ease-in-out',
  '&:hover': {
    boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
  }
}));

const DealStatusChart: React.FC<DealStatusChartProps> = ({ data }) => {
  const theme = useTheme();
  
  // Custom colors for chart bars
  const chartColors = {
    new: '#305464',
    inProgress: '#4D4D4D',
    underReview: '#2C3E50',
    closed: '#1A1A1A',
  };

  return (
    <ChartCard>
      <CardHeader 
        title="Deal Status Overview" 
        titleTypographyProps={{ 
          variant: 'h6', 
          color: '#1A1A1A',
          fontWeight: 'bold' 
        }} 
      />
      <CardContent>
        <Box height={300} position="relative">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#1A1A1A' }}
                axisLine={{ stroke: '#1A1A1A' }}
              />
              <YAxis 
                tick={{ fill: '#1A1A1A' }}
                axisLine={{ stroke: '#1A1A1A' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: 'none',
                  borderRadius: 4,
                  boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
                }}
              />
              <Legend />
              <Bar 
                dataKey="count" 
                name="Number of Deals"
                fill="#305464"
                radius={[4, 4, 0, 0]}
                barSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </ChartCard>
  );
};

export default DealStatusChart;