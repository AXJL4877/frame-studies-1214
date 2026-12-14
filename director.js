// Paired exports from the same 3:4 composition. Unpaired studies keep their existing URL.
const directorShots = [
 ['开拍','喊场','大动态','红帽导演对着扩音筒喊出第一声。喇叭口朝画外打开，标题顺着声音斜向展开。'],
 ['落板前一秒','打板','细腻表演','场记板横切过脸。上板还没落下，目光已经锁定镜头。'],
 ['箱中有雨','造景','情节推进','箱子里亮着一座小城。导演抬头看天，雨却只落在箱子里。'],
 ['选帧','剪辑','视听表达','粉发导演举起胶片迎光细看。长长的胶片绕过前景，他只要其中一格。'],
 ['一把换景','转场','大动态','长辫导演掀起冷蓝色的布景。幕布后面，下一场的橙色日光已经照了进来。'],
 ['让镜头降下来','运镜','镜头设计','摄影机比橙色小车还大。机位再低一点，玩具就有了真车的气势。'],
 ['下一格开往远方','分镜','主动分镜','他蹲下身画出一条轨道。分镜纸一直伸向天边，纸上的列车已经开始冒烟。'],
 ['收工以后','回看','细腻表演','摄影机停在一旁。他独自坐在导演椅上，等银幕上的太阳慢慢落下去。']
];
frames.unshift(...directorShots.map(([t,action,tag,desc],i)=>{
 const id='DIR-'+String(i+1).padStart(2,'0'),file=id.toLowerCase();
 return {id,t,desc,action,g:'四人八镜',tags:['导演思维',tag],m:[2,6,7].includes(i)?'MJ + Nano Banana 3':'Midjourney V9',w:1920,h:2560,
   url:'img/'+file+'.jpg',typeUrl:'img/'+file+'-type.jpg'};
}));

