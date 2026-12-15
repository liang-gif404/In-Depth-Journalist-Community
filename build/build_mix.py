# -*- coding: utf-8 -*-
import sys, json
sys.path.insert(0,'/app/.omega-out/deepcamp-analytics/build')
import common

ALL = json.load(open('/app/.omega-out/deepcamp-analytics/data/all.json'))
A = ALL['analysis']
D = {'supply':A['supply'], 'supplyCorr':A['supply_corr'], 'weekday':A['weekday'],
     'series':A['series'], 'contrib':A['column_contrib'], 'columns':ALL['columns'],
     'themes':ALL['themes'], 'freq':ALL['freq'], 'ft':ALL['fulltext'], 'recruit':A['recruit'],'kpi':ALL['base']['kpi']}

LEDE = ('一个反直觉的结论：<b>多发并不会稀释单篇效果</b>。月发文量与篇均阅读的相关系数只有 <b>-0.12</b>，'
        '基本无关。真正影响效率的是<b>发什么、发在周几</b>——周日发布篇均 1,939，周四只有 1,044。'
        '系列层面是分化的：面面俱到稳步走高（1,038→2,468），稿件复盘走过一个深 V（3,763→894→2,310），'
        '对话学者则在近两年回落到 1,960。')

body = common.head('02-content-mix.html','内容分析 · 深度训练营','Module 02 / Content Analysis',
  '内容分析：选题、栏目与正文','723 篇文章 ｜ 710 篇正文 ｜ 指标：篇均阅读、完读率、信息密度', LEDE)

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
  <div class="sec-h"><h2>三、选题主题结构</h2><span class="tag">题目</span><span class="desc">六类主题的效率</span></div>
  <div class="grid">
    <div class="card"><h3>主题的篇数、阅读与完读率</h3><div class="hint">柱=篇均阅读，右侧标注篇数与完读率</div><div id="c-theme" class="chart" style="height:330px"></div>
      <div class="note">「记者/媒体人经验」182 篇篇均 1,829、「行业现象」79 篇 1,752，是两条主力线；「招募/活动」134 篇篇均最低（1,218）但完读率最高（46.3%）——它是转化型内容，不该用阅读量考核。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>三之二、特写：招募类内容</h2><span class="tag">内容</span><span class="desc">106 篇招募/招生类文章</span></div>
  <div class="grid g2">
    <div class="card"><h3>招募类 vs 全站平均</h3><div class="hint">招募类 106 篇</div><div id="c-recruit2" class="chart"></div>
      <div class="note">篇均 1,326 略低于全站 1,397，中位 724 更低；但完读率 <b>47.9%</b> 远高于全站 32.5%。这是"转化型内容"——看的人少但看得认真，不该用阅读量考核。</div></div>
    <div class="card"><h3>招募类内容的特点</h3><div class="hint">与全站对比</div>
      <div style="padding:10px 4px;font-size:13px;line-height:1.9;color:#4b4a3c">
        <div>· 篇均阅读 <b>1,326</b>（全站 1,397，低 5%）</div>
        <div>· 中位阅读 <b>724</b>（全站 887，低 18%）——两极分化更明显</div>
        <div>· 完读率 <b>47.9%</b>（全站 32.5%，<b>高 15.4pp</b>）</div>
        <div>· 分享率 4.5%（全站 6.4%）——招募文不是用来转发的</div>
        <div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--line);font-size:12.5px;color:var(--muted)">
          结论：招募是「低阅读、高完读、低分享」的内容类型，考核它应该看完读和报名转化，而不是看阅读量。</div>
      </div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>四、正文：篇幅与信息密度</h2><span class="tag">正文</span><span class="desc">710 篇全文，中位 5,595 字</span></div>
  <div class="grid g2">
    <div class="card"><h3>什么在帮完读，什么在伤完读</h3><div class="hint">八个正文指标与完读率的相关系数</div><div id="c-corr" class="chart"></div>
      <div class="note">最强正向是<b>每千字数字个数（+0.48）</b>，最强负向是<b>字数（-0.51）</b>。平均段长、问号、第一人称也都在拉低完读率。</div></div>
    <div class="card"><h3>篇幅 vs 完读率</h3><div class="hint">柱=篇均阅读，线=完读率</div><div id="c-len2" class="chart"></div>
      <div class="note">&lt;2000 字完读 <b>52%</b>，10000 字以上 <b>25%</b>；但篇均阅读并不随字数增加（7000-10000 字最高 1,669）。<b>写长不加分，只减完读</b>。</div></div>
  </div>
  <div class="grid g2">
    <div class="card"><h3>信息密度分档</h3><div class="hint">每千字数字个数分档，柱=完读率，线=篇均阅读</div><div id="c-densband" class="chart"></div>
      <div class="note">密度 12+/千字完读 <b>47%</b>，1-3/千字只有 25%。短而实的内容（&lt;2000 字 &amp; 12+）完读率 54%，长而空（7k+ &amp; 1-3）只有 24%。</div></div>
    <div class="card"><h3>信息密度四年一直在降</h3><div class="hint">柱=中位数字密度，线=完读率</div><div id="c-densyear" class="chart"></div>
      <div class="note">中位密度 5.73 → 4.95 → 4.59 → <b>3.77</b>（每千字，-34%）；高密度（≥5）篇数占比 61% → <b>39%</b>。这解释了 2026 完读率下滑的一部分。</div></div>
  </div>
  <div class="grid">
    <div class="card"><h3>二维矩阵：篇幅 × 信息密度 → 完读率</h3><div class="hint">横轴=数字密度，纵轴=篇幅</div><div id="c-matrix" class="chart" style="height:330px"></div>
      <div class="note">左上角（长而空）最深 24%，右下角（短而实）最高 54%，<b>同样字数，有没有数据支撑差一倍</b>。</div></div>
  </div>
  <div class="grid g2">
    <div class="card"><h3>栏目：信息密度 vs 完读率</h3><div class="hint">X=中位数字密度，Y=完读率，气泡=篇数</div><div id="c-colscatter" class="chart"></div>
      <div class="note">结营（18.6/45%）、招募（6.97/48%）在右上；媒笔记（3.46/22%）、对话学者（2.96/22%）在左下。</div></div>
    <div class="card"><h3>开场方式</h3><div class="hint">按首段特征归类，柱=完读率，线=篇均阅读</div><div id="c-opener" class="chart"></div>
      <div class="note">数字/事实开场 304 篇完读 <b>37%</b>，引语开场 406 篇 <b>29%</b>——先用一个具体事实把人拉住，胜过先抛一句引语。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>五、正文：重复与用词</h2><span class="tag">文本</span><span class="desc">TF-IDF 相似度 + 分词</span></div>
  <div class="grid g2">
    <div class="card"><h3>有多少内容在重复</h3><div class="hint">每篇文章与"最像的一篇"的相似度分档</div><div id="c-dup" class="chart"></div>
      <div class="note"><b>33% 的文章</b>与另一篇相似度 &gt;0.6；&gt;0.8 的 67 篇。其中 &gt;0.9 的 42 篇里，<b>同题重发 16 篇、换题重发 26 篇</b>（标题不同、内容几乎一样）。</div></div>
    <div class="card"><h3>换题重发的典型例子</h3><div class="hint">相似度 &gt; 0.9 且标题不同</div>
      <div style="padding:10px 4px;font-size:13px;line-height:1.8;color:#4b4a3c">
        <div style="margin-bottom:8px"><b style="color:var(--clay)">同一篇内容，三个标题：</b></div>
        <div>· 《南方周末压箱底的非虚构写作秘笈都在这里了！》2024-12-03</div>
        <div>· 《5年现象级，我只服这阵容！》2024-12-26</div>
        <div>· 《10w+江湖在变天，他们依然顶流》2024-11-21</div>
        <div style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--line);font-size:12.5px;color:var(--muted)">
          换题重发 26 篇：篇均 1,277、中位 2,201 字，完读率 50%（短内容）。标题换了、内容没换，读者是重复读同一篇。</div>
      </div></div>
  </div>
  <div class="grid g2">
    <div class="card"><h3>正文高频词 TOP 20</h3><div class="hint">710 篇全文分词，已去噪</div><div id="c-words" class="chart"></div>
      <div class="note">采访、媒体、故事、社会、过程、信息、选题、面试——正文本体是"采访方法 + 行业经验"，不是社会评论。</div></div>
    <div class="card"><h3>用词兴衰：每万字出现次数</h3><div class="hint">2026 对比 2023，正值为上升</div><div id="c-wordshift" class="chart"></div>
      <div class="note"><b>AI +6.3</b>（0.3→6.6，22 倍）、写作 +4.2、行业 +3.6；律师 -2.2（几乎消失）、中国 -2.3、对话 -1.9。</div></div>
  </div>
  <div class="grid">
    <div class="card"><h3>原创标注率：2025 年起归零</h3><div class="hint">当年标注为「原创」的文章占比</div><div id="c-orig" class="chart" style="height:250px"></div>
      <div class="note">2023 年 81% → 2024 年 30% → 2025、2026 年 <b>0%</b>。这是后台标注习惯中断，不是内容属性变化——473 篇"未记录"不能当转载。</div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>六、供给建议</h2><span class="tag">结论</span><span class="desc">三条</span></div>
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


