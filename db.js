let db;
export async function initDB(){ db = await openDB("clubsuite", 1, upgrade); }

function upgrade(ev){
  const d = ev.target.result;
  if (!d.objectStoreNames.contains("members")) d.createObjectStore("members", { keyPath: "id" });
  if (!d.objectStoreNames.contains("events")) d.createObjectStore("events", { keyPath: "id" });
  if (!d.objectStoreNames.contains("attendance")) d.createObjectStore("attendance", { keyPath: "id" });
  if (!d.objectStoreNames.contains("transactions")) d.createObjectStore("transactions", { keyPath: "id" });
  if (!d.objectStoreNames.contains("polls")) d.createObjectStore("polls", { keyPath: "id" });
  if (!d.objectStoreNames.contains("votes")) d.createObjectStore("votes", { keyPath: "id" });
  if (!d.objectStoreNames.contains("media")) d.createObjectStore("media", { keyPath: "id" });
  if (!d.objectStoreNames.contains("settings")) d.createObjectStore("settings", { keyPath: "key" });
}

function openDB(name, version, upgrade){
  return new Promise((resolve, reject)=>{
    const req = indexedDB.open(name, version);
    req.onupgradeneeded = upgrade;
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
function tx(store, mode="readonly"){ return db.transaction(store, mode).objectStore(store); }
export const dbGet = (store, key) => new Promise((res,rej)=>{ const r=tx(store).get(key); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error);});
export const dbAll = (store) => new Promise((res,rej)=>{ const r=tx(store).getAll(); r.onsuccess=()=>res(r.result||[]); r.onerror=()=>rej(r.error);});
export const dbPut = (store, val) => new Promise((res,rej)=>{ const r=tx(store,"readwrite").put(val); r.onsuccess=()=>res(val); r.onerror=()=>rej(r.error);});
export const dbDel = (store, key) => new Promise((res,rej)=>{ const r=tx(store,"readwrite").delete(key); r.onsuccess=()=>res(true); r.onerror=()=>rej(r.error);});
export const uid = (p="id") => p+"_"+Math.random().toString(36).slice(2,10);
