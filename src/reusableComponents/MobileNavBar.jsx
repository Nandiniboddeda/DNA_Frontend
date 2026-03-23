import * as React from 'react';
import Box from '@mui/material/Box';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';

import { Link, useLocation } from 'react-router-dom';

export function MobileNavBar({navItems,navTop="",navBottom=0}) {
  const location = useLocation();
  const [value, setValue] = React.useState(location.pathname);

  React.useEffect(() => {
    setValue(location.pathname);
  }, [location.pathname]);

  return (
    <Box
      sx={{
        position: "fixed",
        top: navTop,
        bottom:navBottom,
        left: 0,
        right: 0,
        height:"8%",
        width: "100%",
        zIndex: 1000,
        display: { xs: 'block', md: 'none' }, // Only show on mobile devices
        overflowX: 'auto', // Enable horizontal scrolling
        '&::-webkit-scrollbar': {
          height: '4px', // Thin scrollbar for mobile
        },
        '&::-webkit-scrollbar-track': {
          background: '#f1f1f1',
        },
        '&::-webkit-scrollbar-thumb': {
          background: '#888',
          borderRadius: '2px',
        },
      }}
    >  
      <BottomNavigation
        value={value}
        onChange={(event, newValue) => setValue(newValue)}
        showLabels
        sx={{
          minWidth: 'max-content', // Allow content to determine width
          width: 'auto', // Don't force full width
          height:"100%",
          "& .MuiBottomNavigationAction-root": {
            color: "gray",
            minWidth: '80px', // Minimum width for each item
            maxWidth: '100px', // Maximum width for each item
            padding: '6px 8px',
            fontSize: '0.75rem',
            whiteSpace: 'nowrap',
          },
          "& .Mui-selected": {
            color: "red",
            borderTop: "none",
            outline: "none"
          },
          "& .Mui-selected svg": {
            color: "red",
          },
        }}
      >
       {
          navItems.map((item) => {
            const Icon = item.icon;

            return (
              <BottomNavigationAction
                key={item.value}
                label={item.label}
                value={item.value}
                icon={<Icon size={20} />}
                component={Link}
                to={item.to}
                replace
              />
            );
  })
       }
      </BottomNavigation>
    </Box>
  );
}
