# -*- coding: utf-8 -*-
import sys, json
sys.path.insert(0,'/app/.omega-out/deepcamp-analytics/build')
import common

ALL = json.load(open('/app/.omega-out/deepcamp-analytics/data/all.json'))
A = ALL['analysis']; B = ALL['base']
D = {'twoYear':A['two_stage_year'], 'twoMonth':A['two_stage_month'], 'twoCol':A['two_stage_col'],
     'hits':A['hit_window'],
     'channels':B['channels'], 'channelYears':B['channelYears'],
     'seo':B['seoMonthly'], 'friend':B['friendMonthly'], 'msg':B['msgMonthly']}

LEDE = ('把传播拆成两段看，问题立刻清楚：<b>愿意转发的人在变多</b>（打开后首次分享率 7.3%→9.4%，+29%），'
        '<b>但转发出去的传播力在腰斩</b>（每次分享带来的阅读 8.56→5.00，-42%）。'
        '这解释了为什么朋友圈渠道四年从 30.2% 掉到 12.5%。优化重点不是"求转发"，而是"转发后凭什么让人点进来"。')

body = common.head('03-distribution.html','传播分析 · 深度训练营','Module 03 / Distribution Analysis',
  '传播分析：两段论与爆文红利','723 篇 ｜ 传播字段仅 2023-01~2025-10（552 篇）｜ 渠道流量覆盖 1,444 天', LEDE)

body += '''
<div class="kpis" id="kpis"></div>

<section>
  <div class="sec-h"><h2>一、传播两段：从"愿不愿转"到"转了有没有人看"</h2><span class="tag">核心</span><span class="desc">2023-2025，552 篇</span></div>
  <div class="grid g2">
    <div class="card"><h3>首享率与放大系数的反向走势</h3><div class="hint">首享率 = 读完的人里点「分享」的比例（左轴，柱）；放大系数 = 每次分享平均带来多少阅读（右轴，线）</div><div id="c-two" class="chart"></div>
      <div class="note">2023 → 2025 年，<b>首享率 7.3% → 8.0% → 9.4%</b>，愿意转发的人在变多；但<b>放大系数 8.56 → 6.01 → 5.00</b>，每次转发带来的人越来越少。<br/>打个比方：100 个人读完，2023 年有 7 个人转发、每次带来 8.6 个阅读（≈60 人）；2025 年 9 个人转发、每次只带来 5 个（≈45 人）。<b>不是内容不被打动，是转出去以后没人点开。</b></div></div>
    <div class="card"><h3>回看率：读者会不会回来</h3><div class="hint">阅读次数 / 阅读人数，>1 表示有人重复阅读</div><div id="c-reread" class="chart"></div>
      <div class="note">虚线是 1.0 = 没人重复阅读的基准。全期 1.29，即平均每位读者读 1.29 次。2023 年 1.32 → 2024 年 1.25 → 2025 年 1.27，基本稳定。<b>回看率与分享率相关 0.33</b>，说明"值得回看"的内容更容易被转发。</div></div>
  </div>
  <div class="grid">
    <div class="card"><h3>各栏目的传播力象限</h3><div class="hint">X=首享率（愿不愿转），Y=放大系数（转后有没有人看），气泡=篇数</div><div id="c-quad" class="chart" style="height:380px"></div>
      <div class="note">右上角是"既愿意转、转了也有效"的栏目。左下角即使内容不错，传播也起不来——这类栏目更适合做搜索型或转化型内容，不该用传播指标考核。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>二、爆文红利窗口</h2><span class="tag">机会</span><span class="desc">TOP 10 爆文前后 7 天</span></div>
  <div class="grid g2">
    <div class="card"><h3>爆文前后 7 天日均阅读</h3><div class="hint">横向对比每篇爆文发布前 7 天与后 7 天的日均阅读</div><div id="c-hit" class="chart tall"></div>
      <div class="note">10 篇爆文中 9 篇带来明显流量抬升，中位 <b>2.67 倍</b>，最高 5.37 倍（《人民视频招聘新媒体运营编辑》，28,797 阅读）。唯一例外是《抓马扣叔》（0.59），因为发布前一周已有更高热度。</div></div>
    <div class="card"><h3>爆文清单</h3><div class="hint">前 7 天 / 后 7 天日均与倍数</div>
      <div class="tbl-wrap"><table id="t-hit" class="dt"><thead></thead><tbody></tbody></table></div>
      <div class="note">红利集中在"总量"而非"单篇"：爆文带来的阅读增量主要落在发布当天与次日，承接内容本身不会自动变好，需要在窗口期主动安排同类选题或系列续作。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>三、渠道结构迁移</h2><span class="tag">环境</span><span class="desc">四年，1,444 天</span></div>
  <div class="grid g2">
    <div class="card"><h3>各渠道阅读占比（按年）</h3><div class="hint">堆叠百分比</div><div id="c-ch" class="chart"></div>
      <div class="note">按年份看阅读量份额（顺序 2023 → 2024 → 2025 → 2026）：朋友圈 <b>30.2% → 23.6% → 18.8% → 12.5%</b>（四年少了 17.7 个百分点）；搜一搜 <b>4.7% → 7.8% → 17.4% → 18.2%</b>（份额翻了近 4 倍）；推荐 <b>12.9% → 19.8%</b>。<br/>意思是：2023 年每 10 次阅读有 3 次来自朋友转发，2026 年只剩 1 次——补上的是「读者主动搜索」和「系统推荐」。</div></div>
    <div class="card"><h3>朋友圈衰减 vs 搜一搜崛起</h3><div class="hint">月度阅读指数化（2023-01 = 100）</div><div id="c-cross" class="chart"></div>
      <div class="note">两条线在 2025 年一季度交叉。朋友圈从 13.5 万/年跌到 4.4 万/年（<b>-67%</b>），搜一搜从 2.1 万涨到 6.5 万（<b>+206%</b>）。这不是选题问题，是分发环境变化。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>四、这意味着什么</h2><span class="tag">结论</span><span class="desc">四条</span></div>
  <div class="concl" id="concl"></div>
</section>
'''

