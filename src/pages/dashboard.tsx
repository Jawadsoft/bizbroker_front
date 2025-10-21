import { useEffect } from 'react';

import { CONFIG } from 'src/config-global';
import { useBreadcrumb } from 'src/Context/Breadcrumb';

import DashboardPage from 'src/sections/overview/view/overview-analytics-view';
// ----------------------------------------------------------------------

export default function Page() {
  const { setBreadcrumbData } = useBreadcrumb();

 useEffect(() => {
  
  setBreadcrumbData({title: 'Healthcare Biz Brokers Dashboard' , description: 'Your central hub for monitoring all your active management plans. It provides a quick overview of key milestones, deadlines, and insights to keep your projects on track.', icon: 'ic-dashboard.svg'})
  return () => {
  setBreadcrumbData({title: '' , description: '', icon: ''})
    
  };
 }, []);

  return (
    <>
      <title>{`Dashboard - ${CONFIG.appName}`}</title>
      <meta
        name="description"
        content="Your central hub for monitoring all your active management plans. It provides a quick overview of key milestones, deadlines, and insights to keep your projects on track."
      />
      <meta name="keywords" content="react,material,kit,application,dashboard,admin,template" />

      <DashboardPage />
    </>
  );
}
