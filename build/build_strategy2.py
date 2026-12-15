# -*- coding: utf-8 -*-
import sys, json, re
sys.path.insert(0,'/app/.omega-out/deepcamp-analytics/build')
import common
ALL=json.load(open('/app/.omega-out/deepcamp-analytics/data/all.json'))
A=ALL['analysis']; B=ALL['base']; S=ALL['strategy']; F=ALL['freq']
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
def card(html,cid):
    i=html.find('id="%s"'%cid)
    if i<0: return ''
    st=html.rfind('<div class="card">',0,i)
    depth=0; j=st
    while j<len(html):
        if html.startswith('<div',j): depth+=1
        elif html.startswith('</div>',j):
            depth-=1
            if depth==0: return html[st:j+6]
        j+=1
    return ''
def chart_js(js,cid):
    i=js.find("'%s'"%cid)
    if i<0: return ''
    st=js.rfind('(function(){',0,i); en=js.find('})();', i)+5
    return js[st:en]
def strip_decl(js): return js.replace("const D=window.__DATA__, C=CT.C, fmt=CT.fmt, pct=CT.pct;","",1)
def strip_concl(js):
    i=js.find("document.getElementById('concl')")
    if i<0: return js
    st=js.rfind('(function(){',0,i); en=js.find('})();', i)+5
    return js[:st]+js[en:]

hm,jm=extract(ROOT+'build/build_mix.py')       # 供给节奏
hs,js_=extract(ROOT+'build/build_strategy.py') # 重发 / 停更 / 招募月
hn,jn=extract(ROOT+'build/build_menu.py')      # 栏目 / 菜单

sm=secs(hm); ss=secs(hs); sn=secs(hn)

# ---- HTML 片段 ----
rhythm_html = card(sm[0],'c-supply')+"\n"+card(sm[0],'c-week')
FREQBAND='''<div class="card"><h3>一周发几篇最划算</h3><div class="hint">按当周发文数分档，柱=篇均阅读，线=中位阅读</div><div id="c-freqband" class="chart"></div>
      <div class="note">单调递减：1 篇/周 2,492 → 7 篇以上 1,103（<b>−56%</b>），中位 1,346 → 727。<b>3-4 篇/周是产量与效率的平衡点</b>（441 篇，篇均 1,457）。注意个体相关只有 −0.07，分组均值有规律、单篇仍看选题。</div></div>'''
stop_html = card(ss[1],'c-freq')+"\n"+card(ss[1],'c-rhythm')+"\n"+card(ss[1],'c-lowyear')
repost_html = inner(ss[0])
col_html = card(sn[0],'c-lv1')+"\n"+card(sn[1],'c-col')+"\n"+card(sn[1],'c-pareto')
cmp_html = inner(sn[2])
rec_html = card(ss[1],'c-recmonth')

LEDE=('运营这一页回答"怎么排期、怎么复用、怎么配栏目"。顺序按决策优先级排：'
      '先定<b>节奏</b>（周几发、一周几篇），再看<b>停更</b>的代价，然后判断<b>重发</b>值不值，'
      '最后是<b>栏目与菜单</b>的资源配置。'
      '一句话结论：<b>节奏上 3-4 篇/周最划算、周日周一最强；停更确实伤流量（恢复首篇低 13%），且 2026 年低频周从 4% 跳到 18%；'
      '重发单篇效率只有新写的 61%，但没有挤出效应。</b>')

body=common.head('04-strategy.html','运营策略 · 深度训练营','Module 04 / Operating Strategy',
  '运营策略：节奏、停更、重发、栏目配置',
  '206 个完整周 ｜ 27 篇重发 ｜ 16 个栏目 ｜ 13 个二级菜单',
  LEDE,
  subnav=[('s-rhythm','一、节奏'),('s-stop','二、停更'),('s-repost','三、重发'),
          ('s-col','四、栏目菜单'),('s-recruit','五、招募期'),('s-concl','六、建议')])

