import { useEffect } from 'react';

import { CONFIG } from 'src/config-global';
import { useBreadcrumb } from 'src/Context/Breadcrumb';

import { SubscriptionsView } from 'src/sections/subscriptions';

// ----------------------------------------------------------------------

export default function Page() {
     const { setBreadcrumbData } = useBreadcrumb();
                
    useEffect(() => {
    
    setBreadcrumbData({title: 'Subscriptions' , description: 'Your central hub for monitoring all your active management plans. It provides a quick overview of key milestones, deadlines, and insights to keep your projects on track.', icon: 'ic-subscriptions.svg'})
    return () => {
    setBreadcrumbData({title: '' , description: '', icon: ''})
      
    };
    }, []);
  return (
    <>
      <title>{`Subscriptions - ${CONFIG.appName}`}</title>

      <SubscriptionsView />
    </>
  );
}
