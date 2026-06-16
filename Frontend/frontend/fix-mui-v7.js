const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('Fixing MUI v7 compatibility issues...');

// Daftar file yang perlu diperbaiki
const filesToFix = [
  'src/components/home/CategorySection.tsx',
  'src/components/home/ProductSection.tsx',
  'src/components/layout/Footer.tsx',
  'src/pages/CartPage.tsx',
  'src/pages/CheckoutPage.tsx',
  'src/pages/ProductDetailPage.tsx',
  'src/pages/ProductListPage.tsx',
  'src/pages/ProfilePage.tsx'
];

// Fungsi untuk memperbaiki file
const fixFile = (filePath) => {
  console.log(`Fixing file: ${filePath}`);
  
  try {
    const fullPath = path.join(__dirname, filePath);
    let content = fs.readFileSync(fullPath, 'utf8');
    
    // 1. Ganti import dari @mui/material dengan import dari mui-v7-fixes
    content = content.replace(
      /import\s+{([^}]*)(?:Typography|Button|Grid)([^}]*?)}\s+from\s+['"]@mui\/material['"];/g,
      (match, before, after) => {
        // Ekstrak semua komponen yang diimpor
        const allComponents = (before + after).split(',').map(c => c.trim()).filter(c => c);
        
        // Pisahkan komponen yang perlu diperbaiki dan yang tidak
        const componentsToFix = ['Typography', 'Button', 'Grid'];
        const needFix = allComponents.filter(comp => 
          componentsToFix.some(fixComp => comp === fixComp || comp.startsWith(fixComp + ' as'))
        );
        const noFix = allComponents.filter(comp => 
          !componentsToFix.some(fixComp => comp === fixComp || comp.startsWith(fixComp + ' as'))
        );
        
        // Buat string import baru
        let result = '';
        if (noFix.length > 0) {
          result += `import { ${noFix.join(', ')} } from '@mui/material';\n`;
        }
        if (needFix.length > 0) {
          const relativePath = '../'.repeat(filePath.split('/').length - 2) + 'components/mui-v7-fixes';
          result += `import { ${needFix.join(', ')} } from '${relativePath}';\n`;
        }
        
        return result;
      }
    );
    
    // 2. Ganti Button component={Link} dengan ButtonLink
    content = content.replace(
      /<Button([^>]*?)component={([^}]*?)Link([^}]*?)}\s+to=["']([^"']+)["']([^>]*?)>([\s\S]*?)<\/Button>/g,
      (match, beforeProps, linkType, linkProps, to, afterProps, children) => {
        // Tambahkan import ButtonLink jika belum ada
        if (!content.includes('ButtonLink')) {
          const relativePath = '../'.repeat(filePath.split('/').length - 2) + 'components/mui-v7-fixes';
          if (content.includes('import { ') && content.includes(' } from \'' + relativePath + '\';')) {
            content = content.replace(
              new RegExp(`import\\s+{([^}]*)}\\s+from\\s+['"]${relativePath.replace(/\//g, '\\/')}['"];`),
              (match, imports) => `import { ${imports}, ButtonLink } from '${relativePath}';`
            );
          } else {
            content = content.replace(
              /(import\s+.*?;\n)/,
              `$1import { ButtonLink } from '${relativePath}';\n`
            );
          }
        }
        
        return `<ButtonLink${beforeProps}${afterProps} to="${to}">${children}</ButtonLink>`;
      }
    );
    
    // 3. Ganti Typography component={Link} dengan TypographyLink
    content = content.replace(
      /<Typography([^>]*?)component={([^}]*?)Link([^}]*?)}\s+to=["']([^"']+)["']([^>]*?)>([\s\S]*?)<\/Typography>/g,
      (match, beforeProps, linkType, linkProps, to, afterProps, children) => {
        // Tambahkan import TypographyLink jika belum ada
        if (!content.includes('TypographyLink')) {
          const relativePath = '../'.repeat(filePath.split('/').length - 2) + 'components/mui-v7-fixes';
          if (content.includes('import { ') && content.includes(' } from \'' + relativePath + '\';')) {
            content = content.replace(
              new RegExp(`import\\s+{([^}]*)}\\s+from\\s+['"]${relativePath.replace(/\//g, '\\/')}['"];`),
              (match, imports) => `import { ${imports}, TypographyLink } from '${relativePath}';`
            );
          } else {
            content = content.replace(
              /(import\s+.*?;\n)/,
              `$1import { TypographyLink } from '${relativePath}';\n`
            );
          }
        }
        
        return `<TypographyLink${beforeProps}${afterProps} to="${to}">${children}</TypographyLink>`;
      }
    );
    
    // Simpan file yang sudah diperbaiki
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`File ${filePath} fixed successfully`);
  } catch (error) {
    console.error(`Error fixing file ${filePath}:`, error);
  }
};

// Jalankan perbaikan untuk semua file
console.log('Starting to fix files...');
filesToFix.forEach(fixFile);
console.log('All files fixed successfully!');