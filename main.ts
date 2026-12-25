import fs from 'node:fs';
import path from 'node:path';

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const inputName = fs.readdirSync(inputDirectory).find(name => name.endsWith('.in'));
const inputPath = path.join(inputDirectory, inputName);
const outputPath = path.join(outputDirectory, inputName.slice(0, -3) + '.out');
const text = fs.readFileSync(inputPath).toString('utf8');
const lines = text ? text.split('\n') : [];
if (text.endsWith('\n')) lines.pop();
const answer = lines.map(line => [...line].reverse().join('') + '\n').join('');
fs.writeFileSync(outputPath, answer);
