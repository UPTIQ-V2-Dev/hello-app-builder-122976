const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🔧 Fixing package manager issue...');

// Remove pnpm-lock.yaml if it exists
const pnpmLockPath = path.join(__dirname, 'pnpm-lock.yaml');
if (fs.existsSync(pnpmLockPath)) {
    fs.unlinkSync(pnpmLockPath);
    console.log('✅ Removed pnpm-lock.yaml');
}

// Install dependencies with npm
try {
    console.log('📦 Installing dependencies with npm...');
    execSync('npm install', { stdio: 'inherit' });
    console.log('✅ Dependencies installed successfully');
    
    // Try to build the project
    console.log('🏗️ Testing build...');
    execSync('npm run build', { stdio: 'inherit' });
    console.log('✅ Build successful!');
    
} catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
}

// Clean up this script
fs.unlinkSync(__filename);
console.log('🎉 Package manager fix complete!');