# MUI v7 Migration Guide

## Issue

You're encountering TypeScript errors because you're using MUI v7 with code that was written for MUI v5. In MUI v7, several props have been removed or changed:

1. The `component` prop has been replaced with `as` prop in Typography and Button components
2. The `item` prop has been removed from Grid component (Grid now uses `container={true|false}` instead)

## Solution Options

### Option 1: Use the compatibility components (Recommended)

We've created compatibility components in `src/components/mui-v7-fixes.tsx` that you can use as drop-in replacements:

```tsx
import { Typography, Button, Grid, ButtonLink } from '../components/mui-v7-fixes';
```

### Option 2: Update your code to use the new API

#### Typography component
```tsx
// Old (v5)
<Typography variant="h5" component="h2">Title</Typography>

// New (v7)
<Typography variant="h5" as="h2">Title</Typography>
```

#### Button with Link
```tsx
// Old (v5)
<Button component={Link} to="/path">Click</Button>

// New (v7)
<Button component={Link as any} to="/path">Click</Button>
// Or better:
<Link to="/path"><Button>Click</Button></Link>
```

#### Grid component
```tsx
// Old (v5)
<Grid container>
  <Grid item xs={12} md={6}>Content</Grid>
</Grid>

// New (v7)
<Grid>
  <Grid xs={12} md={6} container={false}>Content</Grid>
</Grid>
```

## Specific Files to Fix

The following files need to be updated:
- src/components/common/ProductCard.tsx
- src/components/home/CategorySection.tsx
- src/components/home/ProductSection.tsx
- src/components/layout/Footer.tsx
- src/pages/CartPage.tsx
- src/pages/CheckoutPage.tsx
- src/pages/ProductDetailPage.tsx
- src/pages/ProductListPage.tsx
- src/pages/ProfilePage.tsx