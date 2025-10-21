import type { RouteObject } from 'react-router';

import { lazy, Suspense } from 'react';
import { Outlet  , Navigate} from 'react-router-dom';
import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';

import { AuthLayout } from 'src/layouts/auth';
import { DashboardLayout } from 'src/layouts/dashboard/layout.jsx';
import ProtectedRoute from 'src/components/ProtectedRoute';

// ----------------------------------------------------------------------

// Keep existing pages
export const DashboardPage = lazy(() => import('src/pages/dashboard'));
export const SignInPage = lazy(() => import('src/pages/sign-in'));
export const Page404 = lazy(() => import('src/pages/page-not-found'));

// Admin Pages
export const AdminUsersPage = lazy(() => import('src/pages/admin/users'));
export const AdminUserViewPage = lazy(()=>import('src/pages/admin/users/user-view'))

export const AddUserPage = lazy(()=>import('src/pages/admin/users/create-new')) ;
export const TasksPage = lazy(()=>import('src/pages/admin/tasks')) ;
export const DocumentsPage = lazy(()=>import('src/pages/admin/documents')) ;
export const PageUnderDevelopment = lazy(()=>import('src/pages/admin/placeholder')) ;
export const AdminSettings = lazy(()=>import('src/pages/admin/settings')) ;

// User Dashboard Pages
export const UserDashboardPage = lazy(() => import('src/pages/user-dashboard/index.jsx'));
export const UserDealsPage = lazy(() => import('src/pages/user-dashboard/deals.jsx'));
export const TestUserDashboardPage = lazy(() => import('src/pages/test-user-dashboard.jsx'));

// export const AdminDealsPage = lazy(() => import('src/pages/admin/deals'));
// export const AdminDealKanbanPage = lazy(() => import('src/pages/admin/deals/kanban'));
// export const AdminDealCreatePage = lazy(() => import('src/pages/admin/deals/create'));
// export const AdminDealDetailPage = lazy(() => import('src/pages/admin/deals/detail'));
// export const AdminFormsPage = lazy(() => import('src/pages/admin/forms'));
// export const AdminFormTemplatesPage = lazy(() => import('src/pages/admin/forms/templates'));
// export const AdminFormAssignPage = lazy(() => import('src/pages/admin/forms/assign'));
// export const AdminFormSubmissionsPage = lazy(() => import('src/pages/admin/forms/submissions'));
// export const AdminDocumentsPage = lazy(() => import('src/pages/admin/documents'));
// export const AdminTasksPage = lazy(() => import('src/pages/admin/tasks'));
// export const AdminCommunicationsPage = lazy(() => import('src/pages/admin/communications'));
// export const AdminValuationPage = lazy(() => import('src/pages/admin/valuation'));
// export const AdminSettingsPage = lazy(() => import('src/pages/admin/settings'));

// User Pages
// export const UserProfilePage = lazy(() => import('src/pages/user/profile'));
// export const UserDealsPage = lazy(() => import('src/pages/user/deals'));
// export const UserFormsPage = lazy(() => import('src/pages/user/forms'));
// export const UserDocumentsPage = lazy(() => import('src/pages/user/documents'));
// export const UserTasksPage = lazy(() => import('src/pages/user/tasks'));
// export const UserActivityPage = lazy(() => import('src/pages/user/activity'));
// export const UserHelpPage = lazy(() => import('src/pages/user/help'));

// Existing pages from the current app
export const BlogPage = lazy(() => import('src/pages/blog'));
export const UserPage = lazy(() => import('src/pages/user'));
export const GeneratePlanPage = lazy(() => import('src/pages/generate-plan'));
export const AnalyzePlanPage = lazy(() => import('src/pages/analyze-plan'));
export const CopilotPlanPage = lazy(() => import('src/pages/copilot-plan'));
export const VeryWeakPlanPage = lazy(() => import('src/pages/very-weak-plan'));
export const WeakPlanPage = lazy(() => import('src/pages/weak-plan'));
export const StrongPlanPage = lazy(() => import('src/pages/strong-plan'));
export const VeryStrongPlanPage = lazy(() => import('src/pages/very-strong-plan'));
export const PaymentManagementPage = lazy(() => import('src/pages/payment-management'));
export const SubscriptionsPage = lazy(() => import('src/pages/subscriptions'));
export const CorporateView = lazy(() => import('src/pages/corporate-view'));
export const BusinessCenterPage = lazy(() => import('src/pages/business-center'));