// ===== 正文分析 =====
const FT=D.ft;

// 相关性
(function(){
  const K=FT.corr.slice().sort(function(a,b){return a.r-b.r});
  CT.mk('c-corr',{tooltip:{...CT.TT(),formatter:function(p){const d=K[p.dataIndex];return d.k+'<br/>与完读率相关 '+d.r.toFixed(2)+'<br/>与阅读量相关 '+d.rRead.toFixed(2)}},
    grid:{left:78,right:52,top:18,bottom:26},
    xAxis:{type:'value',min:-0.6,max:0.6,...CT.AX()},
    yAxis:{type:'category',data:K.map(function(d){return d.k}),...CT.AX(),splitLine:{show:false},axisLabel:{color:C.brown,fontSize:11}},
    series:[{type:'bar',data:K.map(function(d){return d.r}),barWidth:'58%',
      itemStyle:{color:function(p){return K[p.dataIndex].r>=0?C.olive:C.clay},
        borderRadius:function(p){return K[p.dataIndex].r>=0?[0,3,3,0]:[3,0,0,3]}},
      label:{show:true,position:function(p){return K[p.dataIndex].r>=0?'right':'left'},fontSize:10.5,color:C.muted,
        formatter:function(p){return (p.value>0?'+':'')+p.value.toFixed(2)}},
      markLine:{silent:true,symbol:'none',data:[{xAxis:0}],lineStyle:{color:C.brown,width:1}}}]});
})();

