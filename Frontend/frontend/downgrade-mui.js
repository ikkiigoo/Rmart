const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('Downgrading MUI to v5...');

// Update package.json
const packageJsonPath = path.join(__dirname, 'package.json');
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

// Downgrade MUI packages
packageJson.dependencies['@mui/material'] = '^5.15.0';
packageJson.dependencies['@mui/icons-material'] = '^5.15.0';

// Write updated package.json
fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));

console.log('Updated package.json with MUI v5');
console.log('Now run: npm install');
console.log('After installation completes, you can remove the mui-v7-fixes folder and update imports to use @mui/material directly');