import * as React from 'react';
import Box from '@mui/material/Box';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Settings,
  ChevronDown,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';


export function MobileNavBar() {
  const location=useLocation()
  const [value, setValue] = React.useState(location.pathname);

  const settingPaths=["/profile","/edit-profile"]
    React.useEffect(()=>{
         let pathName=location.pathname
          if(settingPaths.includes(pathName)) pathName="/settings"
          setValue(pathName)
    },[location.pathname])

  return (
<Box
  sx={{
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    width: "100%",
    zIndex: 1000,
  }}
>  

   <BottomNavigation
  value={value}
  onChange={(event, newValue) => setValue(newValue)}
  showLabels
  sx={{
    "& .MuiBottomNavigationAction-root": {
      color: "gray",
    },
    "& .Mui-selected": {
      color: "red",
      borderTop: "none",
      outline:"none"
    },
    "& .Mui-selected svg": {
    color: "red",
  },
  }}
>
        <BottomNavigationAction
        label="Dashboard"
        value="/dashboard"
        icon={<LayoutDashboard size={20} />}
        component={Link}
        to="/dashboard"
      />

      <BottomNavigationAction
        label="Events"
        value="/events"
        icon={<Calendar size={20} />}
        component={Link}
        to="/events?eventsType=currentEvents"
      />

      <BottomNavigationAction
        label="Network"
        value="/network"
        icon={<Users size={20} />}
        component={Link}
        to="/network"
      />

      <BottomNavigationAction
        label="Settings"
        value="/settings"
        icon={<Settings size={20} />}
        component={Link}
        to="/settings"
      />
</BottomNavigation>
    </Box>
  );
}
