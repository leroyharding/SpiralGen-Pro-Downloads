import fs from 'node:fs/promises';
import {getPackageCounts,addSnapshot} from './download-counts.mjs';
const repository = 'leroyharding/SpiralGen-Pro-Downloads';
const headers = {'User-Agent':'SpiralGenPro-download-records',Accept:'application/vnd.github+json',...(process.env.GITHUB_TOKEN?{Authorization:`Bearer ${process.env.GITHUB_TOKEN}`}:{})};
const releases=[];
for (let page=1; ; page++) {
  const response=await fetch(`https://api.github.com/repos/${repository}/releases?per_page=100&page=${page}`,{headers,signal:AbortSignal.timeout(30000)});
  if(!response.ok)throw new Error(`GitHub download counts unavailable (${response.status})`);
  const batch=await response.json();releases.push(...batch);
  if(batch.length<100)break;
}
const file=new URL('../stats/downloads.json',import.meta.url);
let history;
try{history=JSON.parse(await fs.readFile(file,'utf8'));}catch(error){if(error.code!=='ENOENT')throw error;history={schemaVersion:1,repository,snapshots:[]};}
const updated=addSnapshot(history,getPackageCounts(releases));
await fs.mkdir(new URL('../stats/',import.meta.url),{recursive:true});
await fs.writeFile(file,JSON.stringify(updated,null,2)+'\n');
console.log(`Recorded ${updated.snapshots.at(-1).total} package downloads for ${updated.snapshots.at(-1).date} (UTC).`);
