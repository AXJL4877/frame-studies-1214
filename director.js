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
