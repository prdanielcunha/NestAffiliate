const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert/strict');
const root=path.join(__dirname,'..');const c={console,Uint8Array,ArrayBuffer,TextEncoder,TextDecoder,setTimeout,clearTimeout};c.globalThis=c;vm.createContext(c);
for(const f of ['vendor/pdf-lib.local.js','js/guide-v31-data.js','js/guide-v31-assemble.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f});
c.read=async src=>Uint8Array.from(fs.readFileSync(path.join(root,src)));
(async()=>{const bytes=await vm.runInContext('assembleGuide31(read)',c);fs.writeFileSync(process.argv[2]||'/tmp/guide-v31-check.pdf',Buffer.from(bytes));console.log('Guide reassembled:',bytes.length,'bytes')})().catch(e=>{console.error(e);process.exitCode=1});