// 篇幅 vs 完读
(function(){
  const L=FT.lengthDist;
  CT.combo('c-len2',{x:L.map(function(d){return d.k}),yName:'篇均阅读',y2Name:'完读率',y2Fmt:'{value}%',
    series:[
      {name:'篇均阅读',type:'bar',data:L.map(function(d){return d.avg}),barWidth:'46%',
       itemStyle:{color:C.sage,borderRadius:[3,3,0,0]},label:{show:true,position:'top',fontSize:10,color:C.muted,formatter:function(p){return fmt(p.value)}}},
      {name:'完读率',type:'line',yAxisIndex:1,data:L.map(function(d){return +(d.comp*100).toFixed(1)}),smooth:true,
       lineStyle:{width:2.6,color:C.clay},itemStyle:{color:C.clay},symbolSize:7,label:{show:true,fontSize:10,color:C.clay,formatter:'{c}%'}}
    ]});
})();

// 密度分档
(function(){
  const K=FT.densityBands;
  CT.combo('c-densband',{x:K.map(function(d){return d.k}),yName:'完读率',y2Name:'篇均阅读',y2Fmt:'{value}',
    series:[
      {name:'完读率',type:'bar',data:K.map(function(d){return +(d.comp*100).toFixed(1)}),barWidth:'46%',
       itemStyle:{color:C.olive,borderRadius:[3,3,0,0]},label:{show:true,position:'top',fontSize:11,color:C.brown,formatter:'{c}%'}},
      {name:'篇均阅读',type:'line',yAxisIndex:1,data:K.map(function(d){return d.avg}),smooth:true,
       lineStyle:{width:2,color:C.clay,type:'dashed'},itemStyle:{color:C.clay},symbolSize:5}
    ]});
})();

// 密度年度
(function(){
  const K=FT.densityYear;
  CT.mk('c-densyear',{tooltip:{trigger:'axis',...CT.TT()},legend:{top:0,textStyle:{color:C.muted,fontSize:11}},
    grid:{left:52,right:56,top:32,bottom:28},
    xAxis:{type:'category',data:K.map(function(d){return d.y+'年'}),...CT.AX(),splitLine:{show:false}},
    yAxis:[{type:'value',name:'密度',...CT.AX(),splitLine:{show:false}},
           {type:'value',name:'完读率',axisLabel:{formatter:'{value}%',color:C.muted,fontSize:10},...CT.AX(),splitLine:{show:false}}],
    series:[
      {name:'中位数字密度',type:'bar',data:K.map(function(d){return d.dens}),barWidth:'40%',
       itemStyle:{color:C.wheat,borderRadius:[3,3,0,0]},label:{show:true,position:'top',fontSize:11,color:C.brown,formatter:'{c}'}},
      {name:'完读率',type:'line',yAxisIndex:1,data:K.map(function(d){return +(d.comp*100).toFixed(1)}),smooth:true,
       lineStyle:{width:2.6,color:C.clay},itemStyle:{color:C.clay},symbolSize:7,label:{show:true,fontSize:10,color:C.clay,formatter:'{c}%'}}
    ]});
})();

