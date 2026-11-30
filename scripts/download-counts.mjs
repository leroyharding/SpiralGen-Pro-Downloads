export function getPackageCounts(releases) {
  const assets = releases.filter(release => !release.draft).flatMap(release =>
    release.assets.flatMap(asset => {
      const match = /^SpiralGenPro-.+-windows-x64-(setup\.exe|portable\.zip)$/.exec(asset.name);
      if (!match) return [];
      if (!Number.isSafeInteger(asset.download_count) || asset.download_count < 0) throw new Error('Invalid GitHub download count');
      return [{id:asset.id, release:release.tag_name, name:asset.name, kind:match[1] === 'setup.exe' ? 'installer' : 'portable', downloads:asset.download_count}];
    })
  );
  if (!assets.length) throw new Error('No app packages found in published releases');
  const installer = assets.filter(asset => asset.kind === 'installer').reduce((sum,asset) => sum+asset.downloads,0);
  const portable = assets.filter(asset => asset.kind === 'portable').reduce((sum,asset) => sum+asset.downloads,0);
  return {installer,portable,total:installer+portable,assets};
}

export function addSnapshot(history,counts,recordedAt = new Date().toISOString()) {
  if (history.schemaVersion !== 1 || !Array.isArray(history.snapshots)) throw new Error('Unsupported download history');
  const date = recordedAt.slice(0,10);
  const snapshot = {date,recordedAt,...counts};
  return {...history,updatedAt:recordedAt,snapshots:[...history.snapshots.filter(row=>row.date!==date),snapshot].sort((a,b)=>a.date.localeCompare(b.date))};
}
