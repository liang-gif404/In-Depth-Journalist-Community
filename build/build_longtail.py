# -*- coding: utf-8 -*-
import sys, json
sys.path.insert(0,'/app/.omega-out/deepcamp-analytics/build')
import common

ALL = json.load(open('/app/.omega-out/deepcamp-analytics/data/all.json'))
A = ALL['analysis']; B = ALL['base']
D = {'seoYear':A['seo_year'], 'seoTop':A['seo_top'], 'seoTotal':A['seo_total'], 'seoN':A['seo_n'],
     'recruit':A['recruit'], 'recruitMonth':A['recruit_month'], 'menu':A['menu'],
     'seoMonthly':B['seoMonthly'], 'kpi':B['kpi']}

LEDE = ('搜一搜是这个号最被低估的资产：四年从 <b>4.7%</b> 涨到 <b>18.2%</b>，年阅读量从 2.1 万涨到 6.5 万（<b>+206%</b>），'
        '而且 2018 年、2022 年的老文至今仍在带量。另一头，菜单"定期招募"一年被点 <b>428 次</b>，是内容菜单的 3.5 倍，'
        '但招募类文章篇均只有 1,326——<b>入口很强，承接很弱</b>。')

body = common.head('04-longtail-recruit.html','搜索长尾与招募链路 · 深度训练营','Module 04 / Search Long-tail & Recruiting Funnel',
  '搜索长尾与招募链路','搜一搜流量 1,444 天 ｜ 传播来源榜单 30 篇（2025-11~2026-12）｜ 招募类 106 篇 ｜ 菜单全年', LEDE)

body += '''
<div class="kpis" id="kpis"></div>

<section>
  <div class="sec-h"><h2>一、搜一搜：四年翻三倍的隐形渠道</h2><span class="tag">资产</span><span class="desc">全期日级数据</span></div>
  <div class="grid g2">
    <div class="card"><h3>搜一搜月度阅读</h3><div class="hint">2023-01 — 2026-12，48 个月</div><div id="c-seom" class="chart"></div>
      <div class="note">2023 年月均约 1,800，2025 年起稳定在 5,000-7,000，量级翻了 3 倍以上。2026 年 12 月只有半个月数据，尾部回落属正常。</div></div>
    <div class="card"><h3>搜索流量来自哪些年份的文章</h3><div class="hint">近一年进入搜索来源榜单的 30 篇，按发表年份汇总</div><div id="c-seoyear" class="chart"></div>
      <div class="note">2025 年文章贡献 3,687、2026 年 3,053，<b>2022 年与 2018 年的老文仍贡献 929</b>。说明搜索型内容有长尾复利，值得系统化维护，而不是发完即弃。</div></div>
  </div>
  <div class="grid">
    <div class="card"><h3>搜索带来阅读最多的文章</h3><div class="hint">近一年搜一搜渠道贡献 TOP 15</div><div id="c-seotop" class="chart" style="height:400px"></div>
      <div class="note">上榜的不是爆文，而是<b>带明确检索意图的稿子</b>：「事件复盘」（ofo、恒大、康美药业）、「媒笔记」（三联夏杰艺、卫诗婕）、人物名（李思磐、曾鸣）。标题里有可被搜索的专有名词，是共同特征。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>二、招募链路：入口强，承接弱</h2><span class="tag">转化</span><span class="desc">82 篇招募类内容 + 全年菜单</span></div>
  <div class="grid g2">
    <div class="card"><h3>菜单入口点击排行</h3><div class="hint">全年累计点击次数</div><div id="c-menu" class="chart tall"></div>
      <div class="note">「定期招募」428 次 / 328 人，是第二名「关于我们」的 2.3 倍，是内容菜单（面面俱到 121、媒体手记 103、稿件复盘 72、媒笔记 72）的 <b>3.5 倍以上</b>。用户来这个号，很大比例是来找入口的。</div></div>
    <div class="card"><h3>招募类内容 vs 全站平均</h3><div class="hint">82 篇招募类文章的阅读、完读率对比</div><div id="c-rec" class="chart tall"></div>
      <div class="note">招募类 106 篇，篇均 1,326，略低于全站 1,370；但完读率 <b>47.9%</b>，远高于全站 32.5%。这是典型的"转化型内容"——看的人少但看得认真，不该用阅读量考核。</div></div>
  </div>
  <div class="grid g2">
    <div class="card"><h3>招募期与非招募期的流量差</h3><div class="hint">按月日均阅读比较</div><div id="c-recmonth" class="chart"></div>
      <div class="note">有招募类内容的月份（27 个）日均 1,049，没有的月份（21 个）日均 891，<b>高 18%</b>。招募不是消耗，它本身就在拉流量。</div></div>
    <div class="card"><h3>断点在哪</h3><div class="hint">从内容到入口的三段</div>
      <div style="padding:10px 4px;font-size:13px;line-height:1.9;color:#4b4a3c">
        <div><b style="color:var(--olive)">第一段 内容</b>：招募类 106 篇，篇均 1,326，触达约 <b>14 万</b>阅读（全期累计）</div>
        <div style="margin:6px 0;color:var(--line)">↓</div>
        <div><b style="color:var(--olive)">第二段 入口</b>：菜单「定期招募」全年 <b>428</b> 次点击、328 人</div>
        <div style="margin:6px 0;color:var(--line)">↓</div>
        <div><b style="color:var(--clay)">第三段 报名</b>：<span style="color:var(--muted)">数据缺失，无法测算转化率</span></div>
        <div style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--line);font-size:12.5px;color:var(--muted)">
          断点在第三段。目前只能看到"有多少人点了菜单"，看不到"有多少人最终报名"。补齐报名数据后，才能判断是入口位置问题还是文案问题。</div>
      </div>
    </div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>三、长尾文章清单</h2><span class="tag">数据</span><span class="desc">可作为常青内容维护</span></div>
  <div class="card">
    <div class="tbl-wrap"><table id="t-seo" class="dt"><thead></thead><tbody></tbody></table></div>
    <div class="note">这些文章在近一年仍持续获得搜索流量，建议：① 挂到菜单「号内搜索」或合集；② 在新文中引用回链；③ 按同样结构补写同主题。</div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>四、可执行的三件事</h2><span class="tag">结论</span><span class="desc">三条</span></div>
  <div class="concl" id="concl"></div>
</section>
'''

