const fs = require('fs');
const content = fs.readFileSync('./src/data/helmets.ts', 'utf-8');

const definedVars = new Set();
const usedVars = new Set();

const defRegex = /const\s+([A-Z0-9_]+_IMG)\s*=/g;
let match;
while ((match = defRegex.exec(content)) !== null) {
  definedVars.add(match[1]);
}

const useRegex = /([A-Z0-9_]+_IMG)/g;
while ((match = useRegex.exec(content)) !== null) {
  usedVars.add(match[1]);
}

const missing = [...usedVars].filter(v => !definedVars.has(v));
if (missing.length > 0) {
  console.log("MISSING CONSTANTS:");
  missing.forEach(m => console.log(m));
} else {
  console.log("No missing constants!");
}
