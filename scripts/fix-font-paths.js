import fs from 'fs';
import path from 'path';

const buildDir = path.resolve("build/assets");

if(!fs.existsSync(buildDir)) {
  console.error(`Build directory not found: ${buildDir}`);
  process.exit(1);
}

const cssFiles = fs.readdirSync(buildDir).filter(file => file.endsWith('.css'));

for (const file of cssFiles) {
  const filePath = path.join(buildDir, file);
  let css = fs.readFileSync(filePath, 'utf-8');

  // Replace absolute /assets/... with relative ./...
  css = css.replace(/url\(\s*\/assets\//g, "url(./");

  fs.writeFileSync(filePath, css);
  console.log(`✅ Fixed asset URLs in: ${file}`);
}