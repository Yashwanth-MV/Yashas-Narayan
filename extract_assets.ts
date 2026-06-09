import fs from 'fs';

function findVariableReferences() {
  const html = fs.readFileSync("original.html", "utf-8");
  
  // Search for --variable-reference- anywhere
  const rx = /--variable-reference-[a-zA-Z0-9_-]+:\s*([0-9.]+)/gi;
  let m;
  const matches = [];
  while ((m = rx.exec(html)) !== null) {
    matches.push(m[0]);
  }
  console.log("Found variables references:", Array.from(new Set(matches)));
}

findVariableReferences();