body+='<div class="kpis" id="kpis"></div>\n'
body+='<section id="s-rhythm"><div class="sec-h"><h2>一、发稿节奏：一周几篇、周几发</h2><span class="tag">节奏</span><span class="desc">206 个完整周</span></div>\n<div class="grid g2">\n'+rhythm_html+'\n</div>\n<div class="grid g2">\n'+FREQBAND+'\n</div>\n</section>\n'
body+='<section id="s-stop"><div class="sec-h"><h2>二、停更与低频：断更的真实代价</h2><span class="tag">停更</span><span class="desc">口径：一周 0 篇＝停更，只更 1 篇也计入低频</span></div>\n<div class="grid g2">\n'+stop_html+'\n</div>\n</section>\n'
body+='<section id="s-repost"><div class="sec-h"><h2>三、重发与重温：低成本策略值不值</h2><span class="tag">重发</span><span class="desc">27 篇重发 vs 696 篇新写</span></div>\n'+repost_html+'\n</section>\n'
body+='<section id="s-col"><div class="sec-h"><h2>四、栏目与菜单配置</h2><span class="tag">配置</span><span class="desc">入口热度 ≠ 内容效率</span></div>\n<div class="grid g2">\n'+col_html+'\n</div>\n'+cmp_html+'\n</section>\n'
body+='<section id="s-recruit"><div class="sec-h"><h2>五、特殊节点：招募期</h2><span class="tag">节点</span><span class="desc">有/无招募内容的月份</span></div>\n<div class="grid g2">\n'+rec_html+'\n<div class="card"><h3>为什么招募期值得排进计划</h3><div class="hint">节奏视角</div><div style="padding:10px 4px;font-size:13px;line-height:1.9;color:#4b4a3c"><div>· 有招募内容 27 个月，日均 <b>1,049</b></div><div>· 无招募内容 21 个月，日均 <b>891</b>（低 18%）</div><div>· 招募类文章完读率 <b>47.9%</b>，全站最高（32.5%）</div><div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--line);font-size:12.5px;color:var(--muted)">招募不是"打扰"，它给账号制造了回访理由；排期上可以往流量低谷（2 月、7-8 月）倾斜。</div></div></div>\n</div>\n</section>\n'
body+='<section id="s-concl"><div class="sec-h"><h2>六、策略建议</h2><span class="tag">建议</span><span class="desc">四条</span></div><div class="concl" id="concl"></div></section>\n'

