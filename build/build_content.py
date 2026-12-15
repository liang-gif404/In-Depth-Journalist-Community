# -*- coding: utf-8 -*-
import sys, json, re
sys.path.insert(0,'/app/.omega-out/deepcamp-analytics/build')
import common

ALL=json.load(open('/app/.omega-out/deepcamp-analytics/data/all.json'))
A=ALL['analysis']; B=ALL['base']
ROOT='/app/.omega-out/deepcamp-analytics/'

def extract(path):
    s=open(path,encoding='utf-8').read()
    html=re.search(r"body \+= '''(.*?)'''", s, re.S).group(1)
    js=re.search(r"JS\s*=\s*'''(.*?)'''", s, re.S).group(1)
    return html, js

h1,j1=extract(ROOT+'build/build_headlines.py')
h2,j2=extract(ROOT+'build/build_mix.py')
s1=re.findall(r'<section.*?</section>', h1, re.S)
s2=re.findall(r'<section.*?</section>', h2, re.S)

def inner(sec):
    t=re.sub(r'^<section[^>]*>','',sec,flags=re.S)
    t=re.sub(r'</section>\s*$','',t,flags=re.S)
    t=re.sub(r'<div class="sec-h">.*?</div>\n?','',t,count=1,flags=re.S)
    return t.strip()

# 正文里去掉「栏目散点」（移到 04 运营策略）
body_html=inner(s2[4])+'\n'+inner(s2[5])
body_html=re.sub(r'<div class="card"><h3>栏目：信息密度 vs 完读率</h3>.*?</div></div>\s*','',body_html,count=1,flags=re.S)

topic=inner(s2[2])+'\n'+inner(s2[1])+'\n'+inner(s2[3])
title=inner(s1[0])+'\n'+inner(s1[1])+'\n'+inner(s1[2])+'\n'+inner(s1[3])

LEDE=('这一页按读者的决策链排：<b>选题</b>决定天花板，<b>标题</b>决定点不点，<b>正文</b>决定读不读完。'
      '三个结论先摆在这里——选题上「行业经验 + 方法论」已成主力、<b>人物对话四年缩了三分之二</b>；'
      '标题上「机构 + 人名 + 冒号」最稳（是均值 1.41 倍）；正文上<b>字数 −0.51、每千字数字 +0.48</b>，'
      '写得越短、数据越密，完读率越高。')

body=common.head('01-content.html','内容分析 · 深度训练营','Module 01 / Content Analysis',
  '内容分析：写什么、怎么起标题、正文怎么写',
  '723 篇文章 ｜ 710 篇正文 ｜ 选题 · 标题 · 正文',
  LEDE,
  subnav=[('s-topic','一、选题'),('s-title','二、标题'),('s-body','三、正文'),('s-concl','四、结论')])

body+='''
<div class="kpis" id="kpis"></div>

<section id="s-topic">
  <div class="sec-h"><h2>一、选题：写什么</h2><span class="tag">选题</span><span class="desc">六类主题 + 五个系列 + 招募特写</span></div>
'''
body+=topic
body+='''
</section>

<section id="s-title">
  <div class="sec-h"><h2>二、标题：怎么让人点进来</h2><span class="tag">标题</span><span class="desc">723 个标题拆解</span></div>
'''
body+=title
body+='''
</section>

<section id="s-body">
  <div class="sec-h"><h2>三、正文：怎么让人读完</h2><span class="tag">正文</span><span class="desc">710 篇全文，中位 5,595 字</span></div>
'''
body+=body_html
body+='''
</section>

<section id="s-concl">
  <div class="sec-h"><h2>四、结论</h2><span class="tag">结论</span><span class="desc">四条</span></div>
  <div class="concl" id="concl"></div>
</section>
'''

# ---------- JS 合并 ----------
def strip_decl(js):
    return js.replace("const D=window.__DATA__, C=CT.C, fmt=CT.fmt, pct=CT.pct;","",1)
def strip_concl(js):
    i=js.find("document.getElementById('concl')")
    if i<0: return js
    st=js.rfind("(function(){",0,i); en=js.find("})();", i)+5
    return js[:st]+js[en:]
def strip_chart(js, cid):
    i=js.find("'%s'"%cid)
    if i<0: return js
    st=js.rfind("(function(){",0,i); en=js.find("})();", i)+5
    return js[:st]+js[en:]

