import { useEffect } from 'react';

import { CONFIG } from 'src/config-global';
import { useBreadcrumb } from 'src/Context/Breadcrumb';

import { PaymentManagementView } from 'src/sections/paymentManagement';

// ----------------------------------------------------------------------

export default function Page() {

     const { setBreadcrumbData } = useBreadcrumb();
                
      useEffect(() => {
      
      setBreadcrumbData({title: 'Payment Management' , description: 'Your central hub for monitoring all your active management plans. It provides a quick overview of key milestones, deadlines, and insights to keep your projects on track.', icon: 'ic-payment-management.svg'})
      return () => {
      setBreadcrumbData({title: '' , description: '', icon: ''})
        
      };
      }, []);
  return (
    <>
      <title>{`Payment Management - ${CONFIG.appName}`}</title>

      <PaymentManagementView />
    </>
  );
}