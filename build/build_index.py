# -*- coding: utf-8 -*-
import sys, json
sys.path.insert(0,'/app/.omega-out/deepcamp-analytics/build')
import common

ALL = json.load(open('/app/.omega-out/deepcamp-analytics/data/all.json'))
D = {'base':{k:ALL['base'][k] for k in ['kpi','yearly','dist']}, 'articles':ALL['articles'], 'top1':ALL['top'][0]}

LEDE = ('四年共发文 <b>723</b> 篇、累计阅读 <b>101.1 万</b>，篇均 <b>1,397</b>，中位 <b>887</b>。'
        '发文量从 244 篇减到 140 篇，篇均阅读却从 1,242 一路涨到 <b>1,595</b>——内容本身在变好；'
        '但打开率从 2.18% 跌到 <b>1.32%</b>，2026 年完读率更跌到 <b>25%</b>。'
        '这份看板回答四件事：<span class="hl">标题怎么写</span>、<span class="hl">内容怎么配</span>、'
        '<span class="hl">传播卡在哪一段</span>、<span class="hl">搜索与招募怎么接</span>。')

body = common.head('index.html','深度训练营 · 内容运营分析','Content Operations Analytics',
  '深度训练营 · 内容运营分析','数据区间 <b>2023-01-01 — 2026-12-14</b> ｜ 文章 <b>723 篇</b>（含 710 篇正文）｜ 流量 <b>1,444 天 × 8 渠道</b> ｜ 数据快照',
  LEDE)

body += '''
<div class="kpis" id="kpis"></div>

<section>
  <div class="sec-h"><h2>一、内容大盘</h2><span class="tag">总览</span><span class="desc">四年发了多少、每篇效果如何</span></div>
  <div class="grid g2">
    <div class="card"><h3>发文量与篇均阅读</h3><div class="hint">柱=发文篇数（左轴），线=篇均阅读（右轴）</div><div id="c-year" class="chart"></div>
      <div class="note">2023→2026 是"减产提效"：篇数 244→169→170→140，篇均 1,242→1,360→<b>1,494</b>→<b>1,595</b>，四年逐步走高。</div></div>
    <div class="card"><h3>单篇阅读量分布</h3><div class="hint">723 篇按阅读人数分档</div><div id="c-dist" class="chart"></div>
      <div class="note">中位阅读 887，一半文章不足 900；P90 为 2,700。头部极少数爆文拉高了均值，做决策看中位数更可靠。</div></div>
  </div>
  <div class="grid">
    <div class="card"><h3>年度全景表</h3><div class="hint">一年一行，横向看"产量—效果"的组合变化</div><div class="tbl-wrap"><table id="t-year" class="dt"><thead></thead><tbody></tbody></table></div>
      <div class="note">四年对比：篇数 244→140（−43%），篇均 1,242→1,595（+28%），但打开率 2.18%→1.32%（−40%）、完读率 34.4%→25.0%（−9.4pp）、分享率 6.51%→6.36%。<b>单篇阅读变好看，是粉丝基数翻倍而篇数减半的结果；被打开和被读完的概率其实都在下降。</b></div></div>
  </div>
</section>

<section>
  <div class="sec-h"><h2>二、四个分析模块</h2><span class="tag">深入</span><span class="desc">点击进入</span></div>
  <div class="mods">
    <a class="mod" href="01-content.html">
      <div class="num">MODULE 01</div><h3>内容分析</h3>
      <p>选题结构、标题写法、正文篇幅与信息密度——从"写什么"到"怎么写"。</p>
      <div class="k">每千字数字与完读率相关 +0.48，字数 −0.51</div><span class="arrow">→</span>
    </a>
    <a class="mod" href="02-distribution.html">
      <div class="num">MODULE 02</div><h3>传播分析</h3>
      <p>渠道结构、传播两段论、爆文窗口、搜索长尾与站内入口。</p>
      <div class="k">朋友圈 −67%、搜一搜 +206%，放大系数 −42%</div><span class="arrow">→</span>
    </a>
    <a class="mod" href="03-users.html">
      <div class="num">MODULE 03</div><h3>用户分析</h3>
      <p>读者画像、常读用户、粉丝增减与互动强度。</p>
      <div class="k">常读比例 9.44% → 7.22%，两年掉 2.2pp</div><span class="arrow">→</span>
    </a>
    <a class="mod" href="04-strategy.html">
      <div class="num">MODULE 04</div><h3>运营策略</h3>
      <p>发稿节奏、停更代价、重发效果，以及栏目与菜单的资源配置。</p>
      <div class="k">3-4 篇/周最划算；2026 年低频周升到 18%</div><span class="arrow">→</span>
    </a>
  </div>
</section>

<section>
  <div class="sec-h"><h2>三、文章全量明细</h2><span class="tag">数据</span><span class="desc">723 篇，可搜索、排序、导出</span></div>
  <div class="card">
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:6px 0 10px">
      <input type="search" id="q" placeholder="搜索标题或栏目…"
        style="border:1px solid var(--line);background:#fff;border-radius:4px;padding:7px 10px;font-size:13px;width:240px;outline:none;color:var(--ink)">
      <button id="prev" style="background:var(--card);border:1px solid var(--line);border-radius:4px;padding:6px 12px;font-size:12.5px;cursor:pointer">上一页</button>
      <span id="pgi" style="font-size:12px;color:var(--muted)"></span>
      <button id="next" style="background:var(--card);border:1px solid var(--line);border-radius:4px;padding:6px 12px;font-size:12.5px;cursor:pointer">下一页</button>
      <select id="colsel" style="border:1px solid var(--line);background:#fff;border-radius:4px;padding:7px 10px;font-size:13px;color:var(--ink);outline:none"></select>
      <button id="csv" style="background:var(--card);border:1px solid var(--line);border-radius:4px;padding:6px 12px;font-size:12.5px;cursor:pointer">导出 CSV</button>
      <span style="font-size:12px;color:var(--muted)">点表头切换排序（升序 / 降序）</span>
    </div>
    <div class="tbl-wrap"><table id="t-all" class="dt"><thead></thead><tbody></tbody></table></div>
    <div class="note">完读率为空的行显示"—"（个别旧导出缺该字段）。阅读低于 500 或完读率低于 15% 的行用红色标记。</div>
  </div>
</section>
'''

