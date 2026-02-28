import React, { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Divider,
} from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";

const HEADER_HEIGHT = 100;
const FOOTER_HEIGHT = 50;
const drawerWidth = 100; // smaller width

const DrawerStyled = styled(Drawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: open ? drawerWidth : 60,
  flexShrink: 0,
  whiteSpace: "nowrap",
  padding:10,

  "& .MuiDrawer-paper": {
    width: open ? drawerWidth : 60,
    top: HEADER_HEIGHT,                    // 👈 below header
    height: `calc(100vh - ${HEADER_HEIGHT + FOOTER_HEIGHT}px)`, // 👈 between header & footer
    overflowX: "hidden",
    transition: theme.transitions.create("width", {
      duration: 300,
    }),
  },
}));

export default function MiniProfileDrawer({ sections }) {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(sections[0].id);

  // 🔥 Smooth Scroll
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);

    if (element) {
      const yOffset = -80; // adjust for header height
      const y =
        element.getBoundingClientRect().top +
        window.pageYOffset +
        yOffset;

      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  // 🔥 Auto Highlight On Scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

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

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  return (
    <DrawerStyled variant="permanent" open={open}>
      <div style={{ display: "flex", justifyContent: "flex-end", padding: 0 }}>
        <IconButton onClick={() => setOpen(!open)}>
          {open ? <ChevronLeft /> : <ChevronRight />}
        </IconButton>
      </div>

      <Divider />

      <List>
        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <ListItem key={section.id} disablePadding>
              <ListItemButton
                onClick={() => scrollToSection(section.id)}
                selected={activeSection === section.id}
                sx={{
                  justifyContent: open ? "initial" : "center",
                  px: 0,
                  width:"auto",
                  "&.Mui-selected": {
                    backgroundColor: "rgba(255,0,0,0.1)",
                    color: "red",
                  },
                  "&.Mui-selected .MuiListItemIcon-root": {
                    color: "red",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: open ? 2 : "auto",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={20} />
                </ListItemIcon>

                <ListItemText
                  primary={section.label}
                  sx={{ opacity: open ? 1 : 0 }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </DrawerStyled>
  );
}