const arcShots = [
 {
  "id": "ARC-14C",
  "t": "开拍即涨潮",
  "action": "打板",
  "g": "生成片场",
  "tags": [
   "导演思维",
   "大动态",
   "AIGC"
  ],
  "m": "MJ + Nano Banana 3",
  "desc": "打板前一刻，场记板里的青色线框已经卷起了白浪。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-14c.jpg",
  "typeUrl": "img/arc-14c-type.jpg"
 },
 {
  "id": "ARC-34B",
  "t": "飞出监视器",
  "action": "监看",
  "g": "生成片场",
  "tags": [
   "导演思维",
   "视听表达",
   "AIGC"
  ],
  "m": "MJ + Nano Banana 3",
  "desc": "她伸出指尖，接住一只才生成了半边翅膀的蝴蝶。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-34b.jpg",
  "typeUrl": "img/arc-34b-type.jpg"
 },
 {
  "id": "ARC-44C",
  "t": "点亮太阳",
  "action": "布光",
  "g": "生成片场",
  "tags": [
   "导演思维",
   "视听表达",
   "AIGC"
  ],
  "m": "MJ + Nano Banana 3",
  "desc": "他抬起棚灯，把一片发亮的网格照成了太阳。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-44c.jpg",
  "typeUrl": "img/arc-44c-type.jpg"
 },
 {
  "id": "ARC-24B",
  "t": "造物镜头",
  "action": "摄影",
  "g": "生成片场",
  "tags": [
   "导演思维",
   "镜头设计",
   "AIGC"
  ],
  "m": "MJ + Nano Banana 3",
  "desc": "焦点推近，一头还带着网格的鲸从镜头里游出来。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-24b.jpg",
  "typeUrl": "img/arc-24b-type.jpg"
 },
 {
  "id": "ARC-13D",
  "t": "喊停",
  "action": "喊停",
  "g": "情绪特写",
  "tags": [
   "导演思维",
   "细腻表演"
  ],
  "m": "MJ + Nano Banana 3",
  "desc": "手掌遮住视线，只剩一句喊停。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-13d.jpg",
  "typeUrl": "img/arc-13d-type.jpg"
 },
 {
  "id": "ARC-23D",
  "t": "散场之后",
  "action": "回望",
  "g": "情绪特写",
  "tags": [
   "导演思维",
   "镜头设计"
  ],
  "m": "Midjourney V9",
  "desc": "片场已经空了。镜片里，那把导演椅还亮着。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-23d.jpg",
  "typeUrl": "img/arc-23d-type.jpg"
 },
 {
  "id": "ARC-33A",
  "t": "再留一秒",
  "action": "监听",
  "g": "情绪特写",
  "tags": [
   "导演思维",
   "细腻表演"
  ],
  "m": "Midjourney V9",
  "desc": "手指按在耳机上。她没有喊停，又让镜头多留了一秒。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-33a.jpg",
  "typeUrl": "img/arc-33a-type.jpg"
 },
 {
  "id": "ARC-43D",
  "t": "开机前的呼吸",
  "action": "开机",
  "g": "情绪特写",
  "tags": [
   "导演思维",
   "细腻表演"
  ],
  "m": "MJ + Nano Banana 3",
  "desc": "帽檐下，通话灯亮起。他刚要开口。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-43d.jpg",
  "typeUrl": "img/arc-43d-type.jpg"
 },
 {
  "id": "ARC-11C",
  "t": "穿过碎片",
  "action": "特技",
  "g": "片场奇想",
  "tags": [
   "导演思维",
   "大动态"
  ],
  "m": "MJ + Nano Banana 3",
  "desc": "摄影机跟着他冲破片场的糖玻璃。观众就在玻璃的另一面。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-11c.jpg",
  "typeUrl": "img/arc-11c-type.jpg"
 },
 {
  "id": "ARC-21D",
  "t": "翻转片场",
  "action": "转景",
  "g": "片场奇想",
  "tags": [
   "导演思维",
   "镜头设计"
  ],
  "m": "Midjourney V9",
  "desc": "银框导演转动控制轮。摄影机架在原地，走廊却在身后翻转。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-21d.jpg",
  "typeUrl": "img/arc-21d-type.jpg"
 },
 {
  "id": "ARC-31C",
  "t": "剪开昼夜",
  "action": "剪辑",
  "g": "片场奇想",
  "tags": [
   "导演思维",
   "视听表达"
  ],
  "m": "MJ + Nano Banana 3",
  "desc": "暖色的白昼和冷色的夜景汇在剪刀中央。下一剪决定切到哪里。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-31c.jpg",
  "typeUrl": "img/arc-31c-type.jpg"
 },
 {
  "id": "ARC-41B",
  "t": "半座城",
  "action": "补景",
  "g": "片场奇想",
  "tags": [
   "导演思维",
   "情节推进"
  ],
  "m": "MJ + Nano Banana 3",
  "desc": "他在玻璃上补画一座钟楼。只有透过摄影机，笔尖下的楼和身后的城市才正好相接。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-41b.jpg",
  "typeUrl": "img/arc-41b-type.jpg"
 },
 {
  "id": "ARC-12B",
  "t": "落水一声",
  "action": "拟音",
  "g": "片场奇想",
  "tags": [
   "导演思维",
   "视听表达"
  ],
  "m": "MJ + Nano Banana 3",
  "desc": "水滴将落未落，他闭上眼睛，先听这一场的声音。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-12b.jpg",
  "typeUrl": "img/arc-12b-type.jpg"
 },
 {
  "id": "ARC-22B",
  "t": "镜中移城",
  "action": "滤镜",
  "g": "片场奇想",
  "tags": [
   "导演思维",
   "视听表达"
  ],
  "m": "MJ + Nano Banana 3",
  "desc": "他把一块斜置的滤镜伸进镜头，整座城市在玻璃里拖出光轨。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-22b.jpg",
  "typeUrl": "img/arc-22b-type.jpg"
 },
 {
  "id": "ARC-32D",
  "t": "环轨追车",
  "action": "移镜",
  "g": "片场奇想",
  "tags": [
   "导演思维",
   "镜头设计"
  ],
  "m": "MJ + Nano Banana 3",
  "desc": "俯看微缩片场，摄影机、红车和环轨排成一条线。她正在选定追车镜头的起点。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-32d.jpg",
  "typeUrl": "img/arc-32d-type.jpg"
 },
 {
  "id": "ARC-42D",
  "t": "倒带",
  "action": "倒带",
  "g": "片场奇想",
  "tags": [
   "导演思维",
   "情节推进"
  ],
  "m": "Midjourney V9",
  "desc": "红帽导演握住剪辑机的摇柄。碎瓷片和茶水在两只片盘之间悬停。",
  "pick": true,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-42d.jpg",
  "typeUrl": "img/arc-42d-type.jpg"
 },
 {
  "id": "ARC-14A",
  "t": "开拍即涨潮 · A",
  "action": "打板",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "大动态",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "青色海浪藏在黑白场记板里。三角开口将目光引向浪尖。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-14a.jpg",
  "typeUrl": "img/arc-14a-type.jpg"
 },
 {
  "id": "ARC-14B",
  "t": "开拍即涨潮 · B",
  "action": "打板",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "大动态",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "青色海浪藏在黑白场记板里。三角开口将目光引向浪尖。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-14b.jpg",
  "typeUrl": "img/arc-14b-type.jpg"
 },
 {
  "id": "ARC-14D",
  "t": "开拍即涨潮 · D",
  "action": "打板",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "大动态",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "青色海浪藏在黑白场记板里。三角开口将目光引向浪尖。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-14d.jpg",
  "typeUrl": "img/arc-14d-type.jpg"
 },
 {
  "id": "ARC-34A",
  "t": "飞出监视器 · A",
  "action": "监看",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "视听表达",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "看着蝴蝶的两侧翅膀，一边是发光的线条，另一边已经有了颜色。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-34a.jpg",
  "typeUrl": "img/arc-34a-type.jpg"
 },
 {
  "id": "ARC-34C",
  "t": "飞出监视器 · C",
  "action": "监看",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "视听表达",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "看着蝴蝶的两侧翅膀，一边是发光的线条，另一边已经有了颜色。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-34c.jpg",
  "typeUrl": "img/arc-34c-type.jpg"
 },
 {
  "id": "ARC-34D",
  "t": "飞出监视器 · D",
  "action": "监看",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "视听表达",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "看着蝴蝶的两侧翅膀，一边是发光的线条，另一边已经有了颜色。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-34d.jpg",
  "typeUrl": "img/arc-34d-type.jpg"
 },
 {
  "id": "ARC-44A",
  "t": "点亮太阳 · A",
  "action": "布光",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "视听表达",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "他在棚灯边仰起头，金色日轮照亮了帽檐。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-44a.jpg",
  "typeUrl": "img/arc-44a-type.jpg"
 },
 {
  "id": "ARC-44B",
  "t": "点亮太阳 · B",
  "action": "布光",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "视听表达",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "他在棚灯边仰起头，金色日轮照亮了帽檐。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-44b.jpg",
  "typeUrl": "img/arc-44b-type.jpg"
 },
 {
  "id": "ARC-44D",
  "t": "点亮太阳 · D",
  "action": "布光",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "视听表达",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "他在棚灯边仰起头，金色日轮照亮了帽檐。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-44d.jpg",
  "typeUrl": "img/arc-44d-type.jpg"
 },
 {
  "id": "ARC-24A",
  "t": "造物镜头 · A",
  "action": "摄影",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "镜头设计",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "一头蓝鲸占满圆形镜片。低机位让人物和镜头一起压向前景。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-24a.jpg",
  "typeUrl": "img/arc-24a-type.jpg"
 },
 {
  "id": "ARC-24C",
  "t": "造物镜头 · C",
  "action": "摄影",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "镜头设计",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "一头蓝鲸占满圆形镜片。低机位让人物和镜头一起压向前景。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-24c.jpg",
  "typeUrl": "img/arc-24c-type.jpg"
 },
 {
  "id": "ARC-24D",
  "t": "造物镜头 · D",
  "action": "摄影",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "镜头设计",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "一头蓝鲸占满圆形镜片。低机位让人物和镜头一起压向前景。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-24d.jpg",
  "typeUrl": "img/arc-24d-type.jpg"
 },
 {
  "id": "ARC-15A",
  "t": "镜头里的龙 · A",
  "action": "特效",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "大动态",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "镜头里的红龙和镜头后的导演对视，两个视线在镜片边缘交汇。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-15a.jpg",
  "typeUrl": "img/arc-15a-type.jpg"
 },
 {
  "id": "ARC-15B",
  "t": "镜头里的龙 · B",
  "action": "特效",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "大动态",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "镜头里的红龙和镜头后的导演对视，两个视线在镜片边缘交汇。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-15b.jpg",
  "typeUrl": "img/arc-15b-type.jpg"
 },
 {
  "id": "ARC-15C",
  "t": "镜头里的龙 · C",
  "action": "特效",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "大动态",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "镜头里的红龙和镜头后的导演对视，两个视线在镜片边缘交汇。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-15c.jpg",
  "typeUrl": "img/arc-15c-type.jpg"
 },
 {
  "id": "ARC-15D",
  "t": "镜头里的龙 · D",
  "action": "特效",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "大动态",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "镜头里的红龙和镜头后的导演对视，两个视线在镜片边缘交汇。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-15d.jpg",
  "typeUrl": "img/arc-15d-type.jpg"
 },
 {
  "id": "ARC-35A",
  "t": "月亮机位 · A",
  "action": "置景",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "镜头设计",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "她在小片场里试摆月亮的位置，摄影机对准微缩的海面。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-35a.jpg",
  "typeUrl": "img/arc-35a-type.jpg"
 },
 {
  "id": "ARC-35B",
  "t": "月亮机位 · B",
  "action": "置景",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "镜头设计",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "她在小片场里试摆月亮的位置，摄影机对准微缩的海面。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-35b.jpg",
  "typeUrl": "img/arc-35b-type.jpg"
 },
 {
  "id": "ARC-35C",
  "t": "月亮机位 · C",
  "action": "置景",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "镜头设计",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "她在小片场里试摆月亮的位置，摄影机对准微缩的海面。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-35c.jpg",
  "typeUrl": "img/arc-35c-type.jpg"
 },
 {
  "id": "ARC-35D",
  "t": "月亮机位 · D",
  "action": "置景",
  "g": "生成片场 · 候选",
  "tags": [
   "导演思维",
   "镜头设计",
   "AIGC"
  ],
  "m": "Midjourney V9",
  "desc": "她在小片场里试摆月亮的位置，摄影机对准微缩的海面。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-35d.jpg",
  "typeUrl": "img/arc-35d-type.jpg"
 },
 {
  "id": "ARC-13A",
  "t": "喊停 · A",
  "action": "喊停",
  "g": "情绪特写 · 候选",
  "tags": [
   "导演思维",
   "细腻表演"
  ],
  "m": "Midjourney V9",
  "desc": "眼睛藏进黑影里，片场只能听见这一声停。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-13a.jpg",
  "typeUrl": "img/arc-13a-type.jpg"
 },
 {
  "id": "ARC-13B",
  "t": "喊停 · B",
  "action": "喊停",
  "g": "情绪特写 · 候选",
  "tags": [
   "导演思维",
   "细腻表演"
  ],
  "m": "Midjourney V9",
  "desc": "眼睛藏进黑影里，片场只能听见这一声停。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-13b.jpg",
  "typeUrl": "img/arc-13b-type.jpg"
 },
 {
  "id": "ARC-13C",
  "t": "喊停 · C",
  "action": "喊停",
  "g": "情绪特写 · 候选",
  "tags": [
   "导演思维",
   "细腻表演"
  ],
  "m": "Midjourney V9",
  "desc": "眼睛藏进黑影里，片场只能听见这一声停。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-13c.jpg",
  "typeUrl": "img/arc-13c-type.jpg"
 },
 {
  "id": "ARC-23A",
  "t": "散场之后 · A",
  "action": "回望",
  "g": "情绪特写 · 候选",
  "tags": [
   "导演思维",
   "镜头设计"
  ],
  "m": "Midjourney V9",
  "desc": "最后一道灯光落在空椅上。导演还没有离开。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-23a.jpg",
  "typeUrl": "img/arc-23a-type.jpg"
 },
 {
  "id": "ARC-23B",
  "t": "散场之后 · B",
  "action": "回望",
  "g": "情绪特写 · 候选",
  "tags": [
   "导演思维",
   "镜头设计"
  ],
  "m": "Midjourney V9",
  "desc": "最后一道灯光落在空椅上。导演还没有离开。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-23b.jpg",
  "typeUrl": "img/arc-23b-type.jpg"
 },
 {
  "id": "ARC-23C",
  "t": "散场之后 · C",
  "action": "回望",
  "g": "情绪特写 · 候选",
  "tags": [
   "导演思维",
   "镜头设计"
  ],
  "m": "Midjourney V9",
  "desc": "最后一道灯光落在空椅上。导演还没有离开。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-23c.jpg",
  "typeUrl": "img/arc-23c-type.jpg"
 },
 {
  "id": "ARC-33B",
  "t": "再留一秒 · B",
  "action": "监听",
  "g": "情绪特写 · 候选",
  "tags": [
   "导演思维",
   "细腻表演"
  ],
  "m": "Midjourney V9",
  "desc": "她看着镜头里的表演，让这一秒再长一点。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-33b.jpg",
  "typeUrl": "img/arc-33b-type.jpg"
 },
 {
  "id": "ARC-33C",
  "t": "再留一秒 · C",
  "action": "监听",
  "g": "情绪特写 · 候选",
  "tags": [
   "导演思维",
   "细腻表演"
  ],
  "m": "Midjourney V9",
  "desc": "她看着镜头里的表演，让这一秒再长一点。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-33c.jpg",
  "typeUrl": "img/arc-33c-type.jpg"
 },
 {
  "id": "ARC-33D",
  "t": "再留一秒 · D",
  "action": "监听",
  "g": "情绪特写 · 候选",
  "tags": [
   "导演思维",
   "细腻表演"
  ],
  "m": "Midjourney V9",
  "desc": "她看着镜头里的表演，让这一秒再长一点。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-33d.jpg",
  "typeUrl": "img/arc-33d-type.jpg"
 },
 {
  "id": "ARC-43A",
  "t": "开机前的呼吸 · A",
  "action": "开机",
  "g": "情绪特写 · 候选",
  "tags": [
   "导演思维",
   "细腻表演"
  ],
  "m": "Midjourney V9",
  "desc": "通话灯亮了。演员等着他发出开机口令。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-43a.jpg",
  "typeUrl": "img/arc-43a-type.jpg"
 },
 {
  "id": "ARC-43B",
  "t": "开机前的呼吸 · B",
  "action": "开机",
  "g": "情绪特写 · 候选",
  "tags": [
   "导演思维",
   "细腻表演"
  ],
  "m": "Midjourney V9",
  "desc": "通话灯亮了。演员等着他发出开机口令。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-43b.jpg",
  "typeUrl": "img/arc-43b-type.jpg"
 },
 {
  "id": "ARC-43C",
  "t": "开机前的呼吸 · C",
  "action": "开机",
  "g": "情绪特写 · 候选",
  "tags": [
   "导演思维",
   "细腻表演"
  ],
  "m": "Midjourney V9",
  "desc": "通话灯亮了。演员等着他发出开机口令。",
  "pick": false,
  "w": 1920,
  "h": 2560,
  "url": "img/arc-43c.jpg",
  "typeUrl": "img/arc-43c-type.jpg"
 }
];
frames.unshift(...arcShots);
