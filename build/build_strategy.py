# -*- coding: utf-8 -*-
import sys, json
sys.path.insert(0,'/app/.omega-out/deepcamp-analytics/build')
import common
ALL=json.load(open('/app/.omega-out/deepcamp-analytics/data/all.json'))
S=ALL['strategy']; F=ALL.get('freq',{})
D={'repost':S['repost'],'repostYear':S['repostYear'],'dayCompare':S['dayCompare'],
   'window':S['window'],'windowMedian':S['windowMedian'],'spill':S['spill'],'freq':F,'recruitMonth':ALL['analysis']['recruit_month']}

LEDE=('重发（深度重温、换题再推）是低成本策略，但它到底值不值、会不会拖累后续内容，一直没人算过。'
      '结论是：<b>单篇效率只有新写的 61%，但没有挤出效应</b>——重发后 7 天新发内容的打开率 1.90%，反而略高于当年基准 1.78%。'
      '真正的问题在节奏：<b>2026 年低频周占比从 4% 跳到 18%</b>。')

body=common.head('06-strategy.html','运营策略 · 深度训练营','Module 06 / Operating Strategy',
  '运营策略：重发与发稿节奏','重发 27 篇 ｜ 206 个完整周 ｜ 723 篇文章', LEDE)
body+='''
<div class="kpis" id="kpis"></div>

<section>
  <div class="sec-h"><h2>一、重发策略：单篇效率低，但没有副作用</h2><span class="tag">策略</span><span class="desc">27 篇重发 vs 696 篇新写</span></div>
  <div class="grid g2">
    <div class="card"><h3>重发 vs 新写：四项指标</h3><div class="hint">相对新写的倍数（1.0 = 持平）</div><div id="c-repost" class="chart"></div>
      <div class="note">篇均阅读只有新写的 61%、涨粉 60%、完读率 74%；<b>但打开率有 92%</b>——点开的人并不少，是点开后发现看过了。</div></div>
    <div class="card"><h3>同年度对比：重发从未赢过新写</h3><div class="hint">柱=篇均阅读，按年分组</div><div id="c-repyear" class="chart"></div>
      <div class="note">2023 年差距最小（999 vs 1,248）；<b>2026 年重发只有 158，是新写的 10%</b>——因为那年重发的是三年前的营销文。</div></div>
  </div>
  <div class="grid g2">
    <div class="card"><h3>重发前后 7 天：有没有挤出效应</h3><div class="hint">X=前 7 天日均阅读，Y=后 7 天日均，对角线为持平</div><div id="c-window" class="chart"></div>
      <div class="note">中位倍数 <b>0.95</b>，散点均匀分布在对角线两侧。<b>既没有挤出，也没有拉动</b>——重发不占主推位，只是"补位"。</div></div>
    <div class="card"><h3>重发后 7 天，新内容受影响吗</h3><div class="hint">点=每次重发后 7 天内新发内容的打开率，虚线=当年基准</div><div id="c-spill" class="chart"></div>
      <div class="note">均值 1.90% vs 基准 1.78%（<b>+0.11pp</b>）。26 个事件里 15 个高于基准。<b>"重发拉低后续点击率"这个担心不成立</b>。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>二、发稿节奏：停更与低频</h2><span class="tag">节奏</span><span class="desc">口径：一周 0 篇＝停更，只更 1 篇也计入低频</span></div>
  <div class="grid g2">
    <div class="card"><h3>206 周里，有多少周算停更</h3><div class="hint">纵轴＝周数</div><div id="c-freq" class="chart"></div>
      <div class="note">完全停更 <b>5 周</b>、只更 1 篇 <b>11 周</b>，合计 16 周（<b>8%</b>）；2-3 篇 111 周、4 篇以上 79 周。整体维持每周 2 篇以上。</div></div>
    <div class="card"><h3>停更之后，恢复的第一篇表现如何</h3><div class="hint">柱＝篇均阅读，线＝中位阅读</div><div id="c-rhythm" class="chart"></div>
      <div class="note">停更后首篇篇均 <b>1,190</b>，比常规周（1,363）低 13%、比高频周（1,396）低 15%，四类最低——<b>停更确实伤流量</b>。低频周那 12 篇反而最高（2,595），是"只发重磅稿"的选择效应，别当规律。</div></div>
  </div>
  <div class="grid g2">
    <div class="card"><h3>每年低频周的占比</h3><div class="hint">柱＝低频周占比，线＝低频周数</div><div id="c-lowyear" class="chart"></div>
      <div class="note">2023-2025 年低频周占比稳定在 4-6%，<b>2026 年升到 18%</b>（49 周里 9 周）。2026 年 10-11 月连续出现断更，是全年最需要警惕的信号。</div></div>
    <div class="card"><h3>招募期是不是流量抓手</h3><div class="hint">有招募内容 vs 无招募内容的月份，日均阅读</div><div id="c-recmonth" class="chart"></div>
      <div class="note">有招募类内容的月份（27 个）日均 1,049，没有的（21 个）日均 891，<b>高 18%</b>。招募不是消耗，它本身就在给账号制造回访理由——排期上可往流量低谷倾斜。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>三、策略建议</h2><span class="tag">结论</span><span class="desc">三条</span></div>
  <div class="concl" id="concl"></div>
</section>
'''
JS='''
const D=window.__DATA__, C=CT.C, fmt=CT.fmt, pct=CT.pct;
const R=D.repost;
document.getElementById('kpis').innerHTML=[
  {k:'重发内容',v:R.n+' 篇',n:'占 3.7%，深度重温 12 + 跨周重复 15'},
  {k:'重发篇均阅读',v:fmt(R.avg),n:'新写 '+fmt(R.newAvg)+'，只有 61%',warn:true},
  {k:'后续内容打开率',v:pct(D.spill.openAvg,2),n:'当年基准 '+pct(D.spill.baseAvg,2)+'，+0.11pp',hi:true},
  {k:'2026 低频周占比',v:'18%',n:'2023-2025 仅 4-6%',warn:true}
].map(function(o){return '<div class="kpi'+(o.hi?' hi':'')+(o.warn?' warn':'')+'"><div class="k">'+o.k+'</div><div class="v">'+o.v+'</div><div class="n">'+o.n+'</div></div>'}).join('');

(function(){
  const K=[{k:'篇均阅读',v:R.avg/R.newAvg},{k:'篇均涨粉',v:R.fans/R.newFans},
           {k:'完读率',v:R.comp/R.newComp},{k:'打开率',v:R.open/R.newOpen}];
  CT.mk('c-repost',{tooltip:{...CT.TT(),formatter:function(p){const d=K[p.dataIndex];return d.k+'：重发 '+(d.v*100).toFixed(0)+'% 的新写水平'}},
    grid:{left:56,right:40,top:22,bottom:30},
    xAxis:{type:'category',data:K.map(function(d){return d.k}),...CT.AX(),splitLine:{show:false}},
    yAxis:{type:'value',max:1.15,...CT.AX(),axisLabel:{formatter:function(v){return (v*100)+'%'},color:C.muted,fontSize:10}},
    series:[{type:'bar',data:K.map(function(d){return +d.v.toFixed(2)}),barWidth:'44%',
      itemStyle:{color:C.clay,borderRadius:[3,3,0,0]},
      label:{show:true,position:'top',fontSize:12,color:C.brown,formatter:function(p){return Math.round(p.value*100)+'%'}},
      markLine:{silent:true,symbol:'none',data:[{yAxis:1}],lineStyle:{color:C.olive,type:'dashed'},label:{formatter:'新写水平',fontSize:10,color:C.olive}}}]
  });
})();

(function(){
  const Y=D.repostYear;
  CT.mk('c-repyear',{tooltip:{trigger:'axis',...CT.TT()},legend:{top:0,textStyle:{color:C.muted,fontSize:11}},
    grid:{left:52,right:20,top:32,bottom:26},
    xAxis:{type:'category',data:Y.map(function(d){return d.y+'年'}),...CT.AX(),splitLine:{show:false}},
    yAxis:{type:'value',...CT.AX()},
    series:[
      {name:'重发',type:'bar',data:Y.map(function(d){return d.ra}),barWidth:'34%',itemStyle:{color:C.clay,borderRadius:[3,3,0,0]},
       label:{show:true,position:'top',fontSize:10,color:C.clay}},
      {name:'新写',type:'bar',data:Y.map(function(d){return d.na}),barWidth:'34%',itemStyle:{color:C.sage,borderRadius:[3,3,0,0]},
       label:{show:true,position:'top',fontSize:10,color:C.muted}}
    ]});
})();

(function(){
  const W=D.window;
  CT.mk('c-window',{tooltip:{...CT.TT(),formatter:function(p){return p.value[2]+'<br/>前 7 天 '+fmt(p.value[0])+'<br/>后 7 天 '+fmt(p.value[1])+'<br/>倍数 ×'+p.value[3]}},
    grid:{left:56,right:24,top:22,bottom:34},
    xAxis:{type:'value',name:'前 7 天日均',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
    yAxis:{type:'value',name:'后 7 天日均',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
    series:[{type:'scatter',symbolSize:8,itemStyle:{color:C.olive,opacity:.7},
      data:W.map(function(d){return [d.pre,d.post,d.d,d.r]}),
      markLine:{silent:true,symbol:'none',data:[[{coord:[0,0]},{coord:[3500,3500]}]],
        lineStyle:{color:C.muted,type:'dashed'},label:{show:false}}}]});
})();

(function(){
  const S=D.spill.items;
  CT.mk('c-spill',{tooltip:{trigger:'axis',...CT.TT(),formatter:function(p){const d=S[p[0].dataIndex];return d.d+' 重发后<br/>新内容打开率 '+pct(d.open,2)+'<br/>当年基准 '+pct(d.base,2)}},
    grid:{left:56,right:24,top:22,bottom:48},
    xAxis:{type:'category',data:S.map(function(d){return d.d.slice(2)}),...CT.AX(),splitLine:{show:false},
      axisLabel:{color:C.muted,fontSize:9,interval:2,rotate:40}},
    yAxis:{type:'value',axisLabel:{formatter:function(v){return (v*100).toFixed(1)+'%'},color:C.muted,fontSize:10},...CT.AX()},
    series:[
      {name:'后续打开率',type:'bar',data:S.map(function(d){return d.open}),barWidth:'54%',itemStyle:{color:C.olive,borderRadius:[2,2,0,0]}},
      {name:'当年基准',type:'line',data:S.map(function(d){return d.base}),symbol:'none',lineStyle:{color:C.clay,width:1.6,type:'dashed'}}
    ]});
})();

(function(){
  const K=D.freq.dist||[];
  CT.mk('c-freq',{tooltip:{trigger:'axis',axisPointer:{type:'shadow'},...CT.TT(),formatter:function(p){const d=K[p[0].dataIndex];return d.k+'：'+d.n+' 周（'+(d.n/D.freq.weeks*100).toFixed(1)+'%）'}},
    grid:{left:52,right:24,top:24,bottom:32},
    xAxis:{type:'category',data:K.map(function(d){return d.k}),...CT.AX(),splitLine:{show:false},axisLabel:{color:C.brown,fontSize:11,interval:0}},
    yAxis:{type:'value',...CT.AX()},
    series:[{type:'bar',data:K.map(function(d){return d.n}),barWidth:'46%',
      itemStyle:{color:function(p){return p.dataIndex<2?C.clay:C.olive},borderRadius:[3,3,0,0]},
      label:{show:true,position:'top',fontSize:12,color:C.brown,formatter:function(p){return p.value+' 周'}}}]});
})();

(function(){
  const K=D.freq.rhythm||[];
  CT.mk('c-rhythm',{tooltip:{trigger:'axis',...CT.TT(),formatter:function(p){const d=K[p[0].dataIndex];return d.k+'（'+d.n+' 篇）<br/>篇均 '+fmt(d.avg)+'<br/>中位 '+fmt(d.med)}},
    legend:{data:['篇均阅读','中位阅读'],top:0,textStyle:{color:C.muted,fontSize:11}},
    grid:{left:52,right:24,top:32,bottom:34},
    xAxis:{type:'category',data:K.map(function(d){return d.k}),...CT.AX(),splitLine:{show:false},axisLabel:{color:C.brown,fontSize:10.5,interval:0}},
    yAxis:{type:'value',...CT.AX()},
    series:[
      {name:'篇均阅读',type:'bar',data:K.map(function(d){return d.avg}),barWidth:'46%',
       itemStyle:{color:function(p){return p.dataIndex===0?C.clay:C.sage},borderRadius:[3,3,0,0]},
       label:{show:true,position:'top',fontSize:10.5,color:C.muted,formatter:function(p){return fmt(p.value)}}},
      {name:'中位阅读',type:'line',data:K.map(function(d){return d.med}),smooth:true,
       lineStyle:{width:2.2,color:C.olive},itemStyle:{color:C.olive},symbolSize:6}
    ]});
})();

(function(){
  const K=D.freq.yearlyLow||[];
  CT.mk('c-lowyear',{tooltip:{trigger:'axis',...CT.TT(),formatter:function(p){const d=K[p[0].dataIndex];return d.y+' 年<br/>有效周 '+d.total+'<br/>≤1 篇的周 '+d.low+'（'+(d.low/d.total*100).toFixed(0)+'%）'}},
    grid:{left:52,right:56,top:24,bottom:30},
    xAxis:{type:'category',data:K.map(function(d){return d.y+'年'}),...CT.AX(),splitLine:{show:false}},
    yAxis:[{type:'value',axisLabel:{formatter:'{value}%',color:C.muted,fontSize:10},...CT.AX()},
           {type:'value',...CT.AX(),splitLine:{show:false}}],
    series:[
      {name:'低频周占比',type:'bar',barWidth:'40%',data:K.map(function(d){return +(d.low/d.total*100).toFixed(1)}),
       itemStyle:{color:function(p){return p.dataIndex===3?C.clay:C.sage},borderRadius:[3,3,0,0]},
       label:{show:true,position:'top',fontSize:11,color:C.brown,formatter:'{c}%'}},
      {name:'≤1 篇周数',type:'line',yAxisIndex:1,data:K.map(function(d){return d.low}),
       lineStyle:{width:2,color:C.olive},itemStyle:{color:C.olive},symbolSize:6,label:{show:false}}
    ]});
})();

(function(){
  const items=[
    {i:'01',h:'重发可以继续做，但只当"补位"',p:'单篇效率只有新写的 61%，但打开率有 92%，说明读者并不排斥；同时没有挤出效应（前后 7 天中位 0.95）。所以它适合补内容空缺，不适合当主力产出。',e:'篇均 <b>862 vs 1,419</b> ｜ 前后 7 天中位 ×0.95'},
    {i:'02',h:'重发要"换内容"，不是"换标题"',p:'数据里发现 26 篇换题重发（标题不同、内容相似度 >0.9），典型如《南方周末压箱底…》→《5年现象级，我只服这阵容！》。这类重发完读率虽有 50%，但篇均只有 1,277，读者实际在"重复读同一篇"。',e:'同题重发 16 篇 + 换题重发 26 篇'},
    {i:'03',h:'2026 的节奏才是真问题',p:'低频周（≤1 篇）占比从 2023-2025 的 4-6% 跳到 2026 的 18%，且 10-11 月连续断更。停更后首篇篇均 1,190，比常规周低 13%——断更会真实伤流量。',e:'2026 低频周 <b>9/49 = 18%</b> ｜ 停更后首篇 1,190'}
  ];
  document.getElementById('concl').innerHTML=items.map(function(o){
    return '<div class="cc"><div class="idx">FINDING '+o.i+'</div><h4>'+o.h+'</h4><p>'+o.p+'</p><div class="ev">'+o.e+'</div></div>';
  }).join('');
})();

(function(){
  const M=D.recruitMonth;
  CT.mk('c-recmonth',{tooltip:{trigger:'axis',...CT.TT()},grid:{left:56,right:24,top:24,bottom:34},
    xAxis:{type:'category',data:['有招募内容（'+M.inN+' 个月）','无招募内容（'+M.outN+' 个月）'],...CT.AX(),splitLine:{show:false}},
    yAxis:{type:'value',name:'日均阅读',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
    series:[{type:'bar',data:[M.inAvg,M.outAvg],barWidth:'38%',
      itemStyle:{color:function(p){return p.dataIndex===0?C.olive:C.sage},borderRadius:[3,3,0,0]},
      label:{show:true,position:'top',fontSize:13,color:C.brown,formatter:function(p){return fmt(p.value)}}}]});
})();

'''
body+=common.foot(D,JS)
common.write('06-strategy.html',body)
