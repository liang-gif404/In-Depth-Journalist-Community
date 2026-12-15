# -*- coding: utf-8 -*-
import sys, json, re
sys.path.insert(0,'/app/.omega-out/deepcamp-analytics/build')
import common
ALL=json.load(open('/app/.omega-out/deepcamp-analytics/data/all.json'))
A=ALL['analysis']; B=ALL['base']
ROOT='/app/.omega-out/deepcamp-analytics/'

def extract(path):
    s=open(path,encoding='utf-8').read()
    return (re.search(r"body\s*\+=\s*'''(.*?)'''", s, re.S).group(1),
            re.search(r"JS\s*=\s*'''(.*?)'''", s, re.S).group(1))
def secs(h): return re.findall(r'<section.*?</section>', h, re.S)
def inner(sec):
    t=re.sub(r'^<section[^>]*>','',sec,flags=re.S)
    t=re.sub(r'</section>\s*$','',t,flags=re.S)
    t=re.sub(r'<div class="sec-h">.*?</div>\n?','',t,count=1,flags=re.S)
    return t.strip()
def strip_decl(js): return js.replace("const D=window.__DATA__, C=CT.C, fmt=CT.fmt, pct=CT.pct;","",1)
def strip_concl(js):
    i=js.find("document.getElementById('concl')")
    if i<0: return js
    st=js.rfind("(function(){",0,i); en=js.find("})();", i)+5
    return js[:st]+js[en:]
def strip_chart(js,cid):
    i=js.find("'%s'"%cid)
    if i<0: return js
    st=js.rfind("(function(){",0,i); en=js.find("})();", i)+5
    return js[:st]+js[en:]

h1,j1=extract(ROOT+'build/build_dist.py')
h2,j2=extract(ROOT+'build/build_longtail2.py')
s1=secs(h1); s2=secs(h2)

channel=inner(s1[2])          # 渠道结构
twostage=inner(s1[0])         # 两段论
hit=inner(s1[1])              # 爆文
seo=inner(s2[0])+'\n'+inner(s2[1])
seo=re.sub(r'<div class="card"><h3>搜一搜在总流量中的占比</h3>.*?</div></div>\s*','',seo,count=1,flags=re.S)

ENTRY='''<div class="grid">
    <div class="card"><h3>菜单点击排行</h3><div class="hint">全年累计点击次数，作为"站内入口"的代表</div><div id="c-menu" class="chart tall"></div>
      <div class="note">「定期招募」428 次 / 328 人，是第二名「关于我们」的 2.3 倍，是内容菜单（面面俱到 121、媒体手记 103、稿件复盘 72、媒笔记 72）的 <b>3.5 倍以上</b>。用户点菜单的意图，找入口远多于找回看内容。</div></div>
  </div>'''

LEDE=('这一页讲「读者从哪里读到我们的内容」。<br/>'
      '第一件事是渠道变了：2023 年每 10 次阅读有 3 次来自朋友圈转发，2026 年只剩约 1 次——少掉的部分由「搜一搜」和「推荐」补上（详见第一节）。<br/>'
      '第二件事是转发变弱了：读者愿意分享的比例在涨（首享率 7.3%→9.4%），但每次分享带来的阅读在跌（放大系数 8.56→5.00）。')

body=common.head('02-distribution.html','传播分析 · 深度训练营','Module 02 / Distribution',
  '传播分析：内容怎么被看到',
  '1,444 天 × 8 渠道 ｜ 传播字段 552 篇 ｜ 搜索榜单 30 篇 ｜ 菜单全年',
  LEDE,
  subnav=[('s-channel','一、渠道'),('s-two','二、两段论'),('s-hit','三、爆文'),
          ('s-seo','四、长尾'),('s-entry','五、入口'),('s-concl','六、结论')])

body+='<div class="kpis" id="kpis"></div>\n'
body+='<section id="s-channel"><div class="sec-h"><h2>一、渠道结构：内容从哪来</h2><span class="tag">渠道</span><span class="desc">四年，1,444 天</span></div>\n'+channel+'\n</section>\n'
body+='<section id="s-two"><div class="sec-h"><h2>二、传播两段论：为什么在衰减</h2><span class="tag">机制</span><span class="desc">2023-2025，552 篇</span></div>\n'+twostage+'\n</section>\n'
body+='<section id="s-hit"><div class="sec-h"><h2>三、爆文窗口：什么能引爆</h2><span class="tag">爆发</span><span class="desc">TOP 10 爆文前后 7 天</span></div>\n'+hit+'\n</section>\n'
body+='<section id="s-seo"><div class="sec-h"><h2>四、搜索长尾：怎么被反复读到</h2><span class="tag">长尾</span><span class="desc">搜一搜 1,444 天 ｜ 榜单 30 篇</span></div>\n'+seo+'\n</section>\n'
body+='<section id="s-entry"><div class="sec-h"><h2>五、站内入口：用户从哪进来</h2><span class="tag">入口</span><span class="desc">菜单全年</span></div>\n'+ENTRY+'\n</section>\n'
body+='<section id="s-concl"><div class="sec-h"><h2>六、结论</h2><span class="tag">结论</span><span class="desc">四条</span></div><div class="concl" id="concl"></div></section>\n'

