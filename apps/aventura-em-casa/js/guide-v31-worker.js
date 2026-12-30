importScripts('../vendor/pdf-lib.local.js?v=31','guide-v31-data.js?v=31','guide-v31-assemble.js?v=31');
self.onmessage=async()=>{
 try{
  const bytes=await assembleGuide31(async src=>{
   const response=await fetch(new URL('../'+src,self.location.href));if(!response.ok)throw Error('Não foi possível carregar '+src);return response.arrayBuffer();
  },(done,total)=>self.postMessage({done,total}));
  self.postMessage({bytes},[bytes.buffer]);
 }catch(e){self.postMessage({error:e.message||String(e)})}
};