JS = '''
const D=window.__DATA__, C=CT.C, fmt=CT.fmt, pct=CT.pct;

const T=D.twoYear, last=T[T.length-1], first=T[0];
document.getElementById('kpis').innerHTML=[
  {k:'首享率（2025）',v:pct(last.firstShare),n:'读完点分享的比例；2023 年 '+pct(first.firstShare)+'，+29%',hi:true},
  {k:'放大系数（2025）',v:last.amplify.toFixed(2),n:'每次分享带来的阅读；2023 年 '+first.amplify.toFixed(2)+'，-42%',warn:true},
  {k:'回看率',v:last.reread.toFixed(2),n:'阅读次数 / 阅读人数'},
  {k:'爆文中位倍数',v:'2.67x',n:'发布后 7 天 vs 前 7 天'}
].map(function(o){
  return '<div class="kpi'+(o.hi?' hi':'')+(o.warn?' warn':'')+'"><div class="k">'+o.k+'</div><div class="v">'+o.v+'</div><div class="n">'+o.n+'</div></div>';
}).join('');

// 两段反向
CT.mk('c-two',{
  tooltip:{trigger:'axis',...CT.TT()},
  legend:{data:['首次分享率','每次分享带来阅读'],top:0,type:'scroll',itemGap:8,textStyle:{color:C.muted,fontSize:10}},
  grid:{left:52,right:56,top:34,bottom:26},
  xAxis:{type:'category',data:T.map(function(d){return d.year+'年'}),...CT.AX(),splitLine:{show:false}},
  yAxis:[{type:'value',axisLabel:{formatter:'{value}%',color:C.muted,fontSize:10},...CT.AX()},
         {type:'value',min:0,...CT.AX(),splitLine:{show:false}}],
  series:[
    {name:'首次分享率',type:'line',data:T.map(function(d){return +(d.firstShare*100).toFixed(1)}),smooth:true,
     lineStyle:{width:2.6,color:C.olive},itemStyle:{color:C.olive},symbolSize:8,
     label:{show:true,fontSize:11,color:C.olive,formatter:'{c}%'}},
    {name:'每次分享带来阅读',type:'line',yAxisIndex:1,data:T.map(function(d){return d.amplify}),smooth:true,
     lineStyle:{width:2.6,color:C.clay},itemStyle:{color:C.clay},symbolSize:8,
     label:{show:true,fontSize:11,color:C.clay,formatter:'{c}'}}
  ]
});

// 回看率
CT.mk('c-reread',{
  tooltip:{trigger:'axis',...CT.TT()},
  grid:{left:52,right:24,top:20,bottom:26},
  xAxis:{type:'category',data:T.map(function(d){return d.year+'年'}),...CT.AX(),splitLine:{show:false}},
  yAxis:{type:'value',min:1,max:1.45,...CT.AX()},
  series:[{type:'bar',data:T.map(function(d){return d.reread}),barWidth:'40%',
    itemStyle:{color:C.sage,borderRadius:[3,3,0,0]},
    label:{show:true,position:'top',fontSize:12,color:C.brown,formatter:'{c}'},
    markLine:{silent:true,symbol:'none',data:[{yAxis:1}],lineStyle:{color:C.muted,type:'dashed'},
      label:{show:false}}}]
});

// 栏目象限
(function(){
  const K=D.twoCol;
  CT.mk('c-quad',{
    tooltip:CT.TT(),grid:{left:60,right:40,top:30,bottom:44},
    xAxis:{type:'value',axisLabel:{formatter:function(v){return (v*100).toFixed(0)+'%'},color:C.muted,fontSize:10},...CT.AX()},
    yAxis:{type:'value',...CT.AX()},
    series:[{type:'scatter',data:K.map(function(d){return [d.firstShare,d.amplify,d.n,d.name]}),
      symbolSize:function(v){return Math.max(12,Math.sqrt(v[2])*7)},
      itemStyle:{color:C.olive,opacity:.55},
      label:{show:true,formatter:function(p){return p.value[3]},position:'top',fontSize:10.5,color:C.brown},
      labelLayout:{hideOverlap:true},
      markLine:{silent:true,symbol:'none',data:[{type:'average',valueIndex:0},{type:'average',valueIndex:1}],
        lineStyle:{color:C.muted,type:'dashed',width:1}}}]
  });
})();

// 爆文窗口（横向分组柱）
(function(){
  const H=D.hits.slice().reverse();
  CT.mk('c-hit',{
    tooltip:{trigger:'axis',axisPointer:{type:'shadow'},...CT.TT()},
    legend:{data:['前 7 天日均','后 7 天日均'],top:0,textStyle:{color:C.muted,fontSize:11}},
    grid:{left:150,right:60,top:32,bottom:24},
    xAxis:{type:'value',...CT.AX()},
    yAxis:{type:'category',data:H.map(function(d){return d.title.length>11?d.title.slice(0,11)+'…':d.title}),
      ...CT.AX(),splitLine:{show:false},axisLabel:{color:C.brown,fontSize:10.5}},
    series:[
      {name:'前 7 天日均',type:'bar',data:H.map(function(d){return d.pre}),barWidth:'38%',
       itemStyle:{color:C.wheat,borderRadius:[0,3,3,0]},
       label:{show:true,position:'insideRight',fontSize:9.5,color:'#5c5a48',formatter:function(p){return fmt(p.value)}}},
      {name:'后 7 天日均',type:'bar',data:H.map(function(d){return d.post}),barWidth:'38%',
       itemStyle:{color:C.olive,borderRadius:[0,3,3,0]},
       label:{show:true,position:'right',fontSize:10,color:C.olive,formatter:function(p){return '×'+H[p.dataIndex].ratio}}}
    ]
  });
})();

// 爆文表
CT.table('#t-hit',[
  {key:'date',label:'日期',fmt:function(v){return '<span style="color:#75735f">'+v+'</span>'}},
  {key:'title',label:'标题',fmt:function(v){return v.length>18?v.slice(0,18)+'…':v}},
  {key:'pre',label:'前7天',num:true,fmt:function(v){return fmt(v)}},
  {key:'post',label:'后7天',num:true,fmt:function(v){return fmt(v)}},
  {key:'ratio',label:'倍数',num:true,fmt:function(v){
    const c=v>=2?'ok':(v<1?'bad':'');
    return '<span class="pill '+c+'">×'+v+'</span>'}}
],D.hits);

// 渠道堆叠
(function(){
  const ys=D.channelYears, chs=D.channels.slice().sort(function(a,b){return b.total-a.total});
  const colors=[C.olive,C.clay,C.sage,C.wheat,'#b8a88a','#8a8f6a','#c9b79b','#6f7a45'];
  CT.mk('c-ch',{
    tooltip:{trigger:'axis',axisPointer:{type:'shadow'},...CT.TT(),
      formatter:function(p){return p.map(function(x){return x.marker+x.seriesName+'：'+x.value+'%'}).join('<br/>')}},
    legend:{top:0,textStyle:{color:C.muted,fontSize:10.5},itemWidth:10,itemHeight:10},
    grid:{left:48,right:20,top:46,bottom:26},
    xAxis:{type:'category',data:ys.map(function(v){return v+'年'}),...CT.AX(),splitLine:{show:false}},
    yAxis:{type:'value',axisLabel:{formatter:'{value}%',color:C.muted,fontSize:10},...CT.AX()},
    series:chs.map(function(d,i){
      return {name:d.name,type:'bar',stack:'t',barWidth:'46%',
        data:ys.map(function(yy){
          const tot=chs.reduce(function(s,x){return s+x[String(yy)]},0);
          return +(d[String(yy)]/tot*100).toFixed(2);
        }),
        itemStyle:{color:colors[i%colors.length]}};
    })
  });
})();

// 朋友圈 vs 搜一搜 指数
(function(){
  const F=D.friend, S=D.seo;
  const months=F.map(function(d){return d.m});
  const base=function(arr){
    const m={}; arr.forEach(function(d){m[d.m]=d.v});
    const first=m[months[0]]||1;
    return months.map(function(k){return m[k]?+(m[k]/first*100).toFixed(1):null});
  };
  CT.mk('c-cross',{
    tooltip:{trigger:'axis',...CT.TT()},
    legend:{data:['朋友圈','搜一搜'],top:0,textStyle:{color:C.muted,fontSize:11}},
    grid:{left:52,right:24,top:32,bottom:34},
    xAxis:{type:'category',data:months,...CT.AX(),splitLine:{show:false},
      axisLabel:{color:C.muted,fontSize:10,interval:8,hideOverlap:true}},
    yAxis:{type:'value',name:'指数（2023-01=100）',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
    series:[
      {name:'朋友圈',type:'line',data:base(F),smooth:true,showSymbol:false,lineStyle:{width:2.4,color:C.clay},itemStyle:{color:C.clay}},
      {name:'搜一搜',type:'line',data:base(S),smooth:true,showSymbol:false,lineStyle:{width:2.4,color:C.olive},itemStyle:{color:C.olive}}
    ]
  });
})();

(function(){
  const items=[
    {i:'01',h:'别再"求转发"，要解决"转出去没人点"',p:'首享率四年涨了 29%，说明内容本身能打动人；但每次分享带来的阅读从 8.56 掉到 5.00。问题出在分享卡片——标题在朋友圈里是被"陌生人"看到的，缺少上下文。建议给可转发内容单独做"卡片标题"：把结论前置，不依赖公众号语境。',e:'首享率 <b>7.3%→9.4%</b> ｜ 放大系数 8.56→5.00'},
    {i:'02',h:'爆文后 7 天是唯一确定的红利窗口',p:'10 篇爆文里 9 篇带来流量抬升，中位 2.67 倍，最高 5.37 倍。但红利体现在总量而非单篇：窗口期新发的稿子本身不会自动变好。所以应该用"承接型内容"（同类选题、系列续作、招募入口）接住这波人，而不是赌下一篇爆文。',e:'中位 <b>2.67x</b> ｜ 最高 5.37x（28,797 阅读）'},
    {i:'03',h:'渠道换血已成定局，标题策略要跟着改',p:'朋友圈 30.2%→12.5%，搜一搜 4.7%→18.2%，两条线在 2025Q1 交叉。搜索流量的读者是"带着问题来的"，标题里必须出现他能搜的词（人名、机构、事件、方法）。这是标题里"具体名词"权重上升的根本原因。',e:'朋友圈 <b>-67%</b> ｜ 搜一搜 +206%'},
    {i:'04',h:'用回看率识别"值得维护"的内容',p:'回看率 1.29，与分享率相关 0.33。回看率高的往往是方法论、复盘、人物深度稿——这类内容适合长期挂在菜单、做成合集、反复引用，而不是发完就沉。',e:'回看率 <b>1.29</b> ｜ 与分享率相关 0.33'}
  ];
  document.getElementById('concl').innerHTML=items.map(function(o){
    return '<div class="cc"><div class="idx">FINDING '+o.i+'</div><h4>'+o.h+'</h4><p>'+o.p+'</p><div class="ev">'+o.e+'</div></div>';
  }).join('');
})();
'''

body += common.foot(D, JS)
common.write('03-distribution.html', body)