// 二维矩阵
(function(){
  const M=FT.matrix, data=[]; let mx=0;
  M.rows.forEach(function(r,i){M.cols.forEach(function(c,j){const v=M.data[i][j];
    if(v!=null){data.push([j,i,v]); if(v>mx)mx=v;}})});
  CT.mk('c-matrix',{tooltip:{...CT.TT(),formatter:function(p){return '篇幅 '+M.rows[p.value[1]]+'<br/>密度 '+M.cols[p.value[0]]+'/千字<br/>完读率 '+(p.value[2]*100).toFixed(0)+'%'}},
    grid:{left:74,right:24,top:26,bottom:52},
    xAxis:{type:'category',data:M.cols,...CT.AX(),splitArea:{show:true},splitLine:{show:false}},
    yAxis:{type:'category',data:M.rows,...CT.AX(),splitArea:{show:true},splitLine:{show:false},axisLabel:{color:C.brown,fontSize:11}},
    visualMap:{min:0.2,max:0.55,calculable:true,orient:'horizontal',left:'center',bottom:0,itemHeight:70,
      textStyle:{color:C.muted,fontSize:10},inRange:{color:['#f3f1e6','#d6c690','#9aa07a','#66702f','#3d3b2e']}},
    series:[{type:'heatmap',data:data,label:{show:true,fontSize:11,color:'#2f2e26',formatter:function(p){return (p.value[2]*100).toFixed(0)+'%'}},
      itemStyle:{borderColor:'#fbfaf5',borderWidth:2}}]});
})();

