import fs from 'fs';
import path from 'path';

const version = `v${Date.now()}`;
const distPath = path.join(process.cwd(), 'dist', 'version.txt');

// Ensure dist directory exists
fs.mkdirSync(path.dirname(distPath), { recursive: true });

// Write version file
fs.writeFileSync(distPath, version);

console.log(`✅ Generated version: ${version}`);
