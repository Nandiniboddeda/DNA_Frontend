import * as React from 'react';
import Box from '@mui/material/Box';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Settings,
  Shield,
  User,
  CreditCard,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export function MobileNavBar() {
  const location = useLocation();
  const [value, setValue] = React.useState(location.pathname);

  React.useEffect(() => {
    setValue(location.pathname);
  }, [location.pathname]);

  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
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
        <BottomNavigationAction
          label="Dashboard"
          value="/admin/dashboard"
          icon={<LayoutDashboard size={20} />}
          component={Link}
          to="/admin/dashboard"
        />

        <BottomNavigationAction
          label="Users"
          value="/admin/users"
          icon={<Users size={20} />}
          component={Link}
          to="/admin/users"
        />

        <BottomNavigationAction
          label="Roles"
          value="/admin/rolemanagement"
          icon={<Shield size={20} />}
          component={Link}
          to="/admin/rolemanagement"
        />

        <BottomNavigationAction
          label="Members"
          value="/admin/members"
          icon={<User size={20} />}
          component={Link}
          to="/admin/members"
        />

        <BottomNavigationAction
          label="Events"
          value="/admin/events"
          icon={<Calendar size={20} />}
          component={Link}
          to="/admin/events"
        />

        <BottomNavigationAction
          label="Payments"
          value="/admin/payments"
          icon={<CreditCard size={20} />}
          component={Link}
          to="/admin/payments"
        />

        <BottomNavigationAction
          label="Settings"
          value="/admin/settings"
          icon={<Settings size={20} />}
          component={Link}
          to="/admin/settings"
        />
      </BottomNavigation>
    </Box>
  );
}
