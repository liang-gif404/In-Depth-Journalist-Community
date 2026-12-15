# -*- coding: utf-8 -*-
import sys, json
sys.path.insert(0,'/app/.omega-out/deepcamp-analytics/build')
import common
ALL=json.load(open('/app/.omega-out/deepcamp-analytics/data/all.json'))
A=ALL['analysis']; B=ALL['base']
D={'seoYear':A['seo_year'],'seoTop':A['seo_top'],'seoTotal':A['seo_total'],'seoN':A['seo_n'],
   'seoMonthly':B['seoMonthly'],'channels':B['channels'],'channelYears':B['channelYears'],'kpi':B['kpi']}

LEDE=('搜一搜是这个号最被低估的资产：四年占比从 <b>4.7%</b> 涨到 <b>18.2%</b>，年阅读量 2.1 万 → 6.5 万（<b>+206%</b>）。'
      '更关键的是复利：近一年进入搜索来源榜单的 30 篇里，<b>2022 年和 2018 年的老文仍贡献了 929 次阅读</b>——写一次能用三年。')

body=common.head('04-longtail.html','长尾效应 · 深度训练营','Module 04 / Search Long-tail',
  '长尾效应：搜索带来的复利',
  '搜一搜流量 1,444 天 ｜ 搜索来源榜单 30 篇（2025-11~2026-12）｜ 全期文章 723 篇', LEDE)
