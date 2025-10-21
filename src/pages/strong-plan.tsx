import { useEffect } from 'react';

import { CONFIG } from 'src/config-global';
import { useBreadcrumb } from 'src/Context/Breadcrumb';

import { StrongPlanView } from 'src/sections/strongPlan';

// ----------------------------------------------------------------------

export default function Page() {
   const { setBreadcrumbData } = useBreadcrumb();
          
           useEffect(() => {
            
            setBreadcrumbData({title: 'Strong Plan' , description: 'Your central hub for monitoring all your active management plans. It provides a quick overview of key milestones, deadlines, and insights to keep your projects on track.', icon: 'ic-prompt-manager.svg'})
            return () => {
            setBreadcrumbData({title: '' , description: '', icon: ''})
              
            };
           }, []);
  return (
    <>
      <title>{`Strong Plan - ${CONFIG.appName}`}</title>

      <StrongPlanView />
    </>
  );
}