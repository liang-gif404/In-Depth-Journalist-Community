# -*- coding: utf-8 -*-
import sys, json
sys.path.insert(0,'/app/.omega-out/deepcamp-analytics/build')
import common
ALL=json.load(open('/app/.omega-out/deepcamp-analytics/data/all.json'))
U=ALL['users']; D={'u':U}

LEDE=('读者画像很清楚：<b>女性 71%、26-35 岁 39%、广东+北京+上海占 43%、iPhone 54%</b>——'
      '与"新闻传播行业、年轻、一线城市"的定位高度吻合。'
      '问题在粘性：常读用户从 2026 年 1 月的 4,388 掉到 11 月的 <b>3,670</b>（−16.4%），'
      '常读比例从 9.44% 跌到 <b>7.22%</b>；而同期粉丝规模在涨。规模在扩、核心读者在缩。')

body=common.head('03-users.html','用户分析 · 深度训练营','Module 03 / Audience',
  '用户分析：读者是谁、粘性如何',
  '画像快照 2026-12-14 ｜ 常读用户 2026 年 1-11 月 ｜ 粉丝增减 90 天',
  LEDE,
  subnav=[('s-profile','一、画像'),('s-sticky','二、粘性'),('s-grow','三、增长'),('s-inter','四、互动'),('s-concl','五、结论')])