body+='''
<div class="kpis" id="kpis"></div>

<section>
  <div class="sec-h"><h2>一、搜一搜：四年翻三倍的隐形渠道</h2><span class="tag">趋势</span><span class="desc">全期日级数据</span></div>
  <div class="grid g2">
    <div class="card"><h3>搜一搜月度阅读</h3><div class="hint">2023-01 — 2026-12，48 个月</div><div id="c-seom" class="chart"></div>
      <div class="note">2023 年月均约 1,800，2025 年起稳定在 5,000-7,000，量级翻了三倍以上。2026 年 12 月只有半个月数据，尾部回落属正常。</div></div>
    <div class="card"><h3>搜一搜在总流量中的占比</h3><div class="hint">各年度渠道占比变化</div><div id="c-seoshare" class="chart"></div>
      <div class="note">搜一搜占比 4.7% → 7.8% → 17.4% → 18.2%，同期朋友圈从 30.2% 掉到 12.5%。<b>分发逻辑从"社交裂变"切换到"搜索 + 算法"</b>。</div></div>
  </div>
  <div class="grid g2">
    <div class="card"><h3>搜索流量来自哪些年份的文章</h3><div class="hint">近一年进入搜索来源榜单的 30 篇，按发表年份汇总</div><div id="c-seoyear" class="chart"></div>
      <div class="note">2025 年文章贡献 3,687、2026 年 3,053，<b>2022 年与 2018 年的老文仍贡献 929</b>。搜索型内容有长尾复利，值得系统化维护，而不是发完即弃。</div></div>
    <div class="card"><h3>搜索带来阅读最多的文章</h3><div class="hint">近一年搜一搜渠道贡献 TOP 15</div><div id="c-seotop" class="chart"></div>
      <div class="note">上榜的不是爆文，而是带明确检索意图的稿子：「事件复盘」（ofo、恒大、康美药业）、「媒笔记」（三联夏杰艺、卫诗婕）、人物名（李思磐、曾鸣）。标题里有可被搜索的专有名词，是共同特征。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>二、长尾文章清单</h2><span class="tag">资产</span><span class="desc">可作为常青内容维护</span></div>
  <div class="card">
    <div class="tbl-wrap"><table id="t-seo" class="dt"><thead></thead><tbody></tbody></table></div>
    <div class="note">这些文章在近一年仍持续获得搜索流量，建议：① 挂到菜单「号内搜索」或合集；② 在新文中引用回链；③ 按同样结构补写同主题。</div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>三、可执行的三件事</h2><span class="tag">结论</span><span class="desc">三条</span></div>
  <div class="concl" id="concl"></div>
</section>
'''
JS='''
const D=window.__DATA__, C=CT.C, fmt=CT.fmt, pct=CT.pct;
document.getElementById('kpis').innerHTML=[
  {k:'搜一搜年阅读（2026）',v:'6.5 万',n:'2023 年 2.1 万，+206%',hi:true},
  {k:'搜索占比（2026）',v:'18.2%',n:'2023 年 4.7%',hi:true},
  {k:'老文仍带量',v:'929',n:'2022/2018 年文章，近一年'},
  {k:'搜索贡献榜首篇',v:'593',n:'十七期招募回顾（下）'}
].map(function(o){return '<div class="kpi'+(o.hi?' hi':'')+'"><div class="k">'+o.k+'</div><div class="v">'+o.v+'</div><div class="n">'+o.n+'</div></div>'}).join('');

(function(){
  const M=D.seoMonthly;
  CT.mk('c-seom',{tooltip:{trigger:'axis',...CT.TT()},grid:{left:52,right:20,top:22,bottom:34},
    xAxis:{type:'category',data:M.map(function(d){return d.m}),...CT.AX(),splitLine:{show:false},axisLabel:{color:C.muted,fontSize:10,interval:5}},
    yAxis:{type:'value',name:'阅读人数',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
    series:[{type:'bar',data:M.map(function(d){return d.v}),barWidth:'62%',itemStyle:{color:C.olive,borderRadius:[2,2,0,0]}}]});
})();

(function(){
  const ch=D.channels, ys=D.channelYears;
  const seo=ch.filter(function(x){return x.name==='搜一搜'})[0]||{};
  const fr=ch.filter(function(x){return x.name==='朋友圈'})[0]||{};
  const tot=ys.map(function(y){return ch.reduce(function(s,x){return s+(x[String(y)]||0)},0)});
  CT.mk('c-seoshare',{tooltip:{trigger:'axis',...CT.TT(),formatter:function(p){return p.map(function(x){return x.marker+x.seriesName+' '+x.value+'%'}).join('<br/>')}},
    legend:{top:0,textStyle:{color:C.muted,fontSize:11}},
    grid:{left:48,right:20,top:32,bottom:26},
    xAxis:{type:'category',data:ys.map(function(y){return y+'年'}),...CT.AX(),splitLine:{show:false}},
    yAxis:{type:'value',axisLabel:{formatter:'{value}%',color:C.muted,fontSize:10},...CT.AX()},
    series:[
      {name:'搜一搜占比',type:'line',smooth:true,data:ys.map(function(y,i){return +(seo[String(y)]/tot[i]*100).toFixed(1)}),
       lineStyle:{width:2.6,color:C.olive},itemStyle:{color:C.olive},symbolSize:7,label:{show:true,fontSize:10,color:C.olive,formatter:'{c}%'}},
      {name:'朋友圈占比',type:'line',smooth:true,data:ys.map(function(y,i){return +(fr[String(y)]/tot[i]*100).toFixed(1)}),
       lineStyle:{width:2.2,color:C.clay,type:'dashed'},itemStyle:{color:C.clay},symbolSize:6}
    ]});
})();

(function(){
  const Y=D.seoYear;
  CT.mk('c-seoyear',{tooltip:{trigger:'axis',...CT.TT()},grid:{left:52,right:56,top:22,bottom:28},
    xAxis:{type:'category',data:Y.map(function(d){return d.year+'年'}),...CT.AX(),splitLine:{show:false}},
    yAxis:{type:'value',name:'搜索阅读',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
    series:[{type:'bar',data:Y.map(function(d){return d.read}),barWidth:'46%',
      itemStyle:{color:function(p){return Y[p.dataIndex].year<'2024'?C.wheat:C.olive},borderRadius:[3,3,0,0]},
      label:{show:true,position:'top',fontSize:11,color:C.brown,formatter:function(p){return fmt(p.value)+'（'+Y[p.dataIndex].n+'篇）'}}}]});
})();

(function(){
  const K=D.seoTop.slice().reverse();
  CT.hbar('c-seotop',{y:K.map(function(d){return d.title.length>18?d.title.slice(0,18)+'…':d.title}),left:150,right:56,
    tip:function(p){const d=K[p.dataIndex];return d.title+'<br/>发表 '+d.date+'<br/>搜索阅读 '+fmt(d.read);},
    series:[{type:'bar',data:K.map(function(d){return d.read}),barWidth:'62%',
      itemStyle:{color:function(p){const y=K[p.dataIndex].date.slice(0,4);return y<'2024'?C.wheat:C.olive},borderRadius:[0,3,3,0]},
      label:{show:true,position:'right',fontSize:10.5,color:C.muted,formatter:function(p){return fmt(p.value)}}}]});
})();

CT.table('#t-seo',[
  {key:'date',label:'发表',fmt:function(v){return '<span style="color:#75735f">'+v+'</span>'}},
  {key:'title',label:'标题'},
  {key:'read',label:'搜索阅读',num:true,fmt:function(v){return fmt(v)}}
],D.seoTop);

(function(){
  const items=[
    {i:'01',h:'把搜索型选题单独立一条线',p:'上榜文章是「事件复盘」「媒笔记」和人物访谈，共同点是标题含可被检索的专有名词（ofo、恒大、康美药业、三联、李思磐）。这类内容不需要时效，写一次能带三年量。建议每季度固定 3-4 篇，命名规则统一为「机构/人物 + 事件/方法」。',e:'2022 年与 2018 年老文近一年仍贡献 <b>929</b> 阅读'},
    {i:'02',h:'老文不是沉没成本，是常青资产',p:'搜索流量来自 5 个年份的文章，其中 2022/2018 年两篇仍在带量。建议把搜索榜靠前的 15 篇挂进「号内搜索」或专题合集，并在新文中回链——这是零成本的流量复用。',e:'搜索榜单 30 篇，跨 2018/2022/2023/2025/2026 五个年份'},
    {i:'03',h:'标题里的可搜索名词，比形容词值钱',p:'搜索流量占比从 4.7% 到 18.2%，意味着读者越来越"带着问题来"。标题里写清机构名、人名、事件名，比写"深度""独家"更容易被搜到。',e:'搜一搜占比 <b>4.7%→18.2%</b>，同期朋友圈 30.2%→12.5%'}
  ];
  document.getElementById('concl').innerHTML=items.map(function(o){
    return '<div class="cc"><div class="idx">FINDING '+o.i+'</div><h4>'+o.h+'</h4><p>'+o.p+'</p><div class="ev">'+o.e+'</div></div>';
  }).join('');
})();
'''
body+=common.foot(D,JS)
common.write('04-longtail.html',body)
