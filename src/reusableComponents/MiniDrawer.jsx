import React, { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
} from "@mui/material";
import { scrollToSection } from "../helpers/scrollToSection";

const drawerWidth = 60;

const DrawerStyled = styled(Drawer)(({isSharedUser}) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  "& .MuiDrawer-paper": {
    width: drawerWidth,
    position: "fixed",
    top: "100px",
    left: isSharedUser?"0vw":"20vw",
    height: "calc(100vh - 100px)",
    display: "flex",               // 👈 important
    flexDirection: "column",       // 👈 important
    overflowX: "hidden",
    boxSizing: "border-box",
    borderRight: "1px solid rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
  },
}));

export default function MiniProfileDrawer({
  sections,
  bottomSections,   // ✅ fixed prop name
  scrollContainerRef,
  handleSend,
  isSharedUser,
  isLiked
}) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id);

  useEffect(() => {
    const container = scrollContainerRef?.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollPosition = container.scrollTop + 120;

      sections.forEach((section) => {
        const element = document.getElementById(section.id);
        if (element) {
          if (
            scrollPosition >= element.offsetTop &&
            scrollPosition < element.offsetTop + element.offsetHeight
          ) {
            setActiveSection(section.id);
          }
        }
      });
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [sections, scrollContainerRef]);

  return (
    <DrawerStyled variant="permanent" isSharedUser={isSharedUser}>
      
      <List sx={{ pt: 2 }}>
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <ListItem key={section.id} disablePadding sx={{ display: "block" }}>
              <ListItemButton
                onClick={() =>
                {
                  scrollToSection(
                    section.id,
                    scrollContainerRef,
                    setActiveSection
                  )
                 
                }
                }
                selected={activeSection === section.id}
                sx={{
                  justifyContent: "center",
                  px: 0,
                  py: "12px",
                  "&.Mui-selected": {
                    backgroundColor: "rgba(255,0,0,0.1)",
                    color: "red",
                  },
                  "&.Mui-selected .MuiListItemIcon-root": {
                    color: "red",
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 0, justifyContent: "center" }}>
                  <Icon size={20} />
                </ListItemIcon>
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {bottomSections && (
        <List sx={{ mt: "auto", pb: 2 }}>
          {bottomSections.map((section) => {
            const Icon = section.icon;
            return (
              <ListItem key={section.id} disablePadding sx={{ display: "block" }}>
                <ListItemButton
                  onClick={() => {
                    // console.log("e inminindrawer",e.target)
                    if(section.id==="share"){
                      handleSend()
                    }
                    if(section.onClick){
                      section.onClick();
                    }
                    else if (section.path?.startsWith("#")) {
                      scrollToSection(
                        section.id,
                        scrollContainerRef,
                        setActiveSection
                      );
                       
                    } else if (section.path) {
                      window.location.href = section.path;
                      
                    }
                  }}
                  sx={{
                    justifyContent: "center",
                    px: 0,
                    py: "12px",
                    "&:hover": {
                      backgroundColor: "rgba(0,0,0,0.05)",
                    },
                  }}
                >
                  <ListItemIcon 
                    sx={{ 
                      minWidth: 0, 
                      justifyContent: "center",
                      ...(section.id === 'like' && {
                        background: isLiked ? 'linear-gradient(to right, #ca1919ff, #000000)' : 'none',
                        borderRadius: '4px',
                        padding: '4px',
                        '& svg': {
                          color: isLiked ? 'white' : 'inherit',
                        },
                      }),
                    }}
                  >
                    <Icon size={20} />
                  </ListItemIcon>
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      )}
    </DrawerStyled>
  );
}