// import Grid from '@mui/material/Grid';
// import Typography from '@mui/material/Typography';

// import { DashboardContent } from 'src/layouts/dashboard';
// import { _posts, _tasks, _traffic, _timeline } from 'src/_mock';

// import { AnalyticsNews } from '../analytics-news';
// import { AnalyticsTasks } from '../analytics-tasks';
// import { AnalyticsUsersTable } from '../analytics-users-table';
// import { AnalyticsCurrentVisits } from '../analytics-current-visits';
// import { AnalyticsOrderTimeline } from '../analytics-order-timeline';
// import { AnalyticsWebsiteVisits } from '../analytics-website-visits';
// import { AnalyticsWidgetSummary } from '../analytics-widget-summary';
// import { AnalyticsTrafficBySite } from '../analytics-traffic-by-site';
// import { AnalyticsCurrentSubject } from '../analytics-current-subject';
// import { AnalyticsConversionRates } from '../analytics-conversion-rates';

// // ----------------------------------------------------------------------

// export function OverviewAnalyticsView() {
//   return (
//     <DashboardContent maxWidth="xl">
//       <Grid container spacing={3}>
//         <Grid size={{ xs: 12, sm: 4, md: 4 }}>
//           <AnalyticsWidgetSummary
//             title="Total Users"
//             percent={2.6}
//             total={714000}
//             icon={<img alt="Weekly sales" src="/assets/icons/glass/ic-total-users.svg" />}
//           />
//         </Grid>

//         <Grid size={{ xs: 12, sm: 4, md: 4 }}>
//           <AnalyticsWidgetSummary
//             title="Total Corporates"
//             percent={-0.1}
//             total={1352831}
//             color="secondary"
//             icon={<img alt="New users" src="/assets/icons/glass/ic-total-corporates.svg" />}
//           />
//         </Grid>

//         <Grid size={{ xs: 12, sm: 4, md: 4 }}>
//           <AnalyticsWidgetSummary
//             title="Total Earnings"
//             percent={2.8}
//             total={16.2}
//             icon={<img alt="Purchase orders" src="/assets/icons/glass/ic-total-earning.svg" />}
//           />
//         </Grid>

//         {/* <Grid size={{ xs: 12, sm: 6, md: 3 }}>
//           <AnalyticsWidgetSummary
//             title="Messages"
//             percent={3.6}
//             total={234}
//             color="error"
//             icon={<img alt="Messages" src="/assets/icons/glass/ic-glass-message.svg" />}
//             chart={{
//               categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
//               series: [56, 30, 23, 54, 47, 40, 62, 73],
//             }}
//           />
//         </Grid> */}

//         <Grid size={{ xs: 12, md: 6, lg: 4 }}>
//           <AnalyticsCurrentVisits
//             title="Monthly Earnings"
//             chart={{
//               series: [
//                 { label: 'Individual', value: 2500 },
//                 { label: 'Corporate', value: 3500 },
//               ],
//             }}
//           />
//         </Grid>

//         <Grid size={{ xs: 12, md: 6, lg: 8 }}>
//           <AnalyticsWebsiteVisits
//             title="App Traffic"
//             chart={{
//               categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
//               series: [
//                 { name: 'Individual', data: [43, 33, 22, 37, 67, 68, 37, 24, 55] },
//                 { name: 'Corporate', data: [51, 70, 47, 67, 40, 37, 24, 70, 24] },
//               ],
//             }}
//           />
//         </Grid>

//         <Grid size={{ xs: 12, md: 12, lg: 12 }}>
//           {/* <AnalyticsTrafficBySite title="Traffic by site" list={_traffic} /> */}
//           <AnalyticsUsersTable title="Latest Users" />
//         </Grid>

//       </Grid>
//     </DashboardContent>
//   );
// }


import React from 'react';
import { Container, Grid, Typography, Box } from '@mui/material';
import { styled } from '@mui/material/styles';

// Import custom components
import StatCard from 'src/components/dashboard/StatCard';
import DealStatusChart from 'src/components/dashboard/DealStatusChart';
import RecentActivityCard from 'src/components/dashboard/RecentActivityCard';
import TaskSummaryCard from 'src/components/dashboard/TaskSummaryCard';

// Custom styled components
const DashboardRoot = styled(Box)(({ theme }) => ({
  backgroundColor: '#F8F9FA',
  minHeight: '100%',
  paddingTop: theme.spacing(3),
  paddingBottom: theme.spacing(3)
}));

const DashboardPage = () => {
  // Mock data for stats
  const stats = {
    totalDeals: 0,
    activeBuyers: 0,
    activeSellers: 0,
    pendingForms: 0
  };

  // Mock data for chart
  const dealStatusData = [
    { name: 'New', count: 0 },
    { name: 'In Progress', count: 0 },
    { name: 'Under Review', count: 0 },
    { name: 'Closed', count: 0 }
  ];

  // Mock data for recent activity
  const recentActivities = [
    { id: 1, type: 'form', message: 'John Doe submitted Buyer Intent Form', time: '2 hours ago' },
    { id: 2, type: 'deal', message: 'New deal created: ABC Health Clinic', time: '4 hours ago' },
    { id: 3, type: 'document', message: 'Sarah uploaded Valuation Report', time: '1 day ago' },
    { id: 4, type: 'task', message: 'Task completed: Verify seller documents', time: '1 day ago' }
  ];

  // Mock data for tasks
  const taskSummary = {
    completed: 0,
    pending: 0,
    overdue: 0
  };

  return (
    <DashboardRoot>
      <Container >
        {/* Page Header */}
        {/* <Typography
          variant="h4"
          color="#1A1A1A"
          sx={{ mb: 4, fontWeight: 'bold' }}
        >
          Healthcare Biz Brokers Dashboard
        </Typography> */}

        {/* Stats Row */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{xs: 12, sm: 6, md: 3}}>
            <StatCard 
              title="Total Deals" 
              value={stats.totalDeals} 
              icon="business" 
              color="#305464"
            />
          </Grid>
          <Grid size={{xs: 12, sm: 6, md: 3}}>
            <StatCard 
              title="Active Buyers" 
              value={stats.activeBuyers} 
              icon="person" 
              color="#2C3E50"
            />
          </Grid>
          <Grid size={{xs: 12, sm: 6, md: 3}}>
            <StatCard 
              title="Active Sellers" 
              value={stats.activeSellers} 
              icon="storefront" 
              color="#4D4D4D"
            />
          </Grid>
          <Grid size={{xs: 12, sm: 6, md: 3}}>
            <StatCard 
              title="Pending Forms" 
              value={stats.pendingForms} 
              icon="description" 
              color="#305464"
            />
          </Grid>
        </Grid>

        {/* Charts and Activity Row */}
        <Grid container spacing={3}>
          {/* Deal Status Chart */}
          <Grid  size={{xs: 12 , md: 8}} >
            <DealStatusChart data={dealStatusData} />
          </Grid>
          
          {/* Tasks Summary */}
          <Grid  size={{xs: 12 , md: 4}}  >
            <TaskSummaryCard data={taskSummary} />
          </Grid>
          
          {/* Recent Activity */}
          {/* <Grid  size={{xs: 12 , md: 4}} >
            <RecentActivityCard activities={recentActivities} />
          </Grid> */}
        </Grid>
      </Container>
    </DashboardRoot>
  );
};

export default DashboardPage;