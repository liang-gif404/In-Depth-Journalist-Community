# -*- coding: utf-8 -*-
import sys, json
sys.path.insert(0,'/app/.omega-out/deepcamp-analytics/build')
import common

ALL = json.load(open('/app/.omega-out/deepcamp-analytics/data/all.json'))
A = ALL['analysis']
D = {'supply':A['supply'], 'supplyCorr':A['supply_corr'], 'weekday':A['weekday'],
     'series':A['series'], 'contrib':A['column_contrib'], 'columns':ALL['columns'],
     'themes':ALL['themes']}

LEDE = ('一个反直觉的结论：<b>多发并不会稀释单篇效果</b>。月发文量与篇均阅读的相关系数只有 <b>-0.12</b>，'
        '基本无关。真正影响效率的是<b>发什么、发在周几</b>——周日发布篇均 1,939，周四只有 1,044。'
        '系列层面是分化的：面面俱到稳步走高（1,038→2,468），稿件复盘走过一个深 V（3,763→894→2,310），'
        '对话学者则在近两年回落到 1,960。')

body = common.head('02-content-mix.html','内容供给与系列生命周期 · 深度训练营','Module 02 / Content Supply & Series Lifecycle',
  '内容供给与系列生命周期','723 篇文章 ｜ 46 个月 ｜ 指标：篇均阅读、产量、栏目贡献', LEDE)

body += '''
<section>
  <div class="sec-h"><h2>一、供给节奏：多发会不会稀释</h2><span class="tag">供给</span><span class="desc">月度视角</span></div>
  <div class="grid g2">
    <div class="card"><h3>月发文量 vs 篇均阅读</h3><div class="hint">每个点是一个月，相关系数 -0.12</div><div id="c-supply" class="chart"></div>
      <div class="note">点分布没有明显斜向（相关 -0.12）——<b>发文量与单篇效果基本无关</b>。这意味着排期可以按内容质量决定，不必担心"发多了没人看"。真正要控制的是选题质量，不是数量。</div></div>
    <div class="card"><h3>发布星期与效果</h3><div class="hint">柱=篇均阅读（左轴），线=发文篇数（右轴）</div><div id="c-week" class="chart"></div>
      <div class="note">周日篇均 1,939、周一 1,674 最强；周四 1,044、周二 1,158 明显偏弱。周三发文 164 篇但篇均只有 1,321，属于"投量不投效"。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>二、系列生命周期</h2><span class="tag">核心</span><span class="desc">按各系列发布顺序四等分</span></div>
  <div class="grid">
    <div class="card"><h3>五个系列的效率轨迹</h3><div class="hint">横轴为各系列按时间四等分后的段序，纵轴为段内篇均阅读</div><div id="c-series" class="chart" style="height:360px"></div>
      <div class="note">面面俱到四段持续走高（1,038→2,110→2,387→<b>2,468</b>），是最健康的系列；招募类也在稳步上升（1,012→1,506）。稿件复盘走了一个深 V：3,763 掉到 894，末段回到 2,310。对话学者基数最高，但近两年已从 6,093 回落到 1,960。媒笔记 67 篇在 1,280-2,010 间波动，属正常区间。</div></div>
  </div>
  <div class="grid">
    <div class="card"><h3>系列明细</h3><div class="hint">篇数、篇均阅读与各段数值</div>
      <div class="tbl-wrap" style="max-height:none"><table id="t-series" class="dt"><thead></thead><tbody></tbody></table></div>
    </div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>三、栏目投入产出</h2><span class="tag">配置</span><span class="desc">谁的贡献最大</span></div>
  <div class="grid g2">
    <div class="card"><h3>阅读贡献帕累托</h3><div class="hint">柱=总阅读贡献，线=累计占比</div><div id="c-pareto" class="chart tall"></div>
      <div class="note">「其他」类篇数最多、贡献最大，说明内容高度分散；在明确栏目中，对话学者、社会观察、稿件复盘是"少而精"，媒笔记篇数最多但单篇居中。</div></div>
    <div class="card"><h3>栏目效率：阅读 vs 分享</h3><div class="hint">只保留篇数 ≥5 的栏目</div><div id="c-col" class="chart tall"></div>
      <div class="note">对话学者篇均 3,853（仅 10 篇，但天花板最高）、社会观察 2,409（17 篇）、稿件复盘 2,237（20 篇）、面面俱到 2,001（28 篇）。媒笔记 67 篇篇均 1,688，是产量与效率最均衡的栏目。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>四、选题主题结构</h2><span class="tag">题目</span><span class="desc">六类主题的效率</span></div>
  <div class="grid">
    <div class="card"><h3>主题的篇数、阅读与完读率</h3><div class="hint">柱=篇均阅读，右侧标注篇数与完读率</div><div id="c-theme" class="chart" style="height:330px"></div>
      <div class="note">「记者/媒体人经验」182 篇篇均 1,829、「行业现象」79 篇 1,752，是两条主力线；「招募/活动」134 篇篇均最低（1,218）但完读率最高（46.3%）——它是转化型内容，不该用阅读量考核。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>五、供给建议</h2><span class="tag">结论</span><span class="desc">三条</span></div>
  <div class="concl" id="concl"></div>
</section>
'''

