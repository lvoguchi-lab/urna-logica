import {runTests} from './tests.js';
const r=runTests();for(const x of r.tests)console.log(`${x.ok?'PASS':'FAIL'}  ${x.title}${x.ok?'':` — ${x.error}`}`);
console.log(`\n${r.pass} / ${r.total} testes passaram.`);
if(r.pass!==r.total)process.exitCode=1;
