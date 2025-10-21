import React, { createContext, useState, useContext, ReactNode } from 'react';

type BreadcrumbData = {
  title: string;
  description: string;
  icon: string;
};

type BreadcrumbContextType = {
  breadcrumbData: BreadcrumbData;
  setBreadcrumbData: (data: BreadcrumbData) => void;
};

const BreadcrumbContext = createContext<BreadcrumbContextType>({
  breadcrumbData: {
    title: '',
    description: '',
    icon: '',
  },
  setBreadcrumbData: () => {},
});

export const BreadcrumbProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [breadcrumbData, setBreadcrumbData] = useState<BreadcrumbData>({
    title: '',
    description: '',
    icon: '',
  });

  return (
    <BreadcrumbContext.Provider value={{ breadcrumbData, setBreadcrumbData }}>
      {children}
    </BreadcrumbContext.Provider>
  );
};

// Hook to use the breadcrumb context
export const useBreadcrumb = () => useContext(BreadcrumbContext);