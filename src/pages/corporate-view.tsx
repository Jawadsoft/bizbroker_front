import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { CONFIG } from 'src/config-global';
import { useBreadcrumb } from 'src/Context/Breadcrumb';

import { CorporateInnerView } from 'src/sections/corporateView/corporate-inner-view';
// ----------------------------------------------------------------------

export default function Page() {
    const {id} = useParams();
    const { setBreadcrumbData } = useBreadcrumb();
     useEffect(() => {
      setBreadcrumbData({title: 'User & Client' , description: 'Your central hub for monitoring all your active management plans. It provides a quick overview of key milestones, deadlines, and insights to keep your projects on track.', icon: 'ic-user-client.svg'});
      return () => {
      setBreadcrumbData({title: '' , description: '', icon: ''})
      };
     }, []);
  return (
    <>
      <title>{`Corporate - ${CONFIG.appName}`}</title>

      <CorporateInnerView />
    </>
  );
}
