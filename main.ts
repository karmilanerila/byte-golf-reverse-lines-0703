import fs from 'fs';
const file = fs.readdirSync('/input')[0];
const text = fs.readFileSync('/input/' + file, 'utf8');
const lines = text.split('\n');
if (!lines[lines.length - 1]) lines.pop();
const output = lines.map((line) => [...line].reverse().join('')).join('\n');
fs.writeFileSync('/output/' + file.replace('.in', '.out'), lines.length ? output + '\n' : output);
