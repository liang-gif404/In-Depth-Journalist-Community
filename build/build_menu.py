# -*- coding: utf-8 -*-
import sys, json
sys.path.insert(0,'/app/.omega-out/deepcamp-analytics/build')
import common
ALL=json.load(open('/app/.omega-out/deepcamp-analytics/data/all.json'))
A=ALL['analysis']; B=ALL['base']
D={'menu':A['menu'],'columns':ALL['columns'],'colYear':ALL['colYear'],'contrib':A['column_contrib'],'kpi':B['kpi']}

LEDE=('菜单是"找入口"的地方，不是"找内容"的地方：一级菜单「深度服务」下的「定期招募」一年被点 <b>428 次</b>，'
      '是全部二级菜单里最高的，占整个底部菜单点击的四成以上；而「深度精选」下的内容栏目（面面俱到 121、媒体手记 103、'
      '稿件复盘 72、媒笔记 72）加起来只有它的两倍出头。内容侧则是另一套逻辑——<b>栏目篇均最高的是对话学者（3,853/篇）</b>，'
      '但它的菜单入口只有 0 次（不在菜单里）。')

body=common.head('05-menu.html','栏目与菜单 · 深度训练营','Module 05 / Columns & Menu',
  '栏目与菜单：内容与入口的两套逻辑',
  '菜单全年 13 个二级菜单 ｜ 栏目 16 个 ｜ 723 篇文章', LEDE)
