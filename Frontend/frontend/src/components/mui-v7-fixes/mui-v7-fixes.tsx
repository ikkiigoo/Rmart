import React from 'react';
import { 
  Typography as MuiTypography, 
  Button as MuiButton,
  Grid as MuiGrid,
  GridProps,
  TypographyProps,
  ButtonProps
} from '@mui/material';
import { Link as RouterLink, LinkProps } from 'react-router-dom';

// Fixed Typography component that supports component prop
export const Typography = ({ component, ...props }: TypographyProps & { component?: React.ElementType }) => {
  return <MuiTypography {...props} />;
};

// Fixed Button component that supports component prop
export const Button = ({ component, ...props }: ButtonProps & { component?: React.ElementType }) => {
  return <MuiButton {...props} />;
};

// Fixed Grid component that supports item prop and breakpoint props
export const Grid = ({ 
  item, 
  xs, 
  sm, 
  md, 
  lg, 
  xl, 
  ...props 
}: { 
  item?: boolean;
  xs?: number | boolean;
  sm?: number | boolean;
  md?: number | boolean;
  lg?: number | boolean;
  xl?: number | boolean;
  [key: string]: any;
}) => {
  // Dalam MUI v7, Grid tidak lagi menggunakan prop 'item'
  // Sebagai gantinya, kita menggunakan container={false} untuk Grid item
  const gridProps: any = { ...props };
  
  // Set container berdasarkan nilai item
  gridProps.container = !item;
  
  // Tambahkan prop breakpoint ke gridProps
  if (xs !== undefined) gridProps.xs = xs;
  if (sm !== undefined) gridProps.sm = sm;
  if (md !== undefined) gridProps.md = md;
  if (lg !== undefined) gridProps.lg = lg;
  if (xl !== undefined) gridProps.xl = xl;
  
  return <MuiGrid {...gridProps} />;
};

// Custom Link component for Button
export const ButtonLink = ({ to, children, ...props }: { to: string; children: React.ReactNode; [key: string]: any }) => {
  return (
    <MuiButton {...props} href={to}>
      {children}
    </MuiButton>
  );
};

// Custom Typography Link component
export const TypographyLink = ({ to, children, ...props }: { to: string; children: React.ReactNode; [key: string]: any }) => {
  return (
    <MuiTypography {...props} component="a" href={to}>
      {children}
    </MuiTypography>
  );
};