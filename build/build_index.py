# -*- coding: utf-8 -*-
import sys, json
sys.path.insert(0,'/app/.omega-out/deepcamp-analytics/build')
import common

ALL = json.load(open('/app/.omega-out/deepcamp-analytics/data/all.json'))
D = {'base':{k:ALL['base'][k] for k in ['kpi','yearly','dist']}, 'articles':ALL['articles']}

LEDE = ('四年共发文 <b>723</b> 篇、累计阅读 <b>101.1 万</b>，篇均 <b>1,397</b>，中位 <b>887</b>。'
        '发文量从 244 篇减到 140 篇，篇均阅读却从 1,242 一路涨到 <b>1,595</b>——内容本身在变好；'
        '但打开率从 2.18% 跌到 <b>1.32%</b>，2026 年完读率更跌到 <b>25%</b>。'
        '这份看板回答四件事：<span class="hl">标题怎么写</span>、<span class="hl">内容怎么配</span>、'
        '<span class="hl">传播卡在哪一段</span>、<span class="hl">搜索与招募怎么接</span>。')

body = common.head('index.html','深度训练营 · 内容运营分析','Content Operations Analytics',
  '深度训练营 · 内容运营分析','数据区间 <b>2023-01-01 — 2026-12-14</b> ｜ 文章样本 <b>723 篇</b> ｜ 流量样本 <b>1,444 天 × 8 渠道</b> ｜ 数据快照，非实时',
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
</section>

<section>
  <div class="sec-h"><h2>二、四个分析模块</h2><span class="tag">深入</span><span class="desc">点击进入</span></div>
  <div class="mods">
    <a class="mod" href="01-headlines.html">
      <div class="num">MODULE 01</div><h3>标题工程学</h3>
      <p>723 个标题的长度、元素、句式与流量关系，找出可复用的结构与要避开的写法。</p>
      <div class="k">机构+人名结构 = 全站均值的 1.41 倍</div><span class="arrow">→</span>
    </a>
    <a class="mod" href="02-content-mix.html">
      <div class="num">MODULE 02</div><h3>内容供给与系列生命周期</h3>
      <p>发文节奏是否稀释效果、哪个栏目在产出、五个系列各自是越做越好还是边际递减。</p>
      <div class="k">月发文量与篇均阅读相关仅 -0.12</div><span class="arrow">→</span>
    </a>
    <a class="mod" href="03-distribution.html">
      <div class="num">MODULE 03</div><h3>传播结构：两段论与爆文窗口</h3>
      <p>把传播拆成"愿不愿转"和"转了有没有人看"，并量化爆文后 7 天的流量红利。</p>
      <div class="k">首享率 +29%，但放大系数 -42%</div><span class="arrow">→</span>
    </a>
    <a class="mod" href="04-longtail-recruit.html">
      <div class="num">MODULE 04</div><h3>搜索长尾与招募链路</h3>
      <p>搜一搜四年翻三倍，哪些老文在持续带量；招募内容与菜单入口的断点在哪里。</p>
      <div class="k">菜单"定期招募"428 次点击，是内容菜单的 3.5 倍</div><span class="arrow">→</span>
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
      <button id="csv" style="background:var(--card);border:1px solid var(--line);border-radius:4px;padding:6px 12px;font-size:12.5px;cursor:pointer">导出 CSV</button>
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
  {k:'单篇最高', v:fmt(D.base.kpi.maxRead), n:'2025-06 卧底华莱士'}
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
  const cols=[{key:'d',label:'日期'},{key:'t',label:'标题'},{key:'col',label:'栏目',
    fmt:function(v){return '<span class="pill">'+v+'</span>'}},
    {key:'r',label:'阅读',num:true},{key:'s',label:'分享',num:true},{key:'f',label:'涨粉',num:true},
    {key:'c',label:'完读率',num:true,fmt:function(v){
      if(v==null) return '—';
      const t=(v*100).toFixed(1)+'%';
      return v<0.15 ? '<span class="pill bad">'+t+'</span>' : t;}}];
  const tb=document.querySelector('#t-all tbody'), th=document.querySelector('#t-all thead');
  th.innerHTML='<tr>'+cols.map(function(c){return '<th class="'+(c.num?'num':'')+'" data-k="'+c.key+'">'+c.label+'</th>'}).join('')+'</tr>';
  let rows=D.articles.slice(), page=0, size=20, sk=null, sd=-1, q='';
  function render(){
    let list = q ? rows.filter(function(d){return (d.t+d.col).toLowerCase().indexOf(q.toLowerCase())>=0}) : rows;
    let sorted = sk==null ? list : list.slice().sort(function(a,b){
      const ka=a[sk], kb=b[sk];
      if(ka==null) return 1; if(kb==null) return -1;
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
    document.getElementById('pgi').textContent='第 '+(page+1)+' / '+pages+' 页 · 共 '+sorted.length+' 篇';
  }
  th.addEventListener('click',function(e){
    const k=e.target.dataset.k; if(!k) return;
    if(sk===k) sd=-sd; else {sk=k; sd=-1;}
    page=0; render();
  });
  document.getElementById('q').addEventListener('input',function(e){q=e.target.value;page=0;render();});
  document.getElementById('prev').onclick=function(){if(page>0){page--;render();}};
  document.getElementById('next').onclick=function(){page++;render();};
  document.getElementById('csv').onclick=function(){
    const list=q?rows.filter(function(d){return (d.t+d.col).toLowerCase().indexOf(q.toLowerCase())>=0}):rows;
    const head='日期,标题,栏目,阅读人数,分享人数,阅读后关注,完读率\\n';
    const body=list.map(function(d){
      return [d.d,'"'+d.t.replace(/"/g,'""')+'"',d.col,d.r,d.s,d.f,(d.c==null?'':d.c)].join(',');
    }).join('\\n');
    const blob=new Blob(['\\ufeff'+head+body],{type:'text/csv;charset=utf-8'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob); a.download='深度训练营_文章明细.csv'; a.click();
  };
  render();
})();
'''

body += common.foot(D, JS)
common.write('index.html', body)
