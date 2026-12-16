{
  const scenes = [
    ['正面雾窗','Seedance2.6','指尖停在玻璃中央，深色笔画从两侧的白霜间穿过。'],
    ['侧脸水痕','2.6','窗外的冷光照亮半边脸，笔画下沿挂着几滴将落未落的水珠。'],
    ['逆光霜花','Seedance2.6','一圈浅粉色的逆光落在玻璃上，衬出擦开雾气的手写字。'],
    ['斜脸冰晶','2.6','微微倾斜的脸藏在玻璃后面，指尖和数字贴近明亮的窗边。'],
    ['冰蓝凝视','Seedance2.6','两侧霜花向中央延伸，玻璃上的圆弧映出冰蓝色的光。'],
    ['指尖停顿','Seedance2.6','手指竖在唇前，透过水汽的光照亮了第一笔。'],
    ['逆光霜花','Seedance2.6','冷色的霜花从左侧探入，朦胧的粉色光线铺在笔迹后面。'],
    ['正面雾窗','Seedance2.6','目光穿过雾面，玻璃上的细小水珠顺着笔画往下流。'],
    ['侧脸水痕','2.6','卷发从脸侧垂下，弧形水痕与发丝在玻璃两侧相遇。'],
    ['双指印记','2.6','两根手指停在玻璃后面，透亮的笔画从暗处浮现。'],
    ['窗边微光','2.6','一缕卷发落在鼻尖，右侧的数字被窗口的白光包围。'],
    ['斜脸冰晶','2.6','脸颊斜靠在冷光中，冰晶沿着玻璃上方的笔迹聚集。']
  ];
  const editions = [
    ['最终稿','MJ + Nano · 后期',3840,2160,'png'],
    ['Nano 精修','Nano Banana',5440,3060,'jpg'],
    ['MJ 原稿','Midjourney',1456,816,'png']
  ];
  const photos=Array.from({length:16},(_,i)=>{
    const [stage,m,w,h,ext]=editions[i<4?0:i<8?1:2];
    const [t,action,desc]=scenes[i<8?i%4:i-4];
    const id='SD-'+String(i+1).padStart(2,'0');
    const imageKey=id.toLowerCase()+(i===1?'-frost':'');
    const typeUrl='img/'+imageKey+'-type.'+ext;
    if(i===1)return {id,t:'侧脸冰霜',action,desc:'指尖贴着数字的起笔处，细碎的白霜在雾玻璃上勾出 2.6 的轮廓。',typeUrl,imageKey,g:'雾窗 · '+stage,tags:[stage],m,w,h,url:'img/'+imageKey+'.'+ext};
    return {id,t,action,desc,typeUrl,g:'雾窗 · '+stage,tags:[stage],m,w,h,url:'img/'+id.toLowerCase()+'.'+ext};
  });
  // Keep the water and frost finishes adjacent, with independent saved selections.
  const [t,action,desc]=scenes[1];
  photos.splice(2,0,{...photos[1],id:'SD-17',t,action,desc,imageKey:'sd-02',
    url:'img/sd-02.png',typeUrl:'img/sd-02-type.png'});
  photos.unshift({id:'SD-18',t:'雪晶雾窗',action:'Seedance2.6',desc:'白色雪晶沿着手写笔画铺开，窗边的霜花勾出发顶和指尖。',g:'雾窗 · 最终稿',tags:['方版'],m:'MJ + Nano · 后期',w:3840,h:3840,url:'img/sd-18.png',typeUrl:'img/sd-18-type.png'});
  frames.unshift(...photos);
}