JS = '''
const D=window.__DATA__, C=CT.C, fmt=CT.fmt, pct=CT.pct;

document.getElementById('kpis').innerHTML=[
  {k:'搜一搜年阅读（2026）',v:'6.5 万',n:'2023 年 2.1 万，+206%',hi:true},
  {k:'搜索贡献榜首篇',v:'593',n:'十七期招募回顾（下）'},
  {k:'菜单「定期招募」',v:'428',n:'全年点击，328 人',hi:true},
  {k:'招募类完读率',v:'47.9%',n:'全站 32.5%，转化型内容'}
].map(function(o){
  return '<div class="kpi'+(o.hi?' hi':'')+'"><div class="k">'+o.k+'</div><div class="v">'+o.v+'</div><div class="n">'+o.n+'</div></div>';
}).join('');

// 搜一搜月度
(function(){
  const M=D.seoMonthly;
  CT.mk('c-seom',{
    tooltip:{trigger:'axis',...CT.TT()},
    grid:{left:52,right:20,top:22,bottom:34},
    xAxis:{type:'category',data:M.map(function(d){return d.m}),...CT.AX(),splitLine:{show:false},
      axisLabel:{color:C.muted,fontSize:10,interval:5}},
    yAxis:{type:'value',name:'阅读人数',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
    series:[{type:'bar',data:M.map(function(d){return d.v}),barWidth:'62%',
      itemStyle:{color:C.olive,borderRadius:[2,2,0,0]}}]
  });
})();

// 年份
(function(){
  const Y=D.seoYear;
  CT.mk('c-seoyear',{
    tooltip:{trigger:'axis',...CT.TT()},
    grid:{left:52,right:56,top:22,bottom:28},
    xAxis:{type:'category',data:Y.map(function(d){return d.year+'年'}),...CT.AX(),splitLine:{show:false}},
    yAxis:{type:'value',name:'搜索阅读',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
    series:[{type:'bar',data:Y.map(function(d){return d.read}),barWidth:'46%',
      itemStyle:{color:function(p){return Y[p.dataIndex].year<'2024'?C.wheat:C.olive},borderRadius:[3,3,0,0]},
      label:{show:true,position:'top',fontSize:11,color:C.brown,formatter:function(p){return fmt(p.value)+'（'+Y[p.dataIndex].n+'篇）'}}}]
  });
})();

// 搜一搜 TOP
(function(){
  const K=D.seoTop.slice().reverse();
  CT.hbar('c-seotop',{y:K.map(function(d){return d.title.length>20?d.title.slice(0,20)+'…':d.title}),left:170,right:56,
    tip:function(p){const d=K[p.dataIndex];return d.title+'<br/>发表 '+d.date+'<br/>搜索阅读 '+fmt(d.read);},
    series:[{type:'bar',data:K.map(function(d){return d.read}),barWidth:'62%',
      itemStyle:{color:function(p){const y=K[p.dataIndex].date.slice(0,4);return y<'2024'?C.wheat:C.olive},borderRadius:[0,3,3,0]},
      label:{show:true,position:'right',fontSize:10.5,color:C.muted,formatter:function(p){return fmt(p.value)}}}]});
})();

// 菜单
(function(){
  const M=D.menu.filter(function(d){return d.clicks>0}).slice().sort(function(a,b){return a.clicks-b.clicks});
  CT.hbar('c-menu',{y:M.map(function(d){return d.lv2}),left:96,right:64,
    tip:function(p){const d=M[p.dataIndex];return d.lv1+' / '+d.lv2+'<br/>点击 '+d.clicks+' 次<br/>人数 '+d.users;},
    series:[{type:'bar',data:M.map(function(d){return d.clicks}),barWidth:'58%',
      itemStyle:{color:function(p){return M[p.dataIndex].lv2==='定期招募'?C.clay:C.sage},borderRadius:[0,3,3,0]},
      label:{show:true,position:'right',fontSize:10.5,color:C.muted,
        formatter:function(p){return p.value+' 次 / '+M[p.dataIndex].users+' 人'}}}]});
})();

// 招募 vs 全站
(function(){
  const R=D.recruit, K=D.kpi;
  CT.mk('c-rec',{
    tooltip:{trigger:'axis',...CT.TT()},
    legend:{data:['招募类','全站平均'],top:0,textStyle:{color:C.muted,fontSize:11}},
    grid:{left:56,right:56,top:34,bottom:46},
    xAxis:{type:'category',data:['篇均阅读','中位阅读','完读率(×100)','分享率(×1000)'],...CT.AX(),splitLine:{show:false},
      axisLabel:{color:C.brown,fontSize:10.5}},
    yAxis:[{type:'value',...CT.AX()},{type:'value',...CT.AX(),splitLine:{show:false}}],
    series:[
      {name:'招募类',type:'bar',barWidth:'34%',
       data:[R.avg, R.median, Math.round(R.comp*100), Math.round(R.shareRate*1000)],
       itemStyle:{color:C.clay,borderRadius:[3,3,0,0]},
       label:{show:true,position:'top',fontSize:10.5,color:C.clay}},
      {name:'全站平均',type:'bar',barWidth:'34%',
       data:[K.avgRead, K.medianRead, Math.round(K.avgComp*100), Math.round(0.065*1000)],
       itemStyle:{color:C.sage,borderRadius:[3,3,0,0]},
       label:{show:true,position:'top',fontSize:10.5,color:C.muted}}
    ]
  });
})();

// 招募月
(function(){
  const M=D.recruitMonth;
  CT.mk('c-recmonth',{
    tooltip:{trigger:'axis',...CT.TT()},
    grid:{left:56,right:24,top:24,bottom:30},
    xAxis:{type:'category',data:['有招募内容\\n('+M.inN+' 个月)','无招募内容\\n('+M.outN+' 个月)'],...CT.AX(),splitLine:{show:false}},
    yAxis:{type:'value',name:'日均阅读',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
    series:[{type:'bar',data:[M.inAvg,M.outAvg],barWidth:'38%',
      itemStyle:{color:function(p){return p.dataIndex===0?C.olive:C.sage},borderRadius:[3,3,0,0]},
      label:{show:true,position:'top',fontSize:13,color:C.brown,formatter:function(p){return fmt(p.value)}}}]
  });
})();

// 长尾表
CT.table('#t-seo',[
  {key:'date',label:'发表',fmt:function(v){return '<span style="color:#75735f">'+v+'</span>'}},
  {key:'title',label:'标题'},
  {key:'read',label:'搜索阅读',num:true,fmt:function(v){return fmt(v)}}
],D.seoTop);

(function(){
  const items=[
    {i:'01',h:'把搜索型选题单独立一条线',p:'上榜文章是「事件复盘」「媒笔记」和人物访谈，共同点是标题含可被检索的专有名词（ofo、恒大、康美药业、三联、李思磐）。这类内容不需要时效，写一次能带三年量。建议每季度固定 3-4 篇，命名规则统一为「机构/人物 + 事件/方法」。',e:'2022 年与 2018 年老文近一年仍贡献 <b>929</b> 阅读'},
    {i:'02',h:'招募内容改成"能转发的强内容"',p:'菜单入口 428 次点击说明需求真实存在，但招募类文章篇均 1,326，低于全站 1,370。问题是招募文写得像通知。可以借鉴"记者手记"的写法：让往期学员讲一个具体改变，把招募信息放在文末——既保住完读率（现在 47.9% 已经很高），又把阅读拉起来。',e:'招募类篇均 <b>1,326</b> ｜ 完读率 47.9%（全站最高）'},
    {i:'03',h:'优先补报名数据，把链路闭合',p:'现在能看到内容触达、能看到菜单点击，但看不到最终报名。三段里断在最后一段，无法判断"428 次点击"是多是少。补齐报名表数据后，才能算出转化率并做优化。',e:'已知：内容 106 篇 → 入口 428 次点击 → 报名 <b>数据缺失</b>'}
  ];
  document.getElementById('concl').innerHTML=items.map(function(o){
    return '<div class="cc"><div class="idx">FINDING '+o.i+'</div><h4>'+o.h+'</h4><p>'+o.p+'</p><div class="ev">'+o.e+'</div></div>';
  }).join('');
})();
'''

body += common.foot(D, JS)
common.write('04-longtail-recruit.html', body)
