# -*- coding: utf-8 -*-
import sys, json
sys.path.insert(0,'/app/.omega-out/deepcamp-analytics/build')
import common

ALL = json.load(open('/app/.omega-out/deepcamp-analytics/data/all.json'))
D = {'kpi':ALL['base']['kpi'], 'length':ALL['length'], 'features':ALL['features'],
     'structures':ALL['structures'], 'words':ALL['words'], 'wordsLow':ALL['wordsLow'],
     'top':ALL['top'], 'dialog':ALL['analysis']['dialog'], 'suspense':ALL['analysis']['suspense']}

LEDE = ('723 个标题拆下来，真正稳定有效的只有一件事：<b>把"谁"和"什么事"写进标题</b>。'
        '「机构 + 人名 + 冒号」的结构篇均 <b>1,970</b>，是全站均值 1,397 的 <b>1.41 倍</b>；'
        '26-30 字比 16-20 字多拿 <b>36%</b> 阅读。反过来，省略号标题篇均只剩 721，约为均值的一半。'
        '需要提醒：这些是相关性，部分元素与栏目强绑定，文中标注了哪些经过分层检验。')

body = common.head('01-headlines.html','标题分析 · 深度训练营','Module 01 / Headline Analysis',
  '标题分析：什么标题带来流量','723 个标题 ｜ 2023-01 — 2026-12 ｜ 指标：篇均阅读、分享、涨粉、完读率', LEDE)

body += '''
<div class="kpis" id="kpis"></div>

<section>
  <div class="sec-h"><h2>一、长度与结构</h2><span class="tag">可直接照做</span><span class="desc">两个最稳的规律</span></div>
  <div class="grid g2">
    <div class="card"><h3>标题长度的影响</h3><div class="hint">柱=篇均阅读（左轴），线=完读率（右轴）</div><div id="c-len" class="chart"></div>
      <div class="note">26-30 字最优（1,545），比 16-20 字（1,135）高 <b>36%</b>。但完读率随长度单调下降（30 字以上只剩 26%）——<b>标题负责拉人进来，正文才决定读完</b>。</div></div>
    <div class="card"><h3>标题结构的效果排序</h3><div class="hint">柱=篇均阅读，线=篇均涨粉（右轴）</div><div id="c-struct" class="chart"></div>
      <div class="note">「机构+人名+冒号」97 篇，篇均 1,970、分享 165、涨粉 25.8，三项全面领先。它同时解决三件事：机构给可信度、人名给具体性、冒号后给信息增量。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>二、标题元素：加分项与减分项</h2><span class="tag">诊断</span><span class="desc">含 vs 不含的篇均阅读倍数</span></div>
  <div class="grid g2">
    <div class="card"><h3>元素效果倍数</h3><div class="hint">1.0 为基准线，绿色为加分项，陶土色为减分项</div><div id="c-feat" class="chart tall"></div>
      <div class="note">最高的「求职」有 1.86 倍，但只有 29 篇且由少数爆文驱动，<b>不宜当通用规律</b>。可靠性最高的是「职业身份词」：325 篇、1.47 倍，控制栏目后仍有明显差距。</div></div>
    <div class="card"><h3>悬念强度 vs 完读率</h3><div class="hint">按标题最"重"的标点归类，柱=篇均阅读，线=完读率</div><div id="c-sus" class="chart tall"></div>
      <div class="note">感叹号标题阅读最低（1,057）但完读率最高（42%）；陈述句最高（1,466）。<b>省略号是最差选择</b>：阅读 721、完读 38%。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>三、用词与句式疲劳</h2><span class="tag">文本</span><span class="desc">高流量 vs 低流量标题的用词差异</span></div>
  <div class="grid g2">
    <div class="card"><h3>用词差异</h3><div class="hint">上方为高流量组偏爱的词，下方为低流量组偏爱的词（出现篇数差）</div><div id="c-word" class="chart tall"></div>
      <div class="note">高流量标题密集出现"记者、笔记、新闻、学者、手记、复盘、调查"——都是<b>可被搜索的具体名词</b>；低流量集中在"解困、泛读、天天、招募、倒计时"，多为栏目名或活动词。</div></div>
    <div class="card"><h3>「对话」系列有没有疲劳</h3><div class="hint">怎么算：把 97 篇标题含「对话」的文章按发布时间排序，平均分成 4 段（每段约 24 篇），比较每段的篇均阅读</div><div id="c-dialog" class="chart tall"></div>
      <div class="note">四段的篇均阅读：885 → 1,796 → 1,639 → 1,689。第 1 段（最早 24 篇）偏低是起步期；后三段<b>稳定在 1,700 左右，没有越做越低</b>，说明「对话」这个形式还没被用尽。<br/>若后续段明显低于前段，才叫疲劳。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>四、高流量标题实例</h2><span class="tag">案例</span><span class="desc">四年阅读 TOP 20</span></div>
  <div class="card">
    <div class="tbl-wrap"><table id="t-top" class="dt"><thead></thead><tbody></tbody></table></div>
    <div class="note">TOP20 中 9 篇为人物对话与栏目稿，6 篇为社会议题与事件复盘，5 篇为招募或招聘类。完读率低于 15% 的用红色标注。</div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>五、直接可用的写法</h2><span class="tag">结论</span><span class="desc">四条</span></div>
  <div class="concl" id="concl"></div>
</section>
'''

