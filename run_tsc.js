const { execSync } = require('child_process');
const fs = require('fs');

try {
  const output = execSync('npx tsc --noEmit', { encoding: 'utf-8', stdio: 'pipe' });
  fs.writeFileSync('tsc-output.txt', output);
  console.log('Success, no errors.');
} catch (error) {
  fs.writeFileSync('tsc-output.txt', error.stdout || error.stderr || error.message);
  console.log('Errors found, check tsc-output.txt');
}
