// Pair each collage with the story already in the gallery.
const collageShots = [
  ['F1','DIR-01','红帽导演举起扩音筒。两个画框分别圈住了喊话的侧脸和握住手柄的手。'],
  ['F2','DIR-06'], ['F3','DIR-04'], ['F4','DIR-02'],
  ['F5','DIR-05'], ['F6','DIR-03'], ['F7','DIR-08'], ['F8','DIR-07'],
  ['D1','ARC-31C'], ['D2','ARC-24B'], ['D3','ARC-34C'], ['D4','ARC-14C'],
  ['D5','ARC-41B'], ['D6','ARC-43D'], ['D7','ARC-23D'], ['D8','ARC-33A']
].map(([code,source,description])=>{
  const shot=frames.find(f=>f.id===source);
  const id='MIX-'+code, path='img/'+id.toLowerCase();
  return {
    id, t:shot.t.split(' · ')[0], action:shot.action, tags:shot.tags,
    desc:description||shot.desc, g:code[0]==='F'?'拼贴 · 平涂漫画':'拼贴 · 双城厚涂',
    m:'MJ + Nano Banana 3', w:1920, h:2560, url:path+'.jpg', typeUrl:path+'-type.jpg'
  };
});
frames.unshift(...collageShots);
