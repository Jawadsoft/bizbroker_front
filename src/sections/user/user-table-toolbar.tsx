import React from 'react';

import {
  InputBase,
  InputAdornment,
  Box,
} from '@mui/material';

import SearchIconSvg from '../../../public/assets/icons/navbar/search-icon.svg'


interface SearchComponentProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  placeholder?: string;
  fullWidth?: boolean;
  width?: string | number;
  sx?: any;
}

const SearchComponent: React.FC<SearchComponentProps> = ({
  searchTerm,
  setSearchTerm,
  placeholder = 'Search',
  fullWidth = false,
  width = '250px',
  sx 
}) => {
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  return (
    <Box sx={{ maxWidth: fullWidth ? '100%' : width }}>
      <InputBase
        fullWidth
        value={searchTerm}
        onChange={handleSearchChange}
        placeholder={placeholder}
        startAdornment={
          <InputAdornment position="start">
            <img 
              src={SearchIconSvg} 
              alt="Search"
              style={{ 
                width: 18, 
                height: 18, 
                marginRight: 8 ,
                marginBottom: 1
              }}
            />
          </InputAdornment>
        }
        sx={{ ... sx ,
                     pr: 1,
                     pt: 1,
                     fontSize: '14px',
                     borderBottom: '1px solid #A5C2C5',
                     '&:hover': {
                       borderBottom: '1px solid #A5C2C5',
                     },
                     '&.Mui-focused': {
                       borderBottom: '1px solid #A5C2C5',
                     },
                     '& input::placeholder': {
                       color: '#3D5E62',
                       opacity: 0.7,
                       fontSize: '14px',
                     }
                   }}
      />
    </Box>
  );
};

export default SearchComponent;