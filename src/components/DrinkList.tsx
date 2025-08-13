import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Box,
  Paper,
  useTheme,
  useMediaQuery,
} from '@mui/material';

interface Drink {
  name: string;
  price: string;
}

interface DrinkListProps {
  data?: Record<string, any>;
}

const DrinkList: React.FC<DrinkListProps> = ({ data }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const renderDrinkTable = (drinks: Drink[]) => (
    <TableContainer
      component={Paper}
      sx={{
        bgcolor: 'background.paper',
        mb: { xs: 2, sm: 4 },
        '& .MuiTable-root': {
          minWidth: { xs: '100%', sm: '400px' },
        },
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell
              width={isMobile ? '80px' : '100px'}
              align="right"
              sx={{
                whiteSpace: 'nowrap',
              }}
            >
              Price
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {drinks.map((drink, index) => (
            <TableRow key={index}>
              <TableCell
                sx={{
                  wordBreak: 'break-word',
                  hyphens: 'auto',
                  py: { xs: 1, sm: 2 },
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    textTransform: 'uppercase',
                    fontSize: { xs: '0.875rem', sm: '1rem' },
                  }}
                >
                  {drink.name}
                </Typography>
              </TableCell>
              <TableCell
                align="right"
                sx={{
                  whiteSpace: 'nowrap',
                  py: { xs: 1, sm: 2 },
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: 'primary.main',
                    fontWeight: 500,
                    fontSize: { xs: '0.875rem', sm: '1rem' },
                  }}
                >
                  {drink.price}
                </Typography>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  // Otherwise, render all drinks grouped by category
  return (
    <Box
      sx={{ maxWidth: '100%', overflowX: 'hidden', pt: { xs: 4, sm: 6 } }}
      id="drink-list"
    >
      {Object.entries(data || {}).map(([category, items]) => (
        <Box
          key={category}
          id={`category-${category}`}
          sx={{
            mb: { xs: 4, sm: 6 },
            px: { xs: 0, sm: 2 },
            scrollMarginTop: '100px', // Add space for smooth scrolling
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: 'primary.main',
              mb: { xs: 2, sm: 3 },
              textTransform: 'uppercase',
              borderBottom: '1px solid',
              borderColor: 'primary.main',
              pb: 1,
              fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem' },
            }}
          >
            {category}
          </Typography>

          {typeof items === 'object' && !Array.isArray(items)
            ? // Handle subcategories
              Object.entries(items).map(([subcategory, subItems]) => (
                <Box
                  key={subcategory}
                  id={`subcategory-${category}-${subcategory}`}
                  sx={{
                    mb: { xs: 3, sm: 4 },
                    scrollMarginTop: '100px', // Add space for smooth scrolling
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      color: 'primary.main',
                      mb: { xs: 1.5, sm: 2 },
                      textTransform: 'uppercase',
                      opacity: 0.9,
                      fontSize: { xs: '1.1rem', sm: '1.25rem', md: '1.5rem' },
                    }}
                  >
                    {subcategory}
                  </Typography>
                  {renderDrinkTable(subItems as Drink[])}
                </Box>
              ))
            : // Render drinks directly if no subcategories
              renderDrinkTable(items as Drink[])}
        </Box>
      ))}
    </Box>
  );
};

export default DrinkList;
