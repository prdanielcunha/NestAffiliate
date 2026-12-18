import {useEffect,useState} from 'react';
import {collection,doc,limit,onSnapshot,query,runTransaction,serverTimestamp,updateDoc,where} from 'firebase/firestore';
import {db} from './firebase';
import {decodeDraft,RESEARCH_LIMIT,uniqueDrafts,type ResearchDraft,type StoredResearchDraft} from '../../../../packages/radar/research-workspace';

type CloudStatus='loading'|'ready'|'offline'|'unavailable'|'mock';
export function useGlobalResearchWorkspace(organizationId:string,actorId:string,editable:boolean){
 const mock=import.meta.env.VITE_E2E_MOCK_AUTH==='true';
 const [drafts,setDrafts]=useState<StoredResearchDraft[]>([]);
 const [cloud,setCloud]=useState<CloudStatus>(mock?'mock':'loading');
 const [invalid,setInvalid]=useState(0),[overflow,setOverflow]=useState(false);
 const [busy,setBusy]=useState(false);
 useEffect(()=>{
  if(mock)return;
  if(!db||!organizationId||!actorId){setCloud('unavailable');return}
  const ref=collection(db,'organizations',organizationId,'products','nestaffiliate','globalResearchDrafts');
  return onSnapshot(query(ref,where('archived','==',false),limit(RESEARCH_LIMIT+1)),{includeMetadataChanges:true},snap=>{
   // A local cache is useful for reading, but never claim cloud confirmation from it.
   const decoded=snap.docs.slice(0,RESEARCH_LIMIT).map(d=>decodeDraft(d.data(),d.id,organizationId));
   setDrafts(decoded.filter((x):x is StoredResearchDraft=>x!==null).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)||a.id.localeCompare(b.id)));
   setInvalid(decoded.filter(x=>x===null).length);
   setOverflow(snap.size>RESEARCH_LIMIT);
   setCloud(snap.metadata.fromCache?'offline':'ready');
  },()=>setCloud('unavailable'));
 },[actorId,mock,organizationId]);
 const canEdit=editable&&!busy&&(cloud==='ready'||cloud==='mock')&&!overflow;
 async function save(records:readonly ResearchDraft[]){
  if(!canEdit)throw new Error('RESEARCH_READ_ONLY');
  const unique=uniqueDrafts(records);
  if(unique.length>1000||drafts.length+unique.filter(r=>!drafts.some(x=>x.id===r.id)).length>RESEARCH_LIMIT)throw new Error('RESEARCH_LIMIT');
  const prepared=unique.map(d=>{const payloadJson=JSON.stringify(d.payload);if(payloadJson.length>50000)throw new Error('RESEARCH_LIMIT');return {draft:d,payloadJson}});
  setBusy(true);
  try{
   if(mock){
    const existing=new Set(drafts.map(d=>d.id));const incoming=prepared.filter(x=>!existing.has(x.draft.id)).map(x=>({...x.draft,actorId,createdAt:new Date().toISOString()}));
    setDrafts(old=>[...incoming,...old]);return incoming.length;
   }
   if(!db)throw new Error('RESEARCH_UNAVAILABLE');
   const database=db;let count=0;
   // Transaction reads all documents before any writes. Reimports and concurrent
   // writes are idempotent and never overwrite, unarchive or duplicate an ID.
   for(let i=0;i<prepared.length;i+=80){
    const chunk=prepared.slice(i,i+80);
    count+=await runTransaction(database,async tx=>{
     const refs=chunk.map(x=>doc(database,'organizations',organizationId,'products','nestaffiliate','globalResearchDrafts',x.draft.id));
     const snapshots=await Promise.all(refs.map(ref=>tx.get(ref)));
     let created=0;
     snapshots.forEach((snap,j)=>{
      if(snap.exists())return;
      const {draft,payloadJson}=chunk[j]!;
      tx.set(refs[j]!,{id:draft.id,organizationId,actorId,createdAt:serverTimestamp(),kind:draft.kind,destination:draft.destination,source:'HUMAN_RESEARCH',payloadJson,archived:false});created++;
     });
     return created;
    });
   }
   return count;
  }finally{setBusy(false)}
 }
 async function archive(record:StoredResearchDraft){
  if(!canEdit)throw new Error('RESEARCH_READ_ONLY');
  setBusy(true);
  try{
   if(mock){setDrafts(old=>old.filter(x=>x.id!==record.id));return}
   if(!db)throw new Error('RESEARCH_UNAVAILABLE');
   await updateDoc(doc(db,'organizations',organizationId,'products','nestaffiliate','globalResearchDrafts',record.id),{archived:true,archivedBy:actorId,archivedAt:serverTimestamp()});
  }finally{setBusy(false)}
 }
 return {drafts,cloud,busy,canEdit,invalid,overflow,save,archive};
}