js1=strip_concl(strip_decl(j1))
js2=strip_concl(strip_decl(j2))
js2=strip_chart(js2,'c-seoshare')
MENU_JS='''
(function(){
  const M=D.menu.filter(function(m){return m.clicks>0}).sort(function(a,b){return a.clicks-b.clicks});
  CT.hbar('c-menu',{y:M.map(function(d){return d.lv1+' / '+d.lv2}),left:150,right:70,
    tip:function(p){const d=M[p.dataIndex];return d.lv1+' / '+d.lv2+'<br/>点击 '+d.clicks+' 次<br/>人数 '+d.users;},
    series:[{type:'bar',data:M.map(function(d){return d.clicks}),barWidth:'58%',
      itemStyle:{color:function(p){return M[p.dataIndex].lv2==='定期招募'?C.clay:C.sage},borderRadius:[0,3,3,0]},
      label:{show:true,position:'right',fontSize:10.5,color:C.muted,formatter:function(p){return p.value+' 次 / '+M[p.dataIndex].users+' 人'}}}]});
})();
'''
CONCL='''
(function(){
  const items=[
    {i:'01',h:'分发方式变了：以前靠朋友圈转发，现在靠搜索和推荐',p:'四年里阅读量的来源换了一遍：朋友圈占比 30.2%→12.5%（年阅读量 13.5 万→4.4 万，−67%），搜一搜 4.7%→18.2%（2.1 万→6.5 万，+206%），推荐 12.9%→19.8%。<br/>换句话说：2023 年每 10 次阅读有 3 次来自朋友转发，2026 年只剩 1 次；多出来的阅读来自「读者主动搜索」和「系统推荐给他」。',e:'朋友圈 30.2%→<b>12.5%</b> ｜ 搜一搜 4.7%→<b>18.2%</b> ｜ 推荐 12.9%→19.8'},
    {i:'02',h:'衰减不在「愿不愿转」，在「转了有没有人看」',p:'首享率（读完点分享的比例）从 7.3% 涨到 9.4%，说明内容本身能打动人；但放大系数（每次分享带来的阅读）从 8.56 掉到 5.00（−42%）。问题出在分享卡片：标题在朋友圈里缺少上下文。',e:'首享率 <b>7.3%→9.4%</b> ｜ 放大系数 8.56→5.00'},
    {i:'03',h:'爆文后 7 天是确定性的红利窗口',p:'10 篇爆文里 9 篇带来流量抬升，中位 2.67 倍，最高 5.37 倍。但红利体现在总量而非单篇，窗口期应该用承接型内容（同类选题、系列续作）接住，而不是赌下一篇爆文。',e:'中位 <b>2.67x</b> ｜ 最高 5.37x'},
    {i:'04',h:'老文是常青资产，入口要单独立一套逻辑',p:'2022 年与 2018 年的老文近一年仍贡献 929 次搜索阅读；而菜单点击里「定期招募」一个就 428 次，是内容菜单合计的 1.06 倍——入口热度与内容效率是两张不同的榜。',e:'老文仍带量 <b>929</b> ｜ 定期招募 428 次'}
  ];
  document.getElementById('concl').innerHTML=items.map(function(o){
    return '<div class="cc"><div class="idx">FINDING '+o.i+'</div><h4>'+o.h+'</h4><p>'+o.p+'</p><div class="ev">'+o.e+'</div></div>';
  }).join('');
})();
'''
JS="const D=window.__DATA__, C=CT.C, fmt=CT.fmt, pct=CT.pct;\n"+js1+"\n"+js2+"\n"+MENU_JS+CONCL

D={'twoYear':A['two_stage_year'],'twoCol':A['two_stage_col'],'twoMonth':A['two_stage_month'],
   'hits':A['hit_window'],'channels':B['channels'],'channelYears':B['channelYears'],
   'seo':B['seoMonthly'],'friend':B['friendMonthly'],'msg':B['msgMonthly'],
   'seoYear':A['seo_year'],'seoTop':A['seo_top'],'seoTotal':A['seo_total'],'seoN':A['seo_n'],
   'seoMonthly':B['seoMonthly'],'menu':A['menu'],'kpi':B['kpi']}
body+=common.foot(D, JS)
common.write('02-distribution.html', body)