# ---- JS ----
WEEK_JS='''
const W=D.weekday;
CT.combo('c-week',{x:W.map(function(d){return d.day}),yName:'篇均阅读',y2Name:'发文篇数',
  series:[
    {name:'篇均阅读',type:'bar',data:W.map(function(d){return d.avg}),barWidth:'46%',
     itemStyle:{color:C.sage,borderRadius:[3,3,0,0]},label:{show:true,position:'top',fontSize:10,color:C.muted}},
    {name:'发文篇数',type:'line',yAxisIndex:1,data:W.map(function(d){return d.n}),smooth:true,
     lineStyle:{width:2,color:C.clay},itemStyle:{color:C.clay},symbolSize:5}
  ]});
'''
FREQBAND_JS='''
(function(){
  const K=D.freq.byBand;
  CT.combo('c-freqband',{x:K.map(function(d){return d.k}),yName:'篇均阅读',y2Name:'中位阅读',y2Fmt:'{value}',
    series:[
      {name:'篇均阅读',type:'bar',data:K.map(function(d){return d.avg}),barWidth:'44%',
       itemStyle:{color:C.sage,borderRadius:[3,3,0,0]},label:{show:true,position:'insideTop',fontSize:9.5,color:'#fbfaf5',formatter:function(p){return fmt(p.value)}}},
      {name:'中位阅读',type:'line',yAxisIndex:1,data:K.map(function(d){return d.med}),smooth:true,
       lineStyle:{width:2.4,color:C.clay},itemStyle:{color:C.clay},symbolSize:6,label:{show:true,position:'right',distance:8,fontSize:10,color:C.clay,backgroundColor:'#fbfaf5',padding:[1,3],borderRadius:3,formatter:'{c}'}}
    ]});
})();
'''
CONCL='''
(function(){
  const items=[
    {i:'01',h:'节奏：3-4 篇/周，重点稿排周日或周一',p:'周日篇均 1,939、周一 1,674 最强，周四 1,044 最弱，差近一倍。周频次上 1 篇/周篇均最高（2,492）但不可持续，7 篇以上掉到 1,103；<b>3-4 篇/周是产量与效率的平衡点</b>。月发文量与单篇相关仅 −0.12，不必为"保效果"刻意减量。',e:'周日 <b>1,939</b> ｜ 周四 1,044 ｜ 3-4 篇/周 1,457'},
    {i:'02',h:'停更确实伤流量，2026 年是最危险的信号',p:'停更后恢复的第一篇篇均 1,190，比常规周低 13%、比高频周低 15%。更值得警惕的是节奏本身：低频周（≤1 篇）占比 2023-2025 稳定在 4-6%，<b>2026 年升到 18%</b>（49 周里 9 周），且 10-11 月连续断更。',e:'停更后首篇 <b>1,190</b> ｜ 2026 低频周 18%'},
    {i:'03',h:'重发可以继续，但只当补位、且要换内容而不是换标题',p:'27 篇重发，篇均 862 vs 新写 1,419（61%），打开率却有 92%——读者不排斥，是点开后发现看过了。前后 7 天中位 0.95、后续内容打开率 1.90% vs 基准 1.78%，<b>没有挤出效应</b>。',e:'篇均 <b>862 vs 1,419</b> ｜ 挤出中位 ×0.95'},
    {i:'04',h:'栏目按效率配资源，别按菜单位置配',p:'「定期招募」菜单 428 次占全部点击近四成，但招募类文章篇均仅 1,326；对话学者篇均 3,853（最高）、社会观察 2,409、稿件复盘 2,237，都在高效区间。入口热度与内容效率是两张不同的榜，考核要分开。',e:'招募菜单 <b>428</b> 次 / 内容 1,326 ｜ 对话学者 3,853'}
  ];
  document.getElementById('concl').innerHTML=items.map(function(o){
    return '<div class="cc"><div class="idx">FINDING '+o.i+'</div><h4>'+o.h+'</h4><p>'+o.p+'</p><div class="ev">'+o.e+'</div></div>';
  }).join('');
})();
'''

MENU_VARS = """
const MENU=D.menu.filter(function(m){return m.clicks>0});
const lv1={}; MENU.forEach(function(m){lv1[m.lv1]=(lv1[m.lv1]||0)+m.clicks});
const total=Object.values(lv1).reduce(function(a,b){return a+b},0);
"""

JS=("const D=window.__DATA__, C=CT.C, fmt=CT.fmt, pct=CT.pct;\n" + """
const R=D.repost;
document.getElementById('kpis').innerHTML=[
  {k:'3-4 篇/周',v:'1,457',n:'441 篇，产量与效率的平衡点',hi:true},
  {k:'周日篇均',v:'1,939',n:'最高；周四 1,044 最低'},
  {k:'停更后首篇',v:'1,190',n:'比常规周低 13%，比高频周低 15%',warn:true},
  {k:'2026 低频周',v:'18%',n:'2023-2025 仅 4-6%',warn:true}
].map(function(o){return '<div class="kpi'+(o.hi?' hi':'')+(o.warn?' warn':'')+'"><div class="k">'+o.k+'</div><div class="v">'+o.v+'</div><div class="n">'+o.n+'</div></div>'}).join('');
"""
    + chart_js(strip_decl(jm),'c-supply') + "\n" + WEEK_JS + FREQBAND_JS
    + "\n".join(chart_js(strip_concl(strip_decl(js_)),c) for c in ['c-freq','c-rhythm','c-lowyear','c-repost','c-repyear','c-window','c-spill','c-recmonth'])
    + MENU_VARS + "\n".join(chart_js(strip_decl(jn),c) for c in ['c-lv1','c-col','c-pareto','t-cmp'])
    + CONCL)

D={'supply':A['supply'],'supplyCorr':A['supply_corr'],'weekday':A['weekday'],'freq':F,
   'repost':S['repost'],'repostYear':S['repostYear'],'window':S['window'],'spill':S['spill'],
   'recruitMonth':A['recruit_month'],'menu':A['menu'],'columns':ALL['columns'],
   'contrib':A['column_contrib'],'kpi':B['kpi']}
body+=common.foot(D,JS)
common.write('04-strategy.html',body)
