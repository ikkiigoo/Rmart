# Migrasi ke Material UI v7

## Masalah

Proyek ini menggunakan Material UI v7 (`@mui/material`: `^7.2.0`), tetapi kode masih menggunakan API dari MUI v5. Hal ini menyebabkan error TypeScript karena beberapa perubahan API di MUI v7:

1. Prop `component` diganti dengan prop `as` di komponen Typography dan Button
2. Prop `item` dihapus dari komponen Grid (Grid sekarang menggunakan `container={true|false}`)

## Solusi yang Sudah Diterapkan

1. Kami telah membuat komponen kompatibilitas di `src/components/mui-v7-fixes/mui-v7-fixes.tsx` yang dapat digunakan sebagai pengganti langsung untuk komponen MUI v7.

2. Beberapa file sudah diperbaiki:
   - src/components/common/ProductCard.tsx
   - src/components/home/CategorySection.tsx
   - src/components/home/ProductSection.tsx
   - src/components/layout/Footer.tsx
   - src/pages/CartPage.tsx

## Cara Memperbaiki File yang Tersisa

### Opsi 1: Menggunakan Script Otomatis (Direkomendasikan)

Kami telah menyediakan script untuk memperbaiki file-file yang tersisa secara otomatis:

```bash
node fix-mui-v7.js
```

Script ini akan memperbaiki file-file berikut:
- src/pages/CheckoutPage.tsx
- src/pages/ProductDetailPage.tsx
- src/pages/ProductListPage.tsx
- src/pages/ProfilePage.tsx

### Opsi 2: Perbaiki Manual

Jika Anda ingin memperbaiki file secara manual, ikuti langkah-langkah berikut:

1. **Untuk setiap file yang error**, ganti import MUI dengan komponen yang sudah diperbaiki:

```tsx
// Ganti ini
import { Typography, Button, Grid } from '@mui/material';

// Dengan ini
import { Typography, Button, Grid } from '../components/mui-v7-fixes';
// Sesuaikan path relatif jika perlu
```

2. **Untuk komponen yang menggunakan Link dari react-router-dom**, gunakan `as any` untuk mengatasi error TypeScript:

```tsx
// Ganti ini
<Button component={Link} to="/path">Click</Button>

// Dengan ini
<Button component={Link as any} to="/path">Click</Button>
```

## Komponen yang Tersedia di mui-v7-fixes

Kami telah menyediakan komponen-komponen berikut yang kompatibel dengan API MUI v5:

1. **Typography**: Mendukung prop `component`
   ```tsx
   <Typography variant="h5" component="h2">Title</Typography>
   ```

2. **Button**: Mendukung prop `component`
   ```tsx
   <Button component={Link as any} to="/path">Click</Button>
   ```

3. **Grid**: Mendukung prop `item`
   ```tsx
   <Grid container spacing={3}>
     <Grid item xs={12} md={6}>Content</Grid>
   </Grid>
   ```

4. **ButtonLink**: Komponen khusus untuk Button yang berfungsi sebagai Link
   ```tsx
   <ButtonLink to="/path" variant="contained">Click</ButtonLink>
   ```

## Informasi Tambahan

Untuk informasi lebih lanjut tentang perubahan API di MUI v7, lihat dokumentasi resmi Material UI:
https://mui.com/material-ui/migration/v7-migration/