body+='<div class="kpis" id="kpis"></div>\n'
body+='''
<section id="s-profile">
  <div class="sec-h"><h2>一、读者是谁</h2><span class="tag">画像</span><span class="desc">2026-12-14 单日快照</span></div>
  <div class="grid g2">
    <div class="card"><h3>性别构成</h3><div class="hint">女 70.95%</div><div id="c-gender" class="chart" style="height:280px"></div>
      <div class="note">女性占七成，内容上的人物、职场、情感类选题与这一结构有关。</div></div>
    <div class="card"><h3>年龄构成</h3><div class="hint">26-35 岁 + 18-25 岁 合计 73.6%</div><div id="c-age" class="chart" style="height:280px"></div>
      <div class="note">18-25 岁 34.48%、26-35 岁 39.12%、36-45 岁 14.36%——学生与初入职场者为主力。</div></div>
  </div>
  <div class="grid g2">
    <div class="card"><h3>地域分布（省级 TOP7）</h3><div class="hint">广东+北京+上海 = 44.7%</div><div id="c-region" class="chart" style="height:300px"></div>
      <div class="note">广东 19.49%、北京 16.49%、上海 8.75%，一线与传媒资源集中地高度重合。</div></div>
    <div class="card"><h3>终端构成</h3><div class="hint">iPhone 53.55%</div><div id="c-device" class="chart" style="height:300px"></div>
      <div class="note">iPhone 过半，意味着排版与图表在 iOS 微信内的适配优先级更高。</div></div>
  </div>
</section>

<section id="s-sticky">
  <div class="sec-h"><h2>二、粘性：常读用户在流失</h2><span class="tag">粘性</span><span class="desc">2026 年 1-11 月</span></div>
  <div class="grid">
    <div class="card"><h3>常读用户数 vs 常读比例</h3><div class="hint">柱=常读用户数，线=常读用户比例</div><div id="c-read" class="chart" style="height:340px"></div>
      <div class="note">常读用户 4,388 → 3,670（<b>−16.4%</b>），比例 9.44% → <b>7.22%</b>（−2.22pp）。7 月曾反弹到 4,402（8.96%），说明不是不可逆的——但之后再度回落。同期粉丝规模在涨，等于"新粉进来、老粉稀释"。</div></div>
  </div>
</section>

<section id="s-grow">
  <div class="sec-h"><h2>三、增长：粉丝从哪来</h2><span class="tag">增长</span><span class="desc">2026-09-16 ~ 12-14，90 天</span></div>
  <div class="grid g2">
    <div class="card"><h3>月度新增与取关</h3><div class="hint">柱=新关注/取关，线=净增</div><div id="c-fans" class="chart"></div>
      <div class="note">90 天新关注 1,597、取关 358、净增 <b>1,239</b>，累积 49,776 → 50,987。9-11 月逐月走高（314→470→611），12 月只统计了 14 天。</div></div>
    <div class="card"><h3>增长高度依赖节点</h3><div class="hint">单日峰值</div>
      <div style="padding:10px 4px;font-size:13px;line-height:1.9;color:#4b4a3c">
        <div>· 日均新关注 <b>17.7</b>，日均取关 4.0</div>
        <div>· 峰值日 <b>11-24 单日 +142</b>，占 90 天净增的 11%</div>
        <div>· 90 天里只有 6 天新关注超过 40</div>
        <div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--line);font-size:12.5px;color:var(--muted)">
          增长集中在招募结果、爆文发布这类节点，日常内容带来的自然增长很薄。这意味着"稳定日更"对涨粉的直接贡献有限，但对留存有用——两者要分开看。</div>
      </div></div>
  </div>
</section>

<section id="s-inter">
  <div class="sec-h"><h2>四、互动：私信几乎空白</h2><span class="tag">互动</span><span class="desc">全年消息关键词 TOP10</span></div>
  <div class="grid g2">
    <div class="card"><h3>消息关键词</h3><div class="hint">全年出现次数</div><div id="c-kw" class="chart"></div>
      <div class="note">最高频的"深度"只有 6 次，"招募"5 次。全年私信互动规模极小，说明这个号是"单向阅读型"，不是"互动型"。运营上不必投入太多精力做私信活动。</div></div>
    <div class="card"><h3>这意味着什么</h3><div class="hint">对运营的三点含义</div>
      <div style="padding:10px 4px;font-size:13px;line-height:1.9;color:#4b4a3c">
        <div>· <b>读者结构稳定</b>：年轻、女性、一线城市，内容方向不需要大改</div>
        <div>· <b>粘性是主要风险</b>：常读比例两年掉 2.2pp，比涨粉更值得关注</div>
        <div>· <b>互动不值得重点投入</b>：私信量级太小，不如把精力放在内容完读率上</div>
      </div></div>
  </div>
</section>

<section id="s-concl">
  <div class="sec-h"><h2>五、结论</h2><span class="tag">结论</span><span class="desc">三条</span></div>
  <div class="concl" id="concl"></div>
</section>
'''
JS='''
const D=window.__DATA__, C=CT.C, fmt=CT.fmt, pct=CT.pct;
const U=D.u;
document.getElementById('kpis').innerHTML=[
  {k:'女性读者',v:'70.95%',n:'36,177 人'},
  {k:'26-35 岁',v:'39.12%',n:'与 18-25 岁合计 73.6%'},
  {k:'常读用户（11月）',v:'3,670',n:'较 1 月 −16.4%',warn:true},
  {k:'常读比例（11月）',v:'7.22%',n:'较 1 月 −2.22pp',warn:true}
].map(function(o){return '<div class="kpi'+(o.warn?' warn':'')+'"><div class="k">'+o.k+'</div><div class="v">'+o.v+'</div><div class="n">'+o.n+'</div></div>'}).join('');

function pie(id,arr,colors){
  CT.mk(id,{tooltip:{...CT.TT(),formatter:'{b}：{c} 人（{d}%）'},
    legend:{bottom:0,textStyle:{color:C.muted,fontSize:11},itemWidth:10,itemHeight:10},
    series:[{type:'pie',radius:['45%','68%'],center:['50%','44%'],
      data:arr.map(function(d){return {name:d.k,value:d.n}}),
      itemStyle:{borderColor:'#fbfaf5',borderWidth:2},
      label:{formatter:'{b}\\n{d}%',fontSize:11,color:C.brown},
      color:colors}]});
}
pie('c-gender',U.profile.gender,[C.olive,C.sage,C.wheat]);
pie('c-device',U.profile.device,[C.olive,C.clay,C.wheat]);

(function(){
  const K=U.profile.age.slice().sort(function(a,b){return a.n-b.n});
  CT.hbar('c-age',{y:K.map(function(d){return d.k}),left:78,right:70,
    tip:function(p){const d=K[p.dataIndex];return d.k+'：'+fmt(d.n)+' 人（'+d.p+'%）'},
    series:[{type:'bar',data:K.map(function(d){return d.n}),barWidth:'56%',
      itemStyle:{color:function(p){return p.dataIndex>=K.length-2?C.olive:C.sage},borderRadius:[0,3,3,0]},
      label:{show:true,position:'right',fontSize:10.5,color:C.muted,formatter:function(p){return K[p.dataIndex].p+'%'}}}]});
})();

(function(){
  const K=U.profile.region.slice().reverse();
  CT.hbar('c-region',{y:K.map(function(d){return d.k}),left:60,right:70,
    tip:function(p){const d=K[p.dataIndex];return d.k+'：'+fmt(d.n)+' 人（'+d.p+'%）'},
    series:[{type:'bar',data:K.map(function(d){return d.n}),barWidth:'56%',
      itemStyle:{color:C.olive,borderRadius:[0,3,3,0]},
      label:{show:true,position:'right',fontSize:10.5,color:C.muted,formatter:function(p){return K[p.dataIndex].p+'%'}}}]});
})();

(function(){
  const K=U.read;
  CT.mk('c-read',{tooltip:{trigger:'axis',...CT.TT()},
    legend:{data:['常读用户数','常读比例'],top:0,textStyle:{color:C.muted,fontSize:11}},
    grid:{left:56,right:56,top:34,bottom:34},
    xAxis:{type:'category',data:K.map(function(d){return d.m.slice(5)+'月'}),...CT.AX(),splitLine:{show:false}},
    yAxis:[{type:'value',name:'常读用户',nameTextStyle:{color:C.muted,fontSize:10},...CT.AX()},
           {type:'value',name:'比例',axisLabel:{formatter:'{value}%',color:C.muted,fontSize:10},...CT.AX(),splitLine:{show:false}}],
    series:[
      {name:'常读用户数',type:'bar',data:K.map(function(d){return d.n}),barWidth:'46%',
       itemStyle:{color:C.sage,borderRadius:[3,3,0,0]},label:{show:true,position:'insideTop',fontSize:9,color:'#fbfaf5',formatter:function(p){return fmt(p.value)}},labelLayout:{hideOverlap:true}},
      {name:'常读比例',type:'line',yAxisIndex:1,data:K.map(function(d){return d.r}),smooth:true,
       lineStyle:{width:2.6,color:C.clay},itemStyle:{color:C.clay},symbolSize:6,
       label:{show:true,position:'top',distance:7,fontSize:10,color:C.clay,formatter:'{c}%'},labelLayout:{hideOverlap:true}}
    ]});
})();

(function(){
  const K=U.fans.months;
  CT.mk('c-fans',{tooltip:{trigger:'axis',...CT.TT()},
    legend:{data:['新关注','取消关注','净增'],top:0,textStyle:{color:C.muted,fontSize:11}},
    grid:{left:52,right:52,top:34,bottom:30},
    xAxis:{type:'category',data:K.map(function(d){return d.m.slice(5)+'月'}),...CT.AX(),splitLine:{show:false}},
    yAxis:[{type:'value',...CT.AX()},{type:'value',...CT.AX(),splitLine:{show:false}}],
    series:[
      {name:'新关注',type:'bar',data:K.map(function(d){return d.new}),barWidth:'32%',itemStyle:{color:C.olive,borderRadius:[3,3,0,0]}},
      {name:'取消关注',type:'bar',data:K.map(function(d){return d.lost}),barWidth:'32%',itemStyle:{color:C.clay,borderRadius:[3,3,0,0]}},
      {name:'净增',type:'line',yAxisIndex:1,data:K.map(function(d){return d.net}),smooth:true,
       lineStyle:{width:2.4,color:C.brown},itemStyle:{color:C.brown},symbolSize:6,
       label:{show:true,position:'top',distance:6,fontSize:10,color:C.brown,backgroundColor:'#fbfaf5',padding:[1,3],borderRadius:3,formatter:'{c}'}}
    ]});
})();

(function(){
  const K=U.keywords.slice().reverse();
  CT.hbar('c-kw',{y:K.map(function(d){return d.k}),left:66,right:40,
    tip:function(p){const d=K[p.dataIndex];return d.k+'：'+d.n+' 次'},
    series:[{type:'bar',data:K.map(function(d){return d.n}),barWidth:'56%',
      itemStyle:{color:C.sage,borderRadius:[0,3,3,0]},
      label:{show:true,position:'right',fontSize:10.5,color:C.muted}}]});
})();

(function(){
  const items=[
    {i:'01',h:'读者结构与内容定位高度吻合，方向不用改',p:'女性 70.95%、18-35 岁合计 73.6%、广东+北京+上海 44.7%、iPhone 过半。这与"新闻传播行业、年轻、一线城市"的定位完全一致，说明现有选题没有偏离人群。',e:'女 <b>70.95%</b> ｜ 18-35 岁 73.6% ｜ 广京沪 44.7%'},
    {i:'02',h:'粘性才是主要风险，不是涨粉',p:'常读用户 4,388 → 3,670（−16.4%），常读比例 9.44% → 7.22%。同期粉丝规模在涨，等于"新粉进来、老粉稀释"。7 月曾反弹到 4,402，说明可逆——但要找到当时做对了什么。',e:'常读比例 <b>9.44%→7.22%</b>，两年 −2.22pp'},
    {i:'03',h:'增长靠节点，日常靠留存',p:'90 天净增 1,239，但 11-24 单日就贡献 142（占 11%），日均自然增长仅 17.7。涨粉靠招募/爆文这类节点，日常更新对涨粉贡献有限，但对"不被取关"有用——取关日均只有 4.0。',e:'净增 1,239 ｜ 单日峰值 <b>+142</b> ｜ 日均新关注 17.7'}
  ];
  document.getElementById('concl').innerHTML=items.map(function(o){
    return '<div class="cc"><div class="idx">FINDING '+o.i+'</div><h4>'+o.h+'</h4><p>'+o.p+'</p><div class="ev">'+o.e+'</div></div>';
  }).join('');
})();
'''
body+=common.foot(D,JS)
common.write('03-users.html',body)
