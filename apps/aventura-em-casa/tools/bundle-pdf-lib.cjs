// Local, deterministic browser bundle of installed MIT pdf-lib (no CDN).
const fs=require('fs'),path=require('path'),{createRequire}=require('module');
const entry=require.resolve('pdf-lib'),mods=[],ids=new Map,licenses=new Set;
function visit(file){
 if(ids.has(file))return ids.get(file);let id=mods.length;ids.set(file,id);mods.push('');
 let dir=path.dirname(file);while(!fs.existsSync(path.join(dir,'package.json'))&&dir!==path.dirname(dir))dir=path.dirname(dir);if(fs.existsSync(path.join(dir,'package.json')))licenses.add(dir);
 if(file.endsWith('.json'))mods[id]='module.exports='+fs.readFileSync(file,'utf8')+';';
 else{let src=fs.readFileSync(file,'utf8').replace(/^\/\/# sourceMappingURL=.*$/gm,'');const rq=createRequire(file);src=src.replace(/\brequire\((["'])([^"']+)\1\)/g,(_,q,s)=>{const p=rq.resolve(s);if(!path.isAbsolute(p))throw new Error('unsupported '+s);return '__require('+visit(p)+')'});mods[id]=src;}
 return id;
}
const id=visit(entry),out=path.join(__dirname,'../vendor');fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(out,'pdf-lib.local.js'),'/* MIT-licensed pdf-lib and dependencies; see PDF-LIB-LICENSES.txt. Generated locally. */\n(function(root){var cache={},modules={'+mods.map((s,i)=>i+':function(module,exports,__require){\n'+s+'\n}').join(',\n')+'};function __require(id){if(cache[id])return cache[id].exports;var m=cache[id]={exports:{}};modules[id](m,m.exports,__require);return m.exports;}root.PDFLib=__require('+id+');})(globalThis);\n');
let notice='PDF library bundled locally; original license notices follow.\n';for(const dir of licenses){const p=JSON.parse(fs.readFileSync(path.join(dir,'package.json'),'utf8'));let files=fs.readdirSync(dir).filter(f=>/^licen[cs]e/i.test(f));notice+='\n'+p.name+' '+p.version+' ('+p.license+')\n';for(const f of files)notice+=fs.readFileSync(path.join(dir,f),'utf8')+'\n';}fs.writeFileSync(path.join(out,'PDF-LIB-LICENSES.txt'),notice);
console.log(mods.length+' modules');
