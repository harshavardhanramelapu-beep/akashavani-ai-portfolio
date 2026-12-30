import {readFileSync,writeFileSync} from 'node:fs';
const workflow=readFileSync('workflow.js','utf8').replaceAll('export function ','function ');
const ui=readFileSync('ui.js','utf8').split('\n').slice(1).join('\n');
writeFileSync('demo.js',workflow+'\n'+ui,'utf8');
