import React, { useState, useRef } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Settings,
  ChevronDown
} from 'lucide-react';
import './NavigationMenu.css';
import { hasAccess } from '../../../helpers/checkAccess';

const NavigationMenu = ({ activeItem = 'Dashboard', onItemClick }) => {
  const [submenuPosition, setSubmenuPosition] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const hoverTimeoutRef = useRef(null);
  const menuItems = [
    {
      name: 'Dashboard',
      icon: LayoutDashboard,
      badge: null,
      subItems: [],
      accessName:"*"
    },
    {
      name: 'Events',
      icon: Calendar,
      badge: null,
      subItems: [
        { name: 'Past Events', badge: null },
        { name: 'Current Events', badge: null },
        { name: 'Upcoming', badge: null },
      ],
      accessName:"events:read"
    },
    {
      name: 'Network',
      icon: Users,
      badge: null,
      subItems: [
        { name: 'Connections', badge: null },
        { name: 'Find Doctors', badge: null },
        { name: 'Pending Requests', badge: null },
        { name: 'Request Received', badge: null },
      ]   ,
      accessName:"network:read"
    },
    {
      name: 'Settings',
      icon: Settings,
      badge: null,
      subItems: [
        { name: 'Profile', badge: null },
        { name: 'Privacy', badge: null },
        { name: 'Notifications', badge: null },
        { name: 'Security', badge: null }
      ],
      accessName:"settings:read"
    }
  ];

  const handleItemClick = (itemName, isSubItem = false, parentItem = null) => {
    if (onItemClick) {
      if (isSubItem && parentItem) {
        onItemClick(`${parentItem} > ${itemName}`);
      } else {
        onItemClick(itemName);
      }
    }
  };

  const handleMenuItemHover = (e, itemName) => {
    const rect = e.currentTarget.getBoundingClientRect();
    clearTimeout(hoverTimeoutRef.current);
    setHoveredItem(itemName);
    setSubmenuPosition({
      top: rect.top,
      left: rect.right + 10
    });
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredItem(null);
      setSubmenuPosition(null);
    }, 100);
  };

  const isActive = (itemName, isSubItem = false, parentItem = null) => {
    if (isSubItem && parentItem) {
      return activeItem === `${parentItem} > ${itemName}`;
    }
    return activeItem === itemName;
  };

  return (
    <nav className="navigation-menu">
      <div className="navigation-content">
        <h2 className="navigation-title">Menu</h2>
        
        <ul className="navigation-list">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const hasSubItems = item.subItems.length > 0;
            
            return (
              <li key={item.name} onMouseEnter={(e) => handleMenuItemHover(e, item.name)} onMouseLeave={handleMouseLeave}>
                {hasAccess(item?.accessName)&&<button
                  onClick={() => onItemClick(item.name)}
                  className={`navigation-main-item ${
                    isActive(item.name) ? 'active' : ''
                  } bg-transparent border-0 font-medium py-2 px-3 rounded-lg transition-all duration-300  hover:bg-opacity-10 hover:shadow-lg hover:shadow-white/10 hover:scale-105 active:scale-95 flex items-center justify-between w-full text-left`}
                >
                  <div className="navigation-item-content flex items-center gap-3">
                    <Icon className="navigation-item-icon w-5 h-5  transition-colors duration-300" />
                    <span className="navigation-item-text text-sm ">{item.name}</span>
                  </div>
                  
                  <div className="navigation-item-right flex items-center gap-2">
                    {item.badge && (
                      <span className="navigation-badge bg-red-500 bg-opacity-20  text-xs px-2 py-1 rounded-full border border-red-500 border-opacity-30">
                        {item.badge}
                      </span>
                    )}
                    
                    {hasSubItems && (
                      <ChevronDown 
                        className={`navigation-chevron w-4 h-4  transition-all duration-300 hover:text-red-400`} 
                      />
                    )}
                  </div>
                </button>}
                
                {hasSubItems && hoveredItem === item.name && (
                  <ul 
                    className="navigation-submenu" 
                    style={submenuPosition ? {
                      top: `${submenuPosition.top}px`,
                      left: `${submenuPosition.left}px`,
                      display: 'flex'
                    } : { display: 'none' }}
                    onMouseEnter={() => {
                      clearTimeout(hoverTimeoutRef.current);
                      setHoveredItem(item.name);
                    }}
                    onMouseLeave={handleMouseLeave}
                  >
                    {item.subItems.map((subItem) => (
                      <li key={subItem.name}>
                        <button
                          onClick={() => handleItemClick(subItem.name, true, item.name)}
                          className={`navigation-submenu-item ${
                            isActive(subItem.name, true, item.name) ? 'active' : ''
                          }`}
                        >
                          <span className="navigation-submenu-text">{subItem.name}</span>
                          {subItem.badge && (
                            <span className="navigation-submenu-badge bg-red-500 bg-opacity-20 text-xs px-2 py-1 rounded-full border border-red-500 border-opacity-30">
                              {subItem.badge}
                            </span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      
      <div className="navigation-footer">
        <div className="navigation-footer-text">
          © 2024 Doctors Dashboard
        </div>
      </div>
    </nav>
  );
};

export default NavigationMenu;