JS = '''
const D=window.__DATA__, C=CT.C, fmt=CT.fmt, pct=CT.pct;

// 供给散点
(function(){
  const pts=D.supply.filter(function(d){return d.n>0}).map(function(d){return [d.n,d.avg,d.m]});
  CT.mk('c-supply',{
    tooltip:CT.TT(),grid:{left:52,right:24,top:24,bottom:34},
    xAxis:{type:'value',name:'月发文篇数',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
    yAxis:{type:'value',name:'篇均阅读',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
    series:[{type:'scatter',data:pts,symbolSize:9,itemStyle:{color:C.olive,opacity:.62},
      markLine:{silent:true,symbol:'none',data:[{type:'average',valueIndex:1}],
        lineStyle:{color:C.clay,type:'dashed'},label:{formatter:'均值',fontSize:10,color:C.clay}}},
      {type:'scatter',data:[],markPoint:{data:[]}}]
  });
})();

// 星期
const W=D.weekday;
CT.combo('c-week',{x:W.map(function(d){return d.day}),yName:'篇均阅读',y2Name:'发文篇数',
  series:[
    {name:'篇均阅读',type:'bar',data:W.map(function(d){return d.avg}),barWidth:'46%',
     itemStyle:{color:C.sage,borderRadius:[3,3,0,0]},label:{show:true,position:'top',fontSize:10,color:C.muted}},
    {name:'发文篇数',type:'line',yAxisIndex:1,data:W.map(function(d){return d.n}),smooth:true,
     lineStyle:{width:2,color:C.clay},itemStyle:{color:C.clay},symbolSize:5}
  ]});

// 系列轨迹
(function(){
  const S=D.series, segs=['第 1 段','第 2 段','第 3 段','第 4 段'];
  const colors=[C.olive,C.clay,C.sage,C.wheat,C.brown];
  CT.mk('c-series',{
    tooltip:{trigger:'axis',...CT.TT()},
    legend:{top:0,textStyle:{color:C.muted,fontSize:11}},
    grid:{left:52,right:30,top:44,bottom:30},
    xAxis:{type:'category',data:segs,...CT.AX(),splitLine:{show:false}},
    yAxis:{type:'value',name:'篇均阅读',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
    series:S.map(function(s,i){
      return {name:s.name+'（'+s.total+'篇）',type:'line',smooth:true,symbolSize:7,
        data:segs.map(function(_,j){return s.traj[j]?s.traj[j].avg:null}),
        lineStyle:{width:2.2,color:colors[i%colors.length]},
        itemStyle:{color:colors[i%colors.length]},
        endLabel:{show:false},
        label:{show:false}};
    })
  });
})();

// 系列表
(function(){
  const rows=[];
  D.series.forEach(function(s){
    rows.push({name:s.name,n:s.total,avg:s.avg,
      s1:s.traj[0]?s.traj[0].avg:'—',s2:s.traj[1]?s.traj[1].avg:'—',
      s3:s.traj[2]?s.traj[2].avg:'—',s4:s.traj[3]?s.traj[3].avg:'—',
      trend:(function(){
        const a=s.traj[0]?s.traj[0].avg:0, b=s.traj[3]?s.traj[3].avg:0;
        if(!a||!b) return '—';
        const r=(b/a-1)*100;
        return '<span class="pill '+(r>=0?'ok':'bad')+'">'+(r>=0?'+':'')+r.toFixed(0)+'%</span>';
      })()});
  });
  CT.table('#t-series',[
    {key:'name',label:'系列'},{key:'n',label:'篇数',num:true},
    {key:'s1',label:'第1段',num:true},{key:'s2',label:'第2段',num:true},
    {key:'s3',label:'第3段',num:true},{key:'s4',label:'第4段',num:true},
    {key:'trend',label:'首末变化',num:true}
  ],rows);
})();

// 帕累托
(function(){
  const K=D.contrib.slice(0,10);
  CT.mk('c-pareto',{
    tooltip:{trigger:'axis',...CT.TT()},
    legend:{data:['总阅读贡献','累计占比'],top:0,textStyle:{color:C.muted,fontSize:11}},
    grid:{left:52,right:52,top:32,bottom:52},
    xAxis:{type:'category',data:K.map(function(d){return d.name}),...CT.AX(),splitLine:{show:false},
      axisLabel:{color:C.muted,fontSize:10,interval:0,rotate:32}},
    yAxis:[{type:'value',name:'阅读',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
           {type:'value',name:'累计%',max:100,nameTextStyle:{color:C.muted,fontSize:10},...CT.AX(),splitLine:{show:false}}],
    series:[
      {name:'总阅读贡献',type:'bar',data:K.map(function(d){return d.total}),barWidth:'52%',
       itemStyle:{color:C.sage,borderRadius:[3,3,0,0]}},
      {name:'累计占比',type:'line',yAxisIndex:1,data:K.map(function(d){return d.cum}),smooth:true,
       lineStyle:{width:2.2,color:C.clay},itemStyle:{color:C.clay},symbolSize:5}
    ]
  });
})();

// 栏目效率
(function(){
  const K=D.columns.slice().sort(function(a,b){return a.avgRead-b.avgRead});
  CT.mk('c-col',{
    tooltip:{trigger:'axis',axisPointer:{type:'shadow'},...CT.TT()},
    legend:{data:['篇均阅读','篇均分享'],top:0,textStyle:{color:C.muted,fontSize:11}},
    grid:{left:92,right:56,top:30,bottom:22},
    xAxis:[{type:'value',...CT.AX()},{type:'value',...CT.AX(),splitLine:{show:false}}],
    yAxis:{type:'category',data:K.map(function(d){return d.name}),...CT.AX(),splitLine:{show:false},
      axisLabel:{color:C.brown,fontSize:11.5}},
    series:[
      {name:'篇均阅读',type:'bar',data:K.map(function(d){return d.avgRead}),barWidth:'44%',
       itemStyle:{color:C.olive,borderRadius:[0,3,3,0]}},
      {name:'篇均分享',type:'bar',xAxisIndex:1,data:K.map(function(d){return d.avgShare}),barWidth:'44%',
       itemStyle:{color:C.clay,borderRadius:[0,3,3,0]}}
    ]
  });
})();

// 主题
(function(){
  const T=D.themes.slice().sort(function(a,b){return a.avgRead-b.avgRead});
  CT.hbar('c-theme',{y:T.map(function(d){return d.name}),left:112,right:110,
    tip:function(p){const d=T[p.dataIndex];
      return d.name+'<br/>篇数 '+d.cnt+' ｜ 篇均阅读 '+fmt(d.avgRead)+'<br/>篇均分享 '+d.avgShare+' ｜ 完读率 '+pct(d.comp);},
    series:[{type:'bar',data:T.map(function(d){return d.avgRead}),barWidth:'54%',
      itemStyle:{color:function(p){return T[p.dataIndex].name.indexOf('招募')>=0?C.clay:C.olive},borderRadius:[0,3,3,0]},
      label:{show:true,position:'right',fontSize:10.5,color:C.muted,
        formatter:function(p){const d=T[p.dataIndex];return fmt(d.avgRead)+' / '+d.cnt+'篇 / 完读'+Math.round(d.comp*100)+'%'}}}]});
})();

(function(){
  const items=[
    {i:'01',h:'产量不是问题，别用"少发保效果"当策略',p:'月发文量与篇均阅读相关系数 -0.12，散点看不出斜率。2023 年发 244 篇、篇均 1,242；2026 年发 140 篇、篇均 1,595——提升来自选题和标题的迭代，不是"发得少"。反过来，如果想恢复总阅读量，增产是可行的：单篇效率不会因此塌掉。',e:'相关系数 <b>-0.12</b> ｜ 244 篇篇均 1,242 → 140 篇篇均 1,595'},
    {i:'02',h:'重点稿排周日或周一，避开周四',p:'周日篇均 1,939、周一 1,674，是七天里最强；周四 1,044、周二 1,158 最弱，差近一倍。这是不需要成本的排期调整：把最强稿从周四挪到周日。',e:'周日 <b>1,939</b> ｜ 周一 1,674 ｜ 周四 1,044'},
    {i:'03',h:'面面俱到加码，对话学者需要复盘',p:'面面俱到 28 篇四段持续走高（1,038→2,468），是最健康的系列，可以再加投入。对话学者从 6,093 回落到 1,960，需要检查是访谈对象变弱还是提问方式重复。稿件复盘走过深 V，末段已回到 2,310，暂时不必停。',e:'面面俱到末段 <b>2,468</b> ｜ 对话学者 6,093→1,960'},
    {i:'04',h:'招募类内容单独考核，不要和内容线混在一起',p:'招募类 106 篇，篇均 1,326（低于全站 1,370），中位仅 724，但完读率 47.9% 全站最高。它承担转化而非传播，用阅读量考核会得出"招募内容失败"的错误结论。建议单独看：完读率、菜单点击、报名转化。',e:'招募类篇均 1,326 ｜ 完读率 <b>47.9%</b>（全站均值 32.5%）'}
  ];
  document.getElementById('concl').innerHTML=items.map(function(o){
    return '<div class="cc"><div class="idx">FINDING '+o.i+'</div><h4>'+o.h+'</h4><p>'+o.p+'</p><div class="ev">'+o.e+'</div></div>';
  }).join('');
})();
'''

body += common.foot(D, JS)
common.write('02-content-mix.html', body)
