import React from 'react';
import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
} from '@mui/material';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

interface SidebarProps {
  data: Record<string, any>;
  onSelect: (category: string, subcategory?: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ data, onSelect }) => {
  const [open, setOpen] = React.useState<Record<string, boolean>>({});

  const handleClick = (category: string) => {
    setOpen((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
          borderRight: '1px solid',
          borderColor: 'primary.main',
          bgcolor: 'background.paper',
          height: '100%',
          pt: { xs: '64px', sm: '72px' },
        },
      }}
    >
      <List component="nav">
        {Object.entries(data).map(([category, items]) => (
          <React.Fragment key={category}>
            <ListItemButton
              onClick={() => {
                if (typeof items === 'object' && !Array.isArray(items)) {
                  handleClick(category);
                } else {
                  onSelect(category);
                }
              }}
              sx={{
                '&:hover': {
                  bgcolor: 'rgba(217, 188, 128, 0.1)',
                },
              }}
            >
              <ListItemText
                primary={category}
                sx={{
                  '& .MuiTypography-root': {
                    color: 'primary.main',
                    fontSize: '1.1rem',
                  },
                }}
              />
              {typeof items === 'object' &&
                !Array.isArray(items) &&
                (open[category] ? (
                  <ExpandLess sx={{ color: 'primary.main' }} />
                ) : (
                  <ExpandMore sx={{ color: 'primary.main' }} />
                ))}
            </ListItemButton>
            {typeof items === 'object' && !Array.isArray(items) && (
              <Collapse in={open[category]} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {Object.keys(items).map((subcategory) => (
                    <ListItemButton
                      key={subcategory}
                      sx={{
                        pl: 4,
                        '&:hover': {
                          bgcolor: 'rgba(217, 188, 128, 0.1)',
                        },
                      }}
                      onClick={() => onSelect(category, subcategory)}
                    >
                      <ListItemText
                        primary={subcategory}
                        sx={{
                          '& .MuiTypography-root': {
                            color: 'text.primary',
                          },
                        }}
                      />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            )}
          </React.Fragment>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;