JS = '''
const D=window.__DATA__, C=CT.C, fmt=CT.fmt, pct=CT.pct;
const kp=[
  {k:'全站篇均阅读', v:fmt(D.kpi.avgRead), n:'723 篇基准'},
  {k:'最优结构篇均', v:'1,970', n:'机构+人名+冒号，97 篇', hi:true},
  {k:'26-30 字最优', v:'1,545', n:'比 16-20 字高 36%', hi:true},
  {k:'省略号标题', v:'721', n:'仅均值的 52%', warn:true}
];
document.getElementById('kpis').innerHTML=kp.map(function(o){
  return '<div class="kpi'+(o.hi?' hi':'')+(o.warn?' warn':'')+'"><div class="k">'+o.k+'</div><div class="v">'+o.v+'</div><div class="n">'+o.n+'</div></div>';
}).join('');

const L=D.length;
CT.combo('c-len',{x:L.map(function(d){return d.label}),yName:'篇均阅读',y2Name:'完读率',y2Fmt:'{value}%',
  series:[
    {name:'篇均阅读',type:'bar',data:L.map(function(d){return d.avgRead}),barWidth:'48%',
     itemStyle:{color:C.sage,borderRadius:[3,3,0,0]},label:{show:true,position:'top',fontSize:10,color:C.muted}},
    {name:'完读率',type:'line',yAxisIndex:1,data:L.map(function(d){return +(d.comp*100).toFixed(1)}),smooth:true,
     lineStyle:{width:2.5,color:C.clay},itemStyle:{color:C.clay},symbolSize:6}
  ]});

const S=D.structures.slice().sort(function(a,b){return a.avgRead-b.avgRead});
CT.combo('c-struct',{x:S.map(function(d){return d.name}),left:104,yName:'',y2Name:'篇均涨粉',
  series:[
    {name:'篇均阅读',type:'bar',data:S.map(function(d){return d.avgRead}),barWidth:'46%',
     itemStyle:{color:C.olive,borderRadius:[3,3,0,0]},label:{show:true,position:'top',fontSize:10,color:C.muted}},
    {name:'篇均涨粉',type:'line',yAxisIndex:1,data:S.map(function(d){return d.avgFans}),smooth:true,
     lineStyle:{width:2.5,color:C.wheat},itemStyle:{color:C.clay},symbolSize:6}
  ]}).setOption({xAxis:{axisLabel:{color:C.brown,fontSize:10.5,interval:0,rotate:0,hideOverlap:true}}});

const F=D.features.slice().sort(function(a,b){return a.mult-b.mult});
CT.hbar('c-feat',{y:F.map(function(d){return d.name}),left:64,
  tip:function(p){const d=F[p.dataIndex];
    return '标题含「'+d.name+'」<br/>有：'+fmt(d.withAvg)+'（'+d.cnt+' 篇）<br/>无：'+fmt(d.withoutAvg)+'<br/>倍数：'+d.mult+'x';},
  series:[{type:'bar',data:F.map(function(d){return d.mult}),barWidth:'58%',
    itemStyle:{color:function(p){return F[p.dataIndex].mult>=1?C.olive:C.clay},borderRadius:[0,3,3,0]},
    label:{show:true,position:'right',fontSize:10.5,color:C.muted,formatter:'{c}x'},
    markLine:{silent:true,symbol:'none',data:[{xAxis:1}],lineStyle:{color:C.brown,type:'dashed',width:1},
      label:{formatter:'基准 1.0',fontSize:10,color:C.muted,position:'end'}}}]});

const SU=D.suspense;
CT.combo('c-sus',{x:SU.map(function(d){return d.type}),left:54,yName:'篇均阅读',y2Name:'完读率',y2Fmt:'{value}%',
  series:[
    {name:'篇均阅读',type:'bar',data:SU.map(function(d){return d.read}),barWidth:'46%',
     itemStyle:{color:C.sage,borderRadius:[3,3,0,0]},label:{show:true,position:'top',fontSize:10,color:C.muted}},
    {name:'完读率',type:'line',yAxisIndex:1,data:SU.map(function(d){return +(d.comp*100).toFixed(1)}),smooth:true,
     lineStyle:{width:2.5,color:C.clay},itemStyle:{color:C.clay},symbolSize:6}
  ]});

(function(){
  const hi=D.words, lo=D.wordsLow;
  const all=[].concat(hi.map(function(d){return {w:d.word,v:d.diff,t:'高'}}),
                      lo.map(function(d){return {w:d.word,v:-d.diff,t:'低'}})).sort(function(a,b){return b.v-a.v});
  CT.mk('c-word',{
    tooltip:CT.TT(),grid:{left:78,right:58,top:18,bottom:24},
    xAxis:{type:'value',min:-24,max:30,...CT.AX(),axisLabel:{formatter:function(v){return Math.abs(v)},color:C.muted,fontSize:10}},
    yAxis:{type:'category',data:all.map(function(d){return d.w}),...CT.AX(),splitLine:{show:false},axisLabel:{color:C.brown,fontSize:11}},
    series:[
      {name:'高流量更常用',type:'bar',stack:'w',barWidth:'62%',
       data:all.map(function(d){return d.v>0?d.v:null}),
       itemStyle:{color:C.olive,borderRadius:[0,3,3,0]},
       label:{show:true,position:'right',distance:6,fontSize:10.5,color:C.brown,
         formatter:function(p){return Math.abs(p.value)}}},
      {name:'低流量更常用',type:'bar',stack:'w',barWidth:'62%',
       data:all.map(function(d){return d.v<0?d.v:null}),
       itemStyle:{color:C.clay,borderRadius:[3,0,0,3]},
       label:{show:true,position:'left',distance:6,fontSize:10.5,color:C.brown,
         formatter:function(p){return Math.abs(p.value)}}}]
  });
})();

const DG=D.dialog;
CT.mk('c-dialog',{
  tooltip:{trigger:'axis',...CT.TT()},
  grid:{left:50,right:24,top:20,bottom:34},
  xAxis:{type:'category',data:DG.map(function(d){return '第'+d.seg+'段\\n'+d.label}),...CT.AX(),splitLine:{show:false}},
  yAxis:{type:'value',...CT.AX()},
  series:[{type:'bar',data:DG.map(function(d){return d.avg}),barWidth:'50%',
    itemStyle:{color:C.olive,borderRadius:[3,3,0,0]},
    label:{show:true,position:'top',fontSize:11,color:C.brown,formatter:'{c}'}}]
});

(function(){
  const cols=[{key:'date',label:'日期'},{key:'title',label:'标题'},{key:'column',label:'栏目',
      fmt:function(v){return '<span class="pill">'+v+'</span>'}},
    {key:'read',label:'阅读',num:true,fmt:function(v){return fmt(v)}},
    {key:'share',label:'分享',num:true},{key:'fans',label:'涨粉',num:true},
    {key:'comp',label:'完读率',num:true,fmt:function(v){
      if(v==null) return '—'; const t=(v*100).toFixed(1)+'%';
      return v<0.15?'<span class="pill bad">'+t+'</span>':t;}}];
  CT.table('#t-top',cols,D.top);
})();

(function(){
  const items=[
    {i:'01',h:'把"谁、做了什么、结果如何"压进 26-30 字',p:'这个长度区间篇均 1,545，是六个区间里最高。操作上就是：主体（机构或人名）+ 动作或冲突 + 一个具体结果或细节。别用"深度""全景""观察"这类抽象词占位。',e:'26-30 字 <b>1,545</b> ｜ 16-20 字 1,135（差 36%）'},
    {i:'02',h:'优先用「机构 + 人名 + 冒号」结构',p:'97 篇样本，篇均 1,970 阅读、165 分享、25.8 涨粉，三项全部领先。这个结构几乎不用改，只需换人名和冒号后的内容。',e:'机构+对话 <b>1,970</b> ｜ 纯对话 1,429 ｜ 方法论 1,142'},
    {i:'03',h:'标题里必须出现可被搜索的具体名词',p:'搜一搜四年从 4.7% 涨到 18.2%，读者有相当一部分路径是先搜后读。"记者、媒笔记、学者、复盘、调查"这些词既带来点击也带来搜索曝光；"解困、泛读、倒计时"只在小圈子里有效。',e:'职业身份词 325 篇，倍数 <b>1.47x</b>（全站最强且样本充足）'},
    {i:'04',h:'停用省略号，慎用感叹号',p:'省略号标题篇均 721，只有均值 52%；感叹号 1,057 也低于均值。两者都在用"情绪"替代"信息"。感叹号唯一的好处是完读率最高（42%），适合招募类，不适合拉新。',e:'省略号 <b>0.52x</b> ｜ 感叹号 0.76x（但完读 42%）'}
  ];
  document.getElementById('concl').innerHTML=items.map(function(o){
    return '<div class="cc"><div class="idx">FINDING '+o.i+'</div><h4>'+o.h+'</h4><p>'+o.p+'</p><div class="ev">'+o.e+'</div></div>';
  }).join('');
})();
'''

body += common.foot(D, JS)
common.write('01-headlines.html', body)