JS = '''
const D = window.__DATA__, C = CT.C, fmt = CT.fmt;
const kp = [
  {k:'文章总数', v:fmt(D.base.kpi.articles), n:'2023-01 ~ 2026-12（去重）'},
  {k:'累计阅读', v:fmt(D.base.kpi.totalRead), n:'全期篇均 '+fmt(D.base.kpi.avgRead), hi:true},
  {k:'中位阅读', v:fmt(D.base.kpi.medianRead), n:'一半文章低于此值'},
  {k:'阅读 P90', v:fmt(D.base.kpi.p90), n:'前 10% 门槛'},
  {k:'累计涨粉', v:fmt(D.base.kpi.totalFans), n:'阅读后关注合计'},
  {k:'单篇最高', v:fmt(D.base.kpi.maxRead), n:D.top1.date.slice(0,7)+' · '+D.top1.title.slice(0,7)+'…'}
];
document.getElementById('kpis').innerHTML = kp.map(function(o){
  return '<div class="kpi'+(o.hi?' hi':'')+'"><div class="k">'+o.k+'</div><div class="v">'+o.v+'</div><div class="n">'+o.n+'</div></div>';
}).join('');

const y = D.base.yearly;
CT.mk('c-year', {
  tooltip:{trigger:'axis', ...CT.TT()},
  legend:{data:['发文篇数','篇均阅读'], top:0, textStyle:{color:C.muted,fontSize:11}},
  grid:{left:44,right:52,top:34,bottom:26},
  xAxis:{type:'category',data:y.map(function(d){return d.year+'年'}), ...CT.AX(), splitLine:{show:false}},
  yAxis:[{type:'value',name:'篇数',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
         {type:'value',name:'篇均阅读',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX(),splitLine:{show:false}}],
  series:[
    {name:'发文篇数',type:'bar',data:y.map(function(d){return d.cnt}),barWidth:'42%',
     itemStyle:{color:C.wheat,borderRadius:[3,3,0,0]},label:{show:true,position:'top',fontSize:10,color:C.muted}},
    {name:'篇均阅读',type:'line',yAxisIndex:1,data:y.map(function(d){return d.avg}),smooth:true,
     symbolSize:7,lineStyle:{width:2.5,color:C.olive},itemStyle:{color:C.olive}}
  ]
});

CT.mk('c-dist', {
  tooltip:{trigger:'axis', ...CT.TT()},
  grid:{left:44,right:20,top:20,bottom:30},
  xAxis:{type:'category',data:D.base.dist.map(function(d){return d.label}),...CT.AX(),splitLine:{show:false}},
  yAxis:{type:'value',...CT.AX()},
  series:[{type:'bar',data:D.base.dist.map(function(d){return d.value}),barWidth:'58%',
    itemStyle:{color:function(p){return [C.clay,C.clay,C.wheat,C.wheat,C.sage,C.sage,C.oliveL,C.olive][p.dataIndex]},borderRadius:[3,3,0,0]},
    label:{show:true,position:'top',fontSize:10,color:C.muted}}]
});

(function(){
  const cats=['全部栏目'].concat(Array.from(new Set(D.articles.map(function(d){return d.col}))).sort());
  const sel=document.getElementById('colsel');
  sel.innerHTML=cats.map(function(c){return '<option value="'+c+'">'+c+'</option>'}).join('');
  const cols=[
    {key:'d',label:'日期'},
    {key:'t',label:'标题',noSort:true},
    {key:'col',label:'栏目',noSort:true,fmt:function(v){return '<span class="pill">'+v+'</span>'}},
    {key:'r',label:'阅读',num:true},
    {key:'s',label:'分享',num:true},
    {key:'f',label:'涨粉',num:true},
    {key:'c',label:'完读率',num:true,fmt:function(v){
      if(v==null) return '—';
      const t=(v*100).toFixed(1)+'%';
      return v<0.15 ? '<span class="pill bad">'+t+'</span>' : t;}}
  ];
  const th=document.querySelector('#t-all thead'), tb=document.querySelector('#t-all tbody');
  const info=document.getElementById('pgi');
  let rows=D.articles.slice(), page=0, size=20, sk='r', sd=-1, q='', cf='全部栏目';
  function drawHead(){
    th.innerHTML='<tr>'+cols.map(function(c){
      const on=(sk===c.key);
      const arrow = on ? (sd<0?' ▼':' ▲') : '';
      return '<th class="'+(c.num?'num':'')+'" data-k="'+c.key+'" data-sort="'+(c.noSort?0:1)+'" style="'+(c.noSort?'cursor:default':'')+'">'+c.label+arrow+'</th>';
    }).join('')+'</tr>';
  }
  function render(){
    let list=rows.filter(function(d){
      if(cf!=='全部栏目' && d.col!==cf) return false;
      if(q && (d.t+d.col).toLowerCase().indexOf(q.toLowerCase())<0) return false;
      return true;
    });
    const sorted=list.slice().sort(function(a,b){
      const ka=a[sk], kb=b[sk];
      if(ka==null) return 1; if(kb==null) return -1;
      if(ka===kb) return 0;
      return (ka>kb?1:-1)*sd;
    });
    const pages=Math.max(1,Math.ceil(sorted.length/size));
    page=Math.min(page,pages-1);
    const cur=sorted.slice(page*size,(page+1)*size);
    tb.innerHTML=cur.map(function(d){
      return '<tr>'+cols.map(function(c){
        let v=d[c.key]; if(c.fmt) v=c.fmt(v,d);
        return '<td class="'+(c.num?'num':'')+'">'+v+'</td>';
      }).join('')+'</tr>';
    }).join('');
    info.textContent='第 '+(page+1)+' / '+pages+' 页 · '+sorted.length+' 篇';
  }
  th.addEventListener('click',function(e){
    const el=e.target.closest('th'); if(!el) return;
    if(el.dataset.sort!=='1') return;
    const k=el.dataset.k;
    if(sk===k) sd=-sd; else {sk=k; sd=-1;}
    page=0; drawHead(); render();
  });
  document.getElementById('q').addEventListener('input',function(e){q=e.target.value;page=0;render();});
  sel.addEventListener('change',function(e){cf=e.target.value;page=0;render();});
  document.getElementById('prev').onclick=function(){if(page>0){page--;render();}};
  document.getElementById('next').onclick=function(){page++;render();};
  document.getElementById('csv').onclick=function(){
    const list=rows.filter(function(d){
      if(cf!=='全部栏目' && d.col!==cf) return false;
      if(q && (d.t+d.col).toLowerCase().indexOf(q.toLowerCase())<0) return false;
      return true;
    });
    const NL=String.fromCharCode(10), BOM=String.fromCharCode(65279);
    const head=['日期','标题','栏目','阅读人数','分享人数','阅读后关注','完读率'].join(',');
    const body=list.map(function(d){
      return [d.d,'"'+d.t.replace(/"/g,'""')+'"',d.col,d.r,d.s,d.f,(d.c==null?'':d.c)].join(',');
    }).join(NL);
    const blob=new Blob([BOM+head+NL+body],{type:'text/csv;charset=utf-8'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob); a.download='深度训练营_文章明细.csv'; a.click();
  };
  drawHead(); render();
})();
'''


JS += r'''
CT.table('#t-year',[
 {key:'year',label:'年份',fmt:function(v){return v+' 年'}},
 {key:'cnt',label:'发文篇数',num:true},
 {key:'avg',label:'篇均阅读',num:true,fmt:fmt},
 {key:'median',label:'中位阅读',num:true,fmt:fmt},
 {key:'total',label:'总阅读',num:true,fmt:fmt},
 {key:'shareRate',label:'分享率',num:true,fmt:function(v){return CT.pct(v,1)}},
 {key:'openRate',label:'打开率',num:true,fmt:function(v){return CT.pct(v,2)}},
 {key:'comp',label:'完读率',num:true,fmt:function(v){return CT.pct(v,1)}},
 {key:'fans',label:'涨粉',num:true,fmt:fmt}
],D.base.yearly);
'''

body += common.foot(D, JS)
common.write('index.html', body)