const renderFallback = () => (
  <Box
    sx={{
      display: 'flex',
      flex: '1 1 auto',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <LinearProgress
      sx={{
        width: 1,
        maxWidth: 320,
        bgcolor: (theme) => varAlpha(theme.vars.palette.text.primaryChannel, 0.16),
        [`& .${linearProgressClasses.bar}`]: { bgcolor: 'text.primary' },
      }}
    />
  </Box>
);

export const routesSection: RouteObject[] = [
  // {
  //   index: true,
  //   element: <Navigate to="/user/dashboard" replace />
  // },
  {
    element: (
      <ProtectedRoute>
        <DashboardLayout>
          <Suspense fallback={renderFallback()}>
            <Outlet />
          </Suspense>
        </DashboardLayout>
      </ProtectedRoute>
    ),
    children: [
      // Admin Routes (require admin access)
      { 
        path: 'admin/dashboard', 
        element: (
          <ProtectedRoute requiredRole="ADMIN">
            <DashboardPage />
          </ProtectedRoute>
        ) 
      },
      { 
        path: 'admin/users', 
        element: (
          <ProtectedRoute requiredRole="ADMIN">
            <AdminUsersPage />
          </ProtectedRoute>
        ) 
      },
      {
        path: 'admin/users/view/:id' , 
        element: (
          <ProtectedRoute requiredRole="ADMIN">
            <AdminUserViewPage />
          </ProtectedRoute>
        )
      },
      {
        path: 'admin/users/create' , 
        element: (
          <ProtectedRoute requiredRole="ADMIN">
            <AddUserPage />
          </ProtectedRoute>
        )
      },
      {
        path: 'admin/tasks' , 
        element: (
          <ProtectedRoute requiredRole="ADMIN">
            <TasksPage />
          </ProtectedRoute>
        )
      },
      {
        path: 'admin/documents' , 
        element: (
          <ProtectedRoute requiredRole="ADMIN">
            <DocumentsPage />
          </ProtectedRoute>
        )
      },

      { 
        path: 'admin/business-center', 
        element: (
          <ProtectedRoute requiredRole="ADMIN">
            <BusinessCenterPage />
          </ProtectedRoute>
        ) 
      },
      
      {
        path: 'admin/settings' , 
        element: (
          <ProtectedRoute requiredRole="ADMIN">
            <AdminSettings />
          </ProtectedRoute>
        )
      },

      // User Dashboard Routes (for regular users)
      { 
        path: 'user/dashboard', 
        element: (
          <ProtectedRoute requiredRole={"CLIENT"}>
            <UserDashboardPage />
          </ProtectedRoute>
        ) 
      },
      { 
        path: 'user/deals', 
        element: (
          <ProtectedRoute>
            <UserDealsPage />
          </ProtectedRoute>
        ) 
      },
      { 
        path: 'test-user-dashboard', 
        element: (
          <ProtectedRoute requiredRole={undefined}>
            <TestUserDashboardPage />
          </ProtectedRoute>
        ) 
      },

      {path: '/*' , element: <PageUnderDevelopment />},
      // { path: 'admin/deals', element: <AdminDealsPage /> },
      // { path: 'admin/deals/kanban', element: <AdminDealKanbanPage /> },
      // { path: 'admin/deals/create', element: <AdminDealCreatePage /> },
      // { path: 'admin/deals/:id', element: <AdminDealDetailPage /> },
      // { path: 'admin/forms', element: <AdminFormsPage /> },
      // { path: 'admin/forms/templates', element: <AdminFormTemplatesPage /> },
      // { path: 'admin/forms/assign', element: <AdminFormAssignPage /> },
      // { path: 'admin/forms/submissions', element: <AdminFormSubmissionsPage /> },
      // { path: 'admin/documents', element: <AdminDocumentsPage /> },
      // { path: 'admin/tasks', element: <AdminTasksPage /> },
      // { path: 'admin/communications', element: <AdminCommunicationsPage /> },
      // { path: 'admin/valuation', element: <AdminValuationPage /> },
      // { path: 'admin/settings', element: <AdminSettingsPage /> },
      
      // // User Routes
      // { path: 'profile', element: <UserProfilePage /> },
      // { path: 'deals', element: <UserDealsPage /> },
      // { path: 'forms', element: <UserFormsPage /> },
      // { path: 'documents', element: <UserDocumentsPage /> },
      // { path: 'tasks', element: <UserTasksPage /> },
      // { path: 'activity', element: <UserActivityPage /> },
      // { path: 'help', element: <UserHelpPage /> },
      
      // Existing routes from current application
      { path: 'user', element: <UserPage /> },
      // { path: 'products', element: <ProductsPage /> },
      { path: 'blog', element: <BlogPage /> },
      { path: 'generate-plan', element: <GeneratePlanPage /> },
      { path: 'analyze-plan', element: <AnalyzePlanPage /> },
      { path: 'copilot-plan', element: <CopilotPlanPage /> },
      { path: 'very-weak-plan', element: <VeryWeakPlanPage /> },
      { path: 'weak-plan', element: <WeakPlanPage /> },
      { path: 'strong-plan', element: <StrongPlanPage /> },
      { path: 'very-strong-plan', element: <VeryStrongPlanPage /> },
      { path: 'payment-management', element: <PaymentManagementPage /> },
      { path: 'subscriptions', element: <SubscriptionsPage /> },
      { path: 'corporate-view/:id', element: <CorporateView /> },
    ],
  },
  {
    path: 'sign-in',
    element: (
      <AuthLayout>
        <SignInPage />
      </AuthLayout>
    ),
  },
  {
    path: '404',
    element: <Page404 />,
  },
  { path: '*', element: <Page404 /> },
];