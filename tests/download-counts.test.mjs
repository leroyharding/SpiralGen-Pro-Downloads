import {test} from 'node:test';
import assert from 'node:assert/strict';
import {getPackageCounts,addSnapshot} from '../scripts/download-counts.mjs';
const asset=(id,name,download_count)=>({id,name,download_count});
test('counts packages across releases while excluding checksums, drafts and unrelated assets',()=>{
 const counts=getPackageCounts([{tag_name:'v2.4.2',draft:false,assets:[asset(1,'SpiralGenPro-2.4.2-windows-x64-setup.exe',4),asset(2,'SpiralGenPro-2.4.2-windows-x64-portable.zip',3),asset(3,'SpiralGenPro-2.4.2-windows-x64-setup.exe.sha256',100),asset(4,'unrelated.zip',100)]},{tag_name:'v2.4.3',draft:true,assets:[asset(5,'SpiralGenPro-2.4.3-windows-x64-setup.exe',500)]},{tag_name:'v2.4.1',draft:false,assets:[asset(6,'SpiralGenPro-2.4.1-windows-x64-setup.exe',2)]}]);
 assert.equal(counts.installer,6);assert.equal(counts.portable,3);assert.equal(counts.total,9);assert.equal(counts.assets.length,3);
});
test('rejects missing or invalid counts instead of recording misleading zeroes',()=>{
 assert.throws(()=>getPackageCounts([]));
 assert.throws(()=>getPackageCounts([{assets:[asset(1,'SpiralGenPro-2.4.2-windows-x64-setup.exe',-1)]}]));
});
test('updates the current UTC date and preserves earlier dated records and asset identity',()=>{
 const history={schemaVersion:1,snapshots:[{date:'2026-11-29',total:2},{date:'2026-11-30',total:3}]};
 const counts={installer:4,portable:1,total:5,assets:[{id:42,downloads:4}]};
 const updated=addSnapshot(history,counts,'2026-11-30T07:41:00.000Z');
 assert.equal(updated.snapshots.length,2);assert.equal(updated.snapshots[0].total,2);assert.equal(updated.snapshots[1].total,5);assert.equal(updated.snapshots[1].assets[0].id,42);assert.equal(history.snapshots[1].total,3);
});