// 栏目散点
(function(){
  const K=FT.colScatter;
  CT.mk('c-colscatter',{tooltip:{...CT.TT(),formatter:function(p){const d=K[p.value[3]];return d.k+'（'+d.n+' 篇）<br/>数字密度 '+d.dens+'<br/>完读率 '+(d.comp*100).toFixed(0)+'%<br/>中位字数 '+fmt(d.med)}},
    grid:{left:56,right:30,top:26,bottom:40},
    xAxis:{type:'value',name:'数字密度（每千字）',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
    yAxis:{type:'value',name:'完读率',axisLabel:{formatter:function(v){return (v*100).toFixed(0)+'%'},color:C.muted,fontSize:10},nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
    series:[{type:'scatter',data:K.map(function(d,i){return [d.dens,d.comp,d.n,i]}),
      symbolSize:function(v){return Math.max(10,Math.sqrt(v[2])*5)},
      itemStyle:{color:C.olive,opacity:.6},
      label:{show:true,formatter:function(p){return K[p.value[3]].k},position:'top',fontSize:10,color:C.brown}}]});
})();

// 开场
(function(){
  const K=FT.opener;
  CT.combo('c-opener',{x:K.map(function(d){return d.k}),yName:'完读率',y2Name:'篇均阅读',y2Fmt:'{value}',
    series:[
      {name:'完读率',type:'bar',data:K.map(function(d){return +(d.comp*100).toFixed(1)}),barWidth:'36%',
       itemStyle:{color:C.olive,borderRadius:[3,3,0,0]},label:{show:true,position:'top',fontSize:12,color:C.brown,formatter:'{c}%'}},
      {name:'篇均阅读',type:'line',yAxisIndex:1,data:K.map(function(d){return d.read}),smooth:true,
       lineStyle:{width:2,color:C.clay},itemStyle:{color:C.clay},symbolSize:6}
    ]});
})();

// 重复度
(function(){
  const K=FT.dup.bands;
  CT.mk('c-dup',{tooltip:{trigger:'axis',axisPointer:{type:'shadow'},...CT.TT(),formatter:function(p){const d=K[p[0].dataIndex];return '最大相似度 '+d.k+'<br/>'+d.n+' 篇（'+(d.n/FT.n*100).toFixed(0)+'%）'}},
    grid:{left:52,right:26,top:26,bottom:32},
    xAxis:{type:'category',data:K.map(function(d){return d.k}),...CT.AX(),splitLine:{show:false}},
    yAxis:{type:'value',...CT.AX()},
    series:[{type:'bar',data:K.map(function(d){return d.n}),barWidth:'46%',
      itemStyle:{color:function(p){return p.dataIndex>=2?C.clay:C.sage},borderRadius:[3,3,0,0]},
      label:{show:true,position:'top',fontSize:11,color:C.brown,formatter:function(p){return p.value+' 篇'}}}]});
})();

// 正文词频
(function(){
  const K=FT.wordTop.slice(0,20).reverse();
  CT.hbar('c-words',{y:K.map(function(d){return d.w}),left:66,right:60,
    tip:function(p){const d=K[p.dataIndex];return d.w+'：'+d.n+' 次'},
    series:[{type:'bar',data:K.map(function(d){return d.n}),barWidth:'60%',
      itemStyle:{color:C.olive,borderRadius:[0,3,3,0]},
      label:{show:true,position:'right',fontSize:10,color:C.muted,formatter:function(p){return fmt(p.value)}}}]});
})();

// 用词兴衰
(function(){
  const up=FT.wordShift.up, dn=FT.wordShift.down;
  const all=up.map(function(d){return {w:d.w,v:d.d,t:'up'}}).concat(dn.map(function(d){return {w:d.w,v:-d.d,t:'down'}}))
    .sort(function(a,b){return b.v-a.v});
  CT.mk('c-wordshift',{tooltip:{...CT.TT(),formatter:function(p){const d=all[p.dataIndex];return '「'+d.w+'」'+(d.t==='up'?'上升':'下降')+' '+Math.abs(d.v).toFixed(1)+' 次/万字'}},
    grid:{left:74,right:44,top:18,bottom:26},
    xAxis:{type:'value',...CT.AX(),axisLabel:{formatter:function(v){return Math.abs(v)},color:C.muted,fontSize:10}},
    yAxis:{type:'category',data:all.map(function(d){return d.w}),...CT.AX(),splitLine:{show:false},axisLabel:{color:C.brown,fontSize:11}},
    series:[{type:'bar',data:all.map(function(d){return d.v}),barWidth:'60%',
      itemStyle:{color:function(p){return all[p.dataIndex].v>0?C.olive:C.clay},
        borderRadius:function(p){return all[p.dataIndex].v>0?[0,3,3,0]:[3,0,0,3]}},
      label:{show:true,position:function(p){return all[p.dataIndex].v>0?'right':'left'},fontSize:10,color:C.muted,
        formatter:function(p){return Math.abs(p.value).toFixed(1)}}}]});
})();

// 原创标注率
(function(){
  const K=FT.origYear;
  CT.mk('c-orig',{tooltip:{trigger:'axis',...CT.TT(),formatter:function(p){const d=K[p[0].dataIndex];return d.y+' 年<br/>原创 '+p[0].value+'%<br/>当年 '+d.n+' 篇'}},
    grid:{left:52,right:30,top:22,bottom:30},
    xAxis:{type:'category',data:K.map(function(d){return d.y+'年'}),...CT.AX(),splitLine:{show:false}},
    yAxis:{type:'value',axisLabel:{formatter:'{value}%',color:C.muted,fontSize:10},...CT.AX()},
    series:[{type:'bar',data:K.map(function(d){return +(d.rate*100).toFixed(0)}),barWidth:'40%',
      itemStyle:{color:function(p){return K[p.dataIndex].rate>0?C.olive:C.clay},borderRadius:[3,3,0,0]},
      label:{show:true,position:'top',fontSize:12,color:C.brown,formatter:'{c}%'}}]});
})();


// 招募类 vs 全站
(function(){
  const R=D.recruit, K=D.kpi;
  CT.mk('c-recruit2',{tooltip:{trigger:'axis',...CT.TT()},
    legend:{data:['招募类','全站平均'],top:0,textStyle:{color:C.muted,fontSize:11}},
    grid:{left:56,right:56,top:34,bottom:48},
    xAxis:{type:'category',data:['篇均阅读','中位阅读','完读率(×100)','分享率(×1000)'],...CT.AX(),splitLine:{show:false},axisLabel:{color:C.brown,fontSize:10.5}},
    yAxis:[{type:'value',...CT.AX()},{type:'value',...CT.AX(),splitLine:{show:false}}],
    series:[
      {name:'招募类',type:'bar',barWidth:'34%',data:[R.avg,R.median,Math.round(R.comp*100),Math.round(R.shareRate*1000)],
       itemStyle:{color:C.clay,borderRadius:[3,3,0,0]},label:{show:true,position:'top',fontSize:10.5,color:C.clay}},
      {name:'全站平均',type:'bar',barWidth:'34%',data:[K.avgRead,K.medianRead,Math.round(K.avgComp*100),64],
       itemStyle:{color:C.sage,borderRadius:[3,3,0,0]},label:{show:true,position:'top',fontSize:10.5,color:C.muted}}
    ]});
})();

'''

body += common.foot(D, JS)
common.write('02-content-mix.html', body)