js1=strip_concl(strip_decl(j1))
js2=strip_concl(strip_decl(j2))
js2=strip_chart(js2,'c-colscatter')
js2=strip_chart(js2,'c-supply')
_i=js2.find('// 星期')
if _i>=0:
    _e=js2.find('});', js2.find("CT.combo('c-week'", _i))
    if _e>0: js2=js2[:_i]+js2[_e+3:]



NEW_CONCL='''
(function(){
  const items=[
    {i:'01',h:'选题：行业经验与方法论已成主力，人物对话退场',p:'「行业经验」从 19.7% 涨到 26.4%，是唯一持续扩张的题材；「方法论」13.5%→20%。相反「人物对话」从 21.3% 缩到 6.4%，「社会议题」从 4.5% 掉到 2.1% 且篇均从 2,006 跌到 785。',e:'行业经验 19.7%→<b>26.4%</b> ｜ 人物对话 21.3%→6.4% ｜ 社会议题 2,006→785'},
    {i:'02',h:'标题：「机构 + 人名 + 冒号」是唯一稳定的高流量结构',p:'97 篇，篇均 1,970、分享 165、涨粉 25.8，三项全部领先，是全站均值 1,397 的 1.41 倍。长度上 26-30 字最优（1,545），16-20 字只有 1,135。',e:'机构+对话 <b>1,970</b> ｜ 26-30 字 1,545 ｜ 16-20 字 1,135'},
    {i:'03',h:'正文：完读率由「信息密度」决定，不由「长度」决定',p:'这里说的「信息密度」= 每千字出现的数字个数（年份、金额、人数都算）。它与完读率相关 +0.48，全文总字数 −0.51。每千字 12 个数字以上的文章完读率 47%，1-3 个只有 25%；短而实 54%，长而空 24%。但数字密度四年从 5.73 降到 3.77，高密度内容占比 61%→39%——这是 2026 完读率下滑的主因之一。',e:'每千字数字 <b>+0.48</b> ｜ 字数 −0.51 ｜ 密度 5.73→3.77'},
    {i:'04',h:'三分之一的稿子与另一篇用词高度重合',p:'相似度 >0.6 的占 33%，>0.8 的 67 篇；其中 >0.9 的 42 篇里，同题重发 16 篇（标题相同、隔周或隔月再发）。相似度只看字词重合，同一选题换角度重写也会偏高，不能直接当成重复内容。',e:'相似度 >0.6 占 <b>33%</b> ｜ 同题重发 16 篇'}
  ];
  document.getElementById('concl').innerHTML=items.map(function(o){
    return '<div class="cc"><div class="idx">FINDING '+o.i+'</div><h4>'+o.h+'</h4><p>'+o.p+'</p><div class="ev">'+o.e+'</div></div>';
  }).join('');
})();
'''


KPI_OV = """
document.getElementById('kpis').innerHTML=[
  {k:'文章总数',v:fmt(D.kpi.articles)+' 篇',n:'其中 710 篇有正文'},
  {k:'全期篇均阅读',v:fmt(D.kpi.avgRead),n:'中位 '+fmt(D.kpi.medianRead)},
  {k:'完读率',v:pct(D.kpi.avgComp,1),n:'710 篇均值',hi:true},
  {k:'每千字数字',v:'4.9 个',n:'2023 5.73 → 2026 3.77（−34%）',warn:true}
].map(function(o){return '<div class="kpi'+(o.hi?' hi':'')+(o.warn?' warn':'')+'"><div class="k">'+o.k+'</div><div class="v">'+o.v+'</div><div class="n">'+o.n+'</div></div>'}).join('');
"""
JS="const D=window.__DATA__, C=CT.C, fmt=CT.fmt, pct=CT.pct;\n"+js1+"\n"+js2+"\n"+NEW_CONCL+"\n"+KPI_OV

D={'kpi':B['kpi'],'themes':ALL['themes'],'series':A['series'],'recruit':A['recruit'],
   'ft':ALL['fulltext'],'length':ALL['length'],'structures':ALL['structures'],
   'features':ALL['features'],'words':ALL['words'],'wordsLow':ALL['wordsLow'],
   'top':ALL['top'],'dialog':A['dialog'],'suspense':A['suspense']}

body+=common.foot(D, JS)
common.write('01-content.html', body)