body+='''
<div class="kpis" id="kpis"></div>

<section>
  <div class="sec-h"><h2>一、菜单入口：用户来这个号做什么</h2><span class="tag">入口</span><span class="desc">全年菜单点击</span></div>
  <div class="grid g2">
    <div class="card"><h3>三个一级菜单的点击构成</h3><div class="hint">按一级菜单汇总点击次数</div><div id="c-lv1" class="chart"></div>
      <div class="note">「深度服务」（关于我们 186、定期招募 428、转载合作 43、号内搜索 30）合计 687 次，占全部菜单点击的 <b>54%</b>；「深度精选」（内容栏目）404 次占 32%；「深度活动」176 次占 14%。</div></div>
    <div class="card"><h3>二级菜单点击排行</h3><div class="hint">全年累计点击次数</div><div id="c-menu" class="chart tall"></div>
      <div class="note">「定期招募」428 次 / 328 人，是第二名「关于我们」的 2.3 倍，是内容菜单（面面俱到 121、媒体手记 103、稿件复盘 72、媒笔记 72）的 <b>3.5 倍以上</b>。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>二、栏目效率：内容端的排序完全不同</h2><span class="tag">内容</span><span class="desc">篇数 ≥5 的栏目</span></div>
  <div class="grid g2">
    <div class="card"><h3>栏目效率：阅读 vs 分享</h3><div class="hint">只保留篇数 ≥5 的栏目</div><div id="c-col" class="chart tall"></div>
      <div class="note">对话学者篇均 3,853（仅 10 篇，天花板最高）、社会观察 2,409（17 篇）、稿件复盘 2,237（20 篇）、面面俱到 2,001（28 篇）。媒笔记 67 篇篇均 1,688，是产量与效率最均衡的栏目。</div></div>
    <div class="card"><h3>栏目结构四年变迁</h3><div class="hint">单元格为该栏目当年篇均阅读</div><div id="c-heat" class="chart tall"></div>
      <div class="note">媒笔记、稿件复盘、面面俱到三个栏目在 2025-2026 站上 2,000 阅读，是近年效率提升的主要来源。</div></div>
  </div>
  <div class="grid">
    <div class="card"><h3>栏目投入产出帕累托</h3><div class="hint">柱=总阅读贡献，线=累计占比</div><div id="c-pareto" class="chart" style="height:340px"></div>
      <div class="note">「其他」类篇数最多、贡献最大，说明内容高度分散；在明确栏目中，对话学者、社会观察、稿件复盘是"少而精"，媒笔记篇数最多但单篇居中。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>三、入口与内容的两套逻辑</h2><span class="tag">对照</span><span class="desc">同一批名字，两种排名</span></div>
  <div class="card">
    <div class="tbl-wrap" style="max-height:none"><table id="t-cmp" class="dt"><thead></thead><tbody></tbody></table></div>
    <div class="note">菜单点击高≠内容效率高：<b>「定期招募」菜单 428 次，但招募类文章篇均只有 1,326</b>（低于全站 1,397）；反过来<b>对话学者篇均 3,853，却不在菜单里</b>（点击 0）。菜单承担的是"找入口"，内容栏目承担的是"被读到"。</div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>四、结论</h2><span class="tag">结论</span><span class="desc">三条</span></div>
  <div class="concl" id="concl"></div>
</section>
'''
JS='''
const D=window.__DATA__, C=CT.C, fmt=CT.fmt, pct=CT.pct;
const MENU=D.menu.filter(function(m){return m.clicks>0});
const lv1={}; MENU.forEach(function(m){lv1[m.lv1]=(lv1[m.lv1]||0)+m.clicks});
const total=Object.values(lv1).reduce(function(a,b){return a+b},0);
document.getElementById('kpis').innerHTML=[
  {k:'菜单总点击',v:fmt(total),n:'全年 13 个二级菜单'},
  {k:'「定期招募」点击',v:'428',n:'占全部菜单 '+Math.round(lv1['深度服务']/total*100)+'% 中的头部',hi:true},
  {k:'内容菜单合计',v:fmt(lv1['深度精选']||0),n:'占全部 '+Math.round((lv1['深度精选']||0)/total*100)+'%'},
  {k:'栏目最高篇均',v:'3,853',n:'对话学者，仅 10 篇'}
].map(function(o){return '<div class="kpi'+(o.hi?' hi':'')+'"><div class="k">'+o.k+'</div><div class="v">'+o.v+'</div><div class="n">'+o.n+'</div></div>'}).join('');

(function(){
  const K=Object.keys(lv1).map(function(k){return {k:k,v:lv1[k]}}).sort(function(a,b){return b.v-a.v});
  CT.mk('c-lv1',{tooltip:{trigger:'axis',axisPointer:{type:'shadow'},...CT.TT(),formatter:function(p){const d=K[p[0].dataIndex];return d.k+'：'+d.v+' 次（'+(d.v/total*100).toFixed(0)+'%）'}},
    grid:{left:80,right:64,top:24,bottom:26},
    xAxis:{type:'value',...CT.AX()},
    yAxis:{type:'category',data:K.map(function(d){return d.k}).reverse(),...CT.AX(),splitLine:{show:false},axisLabel:{color:C.brown,fontSize:12}},
    series:[{type:'bar',data:K.map(function(d){return d.v}).reverse(),barWidth:'46%',
      itemStyle:{color:function(p){const k=K[K.length-1-p.dataIndex].k;return k==='深度服务'?C.clay:(k==='深度精选'?C.olive:C.sage)},borderRadius:[0,3,3,0]},
      label:{show:true,position:'right',fontSize:11,color:C.brown,formatter:function(p){return p.value+' 次'}}}]});
})();

(function(){
  const M=MENU.slice().sort(function(a,b){return a.clicks-b.clicks});
  CT.hbar('c-menu',{y:M.map(function(d){return d.lv1+' / '+d.lv2}),left:150,right:70,
    tip:function(p){const d=M[p.dataIndex];return d.lv1+' / '+d.lv2+'<br/>点击 '+d.clicks+' 次<br/>人数 '+d.users;},
    series:[{type:'bar',data:M.map(function(d){return d.clicks}),barWidth:'58%',
      itemStyle:{color:function(p){return M[p.dataIndex].lv2==='定期招募'?C.clay:C.sage},borderRadius:[0,3,3,0]},
      label:{show:true,position:'right',fontSize:10.5,color:C.muted,formatter:function(p){return p.value+' 次 / '+M[p.dataIndex].users+' 人'}}}]});
})();

(function(){
  const K=D.columns.slice().sort(function(a,b){return a.avgRead-b.avgRead});
  CT.mk('c-col',{tooltip:{trigger:'axis',axisPointer:{type:'shadow'},...CT.TT(),
      formatter:function(p){const d=K[p[0].dataIndex];return d.name+'（'+d.cnt+' 篇）<br/>篇均阅读 '+fmt(d.avgRead)+'<br/>篇均分享 '+d.avgShare+'<br/>篇均涨粉 '+d.avgFans}},
    legend:{data:['篇均阅读','篇均分享'],top:0,textStyle:{color:C.muted,fontSize:11}},
    grid:{left:92,right:56,top:46,bottom:22},
    xAxis:[{type:'value',...CT.AX()},{type:'value',...CT.AX(),splitLine:{show:false},axisLabel:{show:false}}],
    yAxis:{type:'category',data:K.map(function(d){return d.name}),...CT.AX(),splitLine:{show:false},axisLabel:{color:C.brown,fontSize:11.5}},
    series:[
      {name:'篇均阅读',type:'bar',data:K.map(function(d){return d.avgRead}),barWidth:'44%',itemStyle:{color:C.olive,borderRadius:[0,3,3,0]}},
      {name:'篇均分享',type:'bar',xAxisIndex:1,data:K.map(function(d){return d.avgShare}),barWidth:'44%',itemStyle:{color:C.clay,borderRadius:[0,3,3,0]}}
    ]});
})();

(function(){
  const cols=D.colYear.filter(function(d){return (d.n2023+d.n2024+d.n2025+d.n2026)>=8});
  const years=['2023','2024','2025','2026'], data=[]; let mx=0;
  cols.forEach(function(d,i){years.forEach(function(y,j){const v=d[y]; if(v!=null){data.push([j,i,v]); if(v>mx)mx=v}})});
  CT.mk('c-heat',{tooltip:{...CT.TT(),formatter:function(p){const d=cols[p.value[1]];return d.name+' · '+years[p.value[0]]+'<br/>篇均阅读 '+fmt(p.value[2])+' ｜ 篇数 '+(d['n'+years[p.value[0]]]||0)}},
    grid:{left:96,right:24,top:26,bottom:52},
    xAxis:{type:'category',data:years.map(function(v){return v+'年'}),...CT.AX(),splitArea:{show:true},splitLine:{show:false}},
    yAxis:{type:'category',data:cols.map(function(d){return d.name}),...CT.AX(),splitArea:{show:true},splitLine:{show:false},axisLabel:{color:C.brown,fontSize:11.5}},
    visualMap:{min:0,max:mx,calculable:true,orient:'horizontal',left:'center',bottom:0,itemHeight:70,textStyle:{color:C.muted,fontSize:10},
      inRange:{color:['#f3f1e6','#d6c690','#9aa07a','#66702f','#3d3b2e']}},
    series:[{type:'heatmap',data:data,label:{show:true,fontSize:10,color:'#2f2e26',formatter:function(p){return fmt(p.value[2])}},itemStyle:{borderColor:'#fbfaf5',borderWidth:2}}]});
})();

(function(){
  const K=D.contrib.slice(0,10);
  CT.mk('c-pareto',{tooltip:{trigger:'axis',...CT.TT()},
    legend:{data:['总阅读贡献','累计占比'],top:0,textStyle:{color:C.muted,fontSize:11}},
    grid:{left:42,right:48,top:30,bottom:72},
    xAxis:{type:'category',data:K.map(function(d){return d.name}),...CT.AX(),splitLine:{show:false},axisLabel:{color:C.muted,fontSize:9.5,interval:0,rotate:90,lineHeight:11}},
    yAxis:[{type:'value',...CT.AX(),axisLabel:{color:C.muted,fontSize:10,hideOverlap:true,formatter:function(v){return v===0?'0':(v/10000)+'万'}}},
           {type:'value',name:'累计%',max:100,nameTextStyle:{color:C.muted,fontSize:10},...CT.AX(),splitLine:{show:false}}],
    series:[
      {name:'总阅读贡献',type:'bar',data:K.map(function(d){return d.total}),barWidth:'52%',itemStyle:{color:C.sage,borderRadius:[3,3,0,0]}},
      {name:'累计占比',type:'line',yAxisIndex:1,data:K.map(function(d){return d.cum}),smooth:true,lineStyle:{width:2.2,color:C.clay},itemStyle:{color:C.clay},symbolSize:5}
    ]});
})();

// 入口 vs 内容 对照表
(function(){
  const menuBy={}; MENU.forEach(function(m){menuBy[m.lv2]=m.clicks});
  const map=[['面面俱到','面面俱到'],['媒体手记','记者手记'],['稿件复盘','稿件复盘'],['媒笔记','媒笔记'],
             ['自媒体人','对话自媒体人'],['记者在灾害现场','记者在汛区'],['定期招募','招募']];
  const colBy={}; D.columns.forEach(function(c){colBy[c.name]=c});
  const rows=map.map(function(x){
    const c=colBy[x[1]]||{};
    const menuClick=menuBy[x[0]]!=null?menuBy[x[0]]:0;
    return {'menu':x[0],'click':menuClick,'col':x[1],'n':c.cnt||0,'avg':c.avgRead!=null?fmt(c.avgRead):'—',
      'gap':c.avgRead?Math.round(menuClick/ (c.cnt||1)):0};
  });
  CT.table('#t-cmp',[
    {key:'menu',label:'菜单（二级）'},
    {key:'click',label:'菜单点击',num:true,fmt:function(v){return fmt(v)}},
    {key:'col',label:'对应栏目'},
    {key:'n',label:'栏目篇数',num:true},
    {key:'avg',label:'栏目篇均阅读',num:true},
    {key:'gap',label:'点击/篇',num:true,fmt:function(v){return v?fmt(v):'—'}}
  ],rows);
})();

(function(){
  const items=[
    {i:'01',h:'菜单是「找入口」，不是「找内容」',p:'三个一级菜单里「深度服务」占 54%（687 次），其中「定期招募」一个就 428 次；「深度精选」下的内容栏目合计只有 404 次。用户点菜单的意图，找招募入口远多于找回看内容。',e:'定期招募 <b>428</b> 次 ｜ 内容菜单合计 404 次'},
    {i:'02',h:'入口热度和内容效率，是两张不同的榜',p:'「定期招募」菜单点击全国第一，但招募类文章篇均只有 1,326，低于全站 1,397；对话学者篇均 3,853（最高），却不在菜单里（点击 0）。两套逻辑不该用同一个指标考核。',e:'招募菜单 428 次 / 内容篇均 1,326 ｜ 对话学者 0 次 / 3,853'},
    {i:'03',h:'栏目该按效率配资源，而不是按菜单位置',p:'稿件复盘 2,237、面面俱到 2,001、社会观察 2,409 都在高效区间；媒笔记 67 篇 1,688 是产量与效率最均衡的。菜单里没有的栏目（社会观察、对话学者）恰恰篇均最高，可考虑补入口。',e:'篇均前三：对话学者 <b>3,853</b> / 社会观察 2,409 / 稿件复盘 2,237'}
  ];
  document.getElementById('concl').innerHTML=items.map(function(o){
    return '<div class="cc"><div class="idx">FINDING '+o.i+'</div><h4>'+o.h+'</h4><p>'+o.p+'</p><div class="ev">'+o.e+'</div></div>';
  }).join('');
})();
'''
body+=common.foot(D,JS)
common.write('05-menu.html',body)
