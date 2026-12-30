'use strict';
const D=window.DEEPCAMP_DATA, X=window.DEEPCAMP_EXTRA, E=window.DEEPCAMP_ENH||{}, Q=window.DEEPCAMP_QUAL||{}, U=window.DEEPCAMP_UP||{};
const C={olive:'#66702f',oliveL:'#8f9954',clay:'#b4653f',wheat:'#d6c690',sage:'#9aa07a',brown:'#3d3b2e',muted:'#75735f',line:'#d9d5c3',bg:'#e8e5d6',card:'#fbfaf5'};
const P=[C.olive,C.clay,C.sage,C.wheat,C.oliveL,'#927e64','#3d3b2e','#c9a227'];
const $=s=>document.querySelector(s);
const fmt=(v,d=0)=>v==null||isNaN(v)?'—':Number(v).toLocaleString('zh-CN',{maximumFractionDigits:d});
const pct=(v,d=1)=>v==null||isNaN(v)?'—':Number(v).toFixed(d)+'%';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=s=>String(s??'').replace(/\s+/g,'');
const SCOPES={core:'原创采写',orig:'原创内容（采写+运营）',nonad:'剔除推广',all:'全部推文'};
const pages=[['index.html','整体总览','01'],['01-editorial.html','内容研究','02'],['02-distribution.html','传播分析','03'],['03-audience.html','读者画像','04'],['04-operations.html','运营分析','05'],['05-industry.html','行业观察','06'],['07-knowledge.html','采编知识','07']];
const REVISED_THEME={"all":[{"label":"采编方法与复盘","n":158,"read":249736,"avg":1581,"median":1118.5,"fans":2715,"share":21466,"fanRate":10.87,"shareRate":8.6,"comp":24.15,"compN":158,"compZero":1,"open":null,"openN":0},{"label":"媒体人与行业","n":144,"read":214197,"avg":1487,"median":null,"fans":2464,"share":15743,"fanRate":11.5,"shareRate":7.35,"comp":null,"compN":null,"compZero":null,"open":null,"openN":0},{"label":"其他内容","n":42,"read":22688,"avg":540,"median":452.5,"fans":155,"share":1352,"fanRate":6.83,"shareRate":5.96,"comp":29.62,"compN":42,"compZero":0,"open":null,"openN":0},{"label":"职业与成长","n":58,"read":115475,"avg":1991,"median":1709.5,"fans":1009,"share":6632,"fanRate":8.74,"shareRate":5.74,"comp":28.17,"compN":58,"compZero":0,"open":null,"openN":0},{"label":"社会与生活","n":48,"read":59870,"avg":1247,"median":815.0,"fans":378,"share":3553,"fanRate":6.31,"shareRate":5.93,"comp":33.18,"compN":48,"compZero":0,"open":null,"openN":0},{"label":"学术与知识","n":20,"read":66390,"avg":3320,"median":2295.0,"fans":789,"share":5005,"fanRate":11.88,"shareRate":7.54,"comp":27.58,"compN":20,"compZero":0,"open":null,"openN":0}],"2023":[{"label":"媒体人与行业","n":54,"read":65330,"avg":1210,"median":null,"fans":648,"share":4896,"fanRate":9.92,"shareRate":7.49,"comp":null,"compN":null,"compZero":null,"open":null,"openN":0},{"label":"采编方法与复盘","n":38,"read":57453,"avg":1512,"median":1162.0,"fans":559,"share":4532,"fanRate":9.73,"shareRate":7.89,"comp":24.93,"compN":38,"compZero":0,"open":null,"openN":0},{"label":"社会与生活","n":32,"read":31561,"avg":986,"median":724.5,"fans":237,"share":1983,"fanRate":7.51,"shareRate":6.28,"comp":34.23,"compN":32,"compZero":0,"open":null,"openN":0},{"label":"其他内容","n":14,"read":6753,"avg":482,"median":419.0,"fans":73,"share":469,"fanRate":10.81,"shareRate":6.95,"comp":30.93,"compN":14,"compZero":0,"open":null,"openN":0},{"label":"职业与成长","n":15,"read":27693,"avg":1846,"median":941,"fans":339,"share":1872,"fanRate":12.24,"shareRate":6.76,"comp":27.99,"compN":15,"compZero":0,"open":null,"openN":0},{"label":"学术与知识","n":9,"read":31073,"avg":3453,"median":2602,"fans":410,"share":2134,"fanRate":13.19,"shareRate":6.87,"comp":31.13,"compN":9,"compZero":0,"open":null,"openN":0}],"2024":[{"label":"采编方法与复盘","n":46,"read":58752,"avg":1277,"median":1007.0,"fans":359,"share":5396,"fanRate":6.11,"shareRate":9.18,"comp":24.88,"compN":46,"compZero":0,"open":null,"openN":0},{"label":"媒体人与行业","n":41,"read":58638,"avg":1430,"median":null,"fans":289,"share":3792,"fanRate":4.93,"shareRate":6.47,"comp":null,"compN":null,"compZero":null,"open":null,"openN":0},{"label":"社会与生活","n":13,"read":24240,"avg":1865,"median":995,"fans":98,"share":1230,"fanRate":4.04,"shareRate":5.07,"comp":30.63,"compN":13,"compZero":0,"open":null,"openN":0},{"label":"其他内容","n":2,"read":1496,"avg":748,"median":748.0,"fans":5,"share":69,"fanRate":3.34,"shareRate":4.61,"comp":18.48,"compN":2,"compZero":0,"open":null,"openN":0},{"label":"职业与成长","n":7,"read":12883,"avg":1840,"median":1884,"fans":74,"share":805,"fanRate":5.74,"shareRate":6.25,"comp":33.83,"compN":7,"compZero":0,"open":null,"openN":0},{"label":"学术与知识","n":6,"read":20875,"avg":3479,"median":1892.0,"fans":152,"share":1787,"fanRate":7.28,"shareRate":8.56,"comp":24.53,"compN":6,"compZero":0,"open":null,"openN":0}],"2025":[{"label":"采编方法与复盘","n":37,"read":76709,"avg":2073,"median":1107,"fans":969,"share":6401,"fanRate":12.63,"shareRate":8.34,"comp":26.48,"compN":37,"compZero":0,"open":null,"openN":0},{"label":"其他内容","n":14,"read":8211,"avg":586,"median":566.0,"fans":47,"share":537,"fanRate":5.72,"shareRate":6.54,"comp":32.03,"compN":14,"compZero":0,"open":null,"openN":0},{"label":"媒体人与行业","n":28,"read":54518,"avg":1947,"median":null,"fans":1015,"share":4426,"fanRate":18.62,"shareRate":8.12,"comp":null,"compN":null,"compZero":null,"open":null,"openN":0},{"label":"职业与成长","n":17,"read":34065,"avg":2004,"median":1771,"fans":317,"share":1843,"fanRate":9.31,"shareRate":5.41,"comp":32.68,"compN":17,"compZero":0,"open":null,"openN":0},{"label":"学术与知识","n":4,"read":13790,"avg":3448,"median":2357.5,"fans":223,"share":1054,"fanRate":16.17,"shareRate":7.64,"comp":22.65,"compN":4,"compZero":0,"open":null,"openN":0},{"label":"社会与生活","n":1,"read":1682,"avg":1682,"median":1682,"fans":23,"share":189,"fanRate":13.67,"shareRate":11.24,"comp":34.7,"compN":1,"compZero":0,"open":null,"openN":0}],"2026":[{"label":"采编方法与复盘","n":37,"read":56822,"avg":1536,"median":1146,"fans":828,"share":5137,"fanRate":14.57,"shareRate":9.04,"comp":20.12,"compN":37,"compZero":1,"open":null,"openN":0},{"label":"职业与成长","n":19,"read":40834,"avg":2149,"median":1862,"fans":279,"share":2112,"fanRate":6.83,"shareRate":5.17,"comp":22.19,"compN":19,"compZero":0,"open":null,"openN":0},{"label":"媒体人与行业","n":21,"read":35711,"avg":1701,"median":null,"fans":512,"share":2629,"fanRate":14.34,"shareRate":7.36,"comp":null,"compN":null,"compZero":null,"open":null,"openN":0},{"label":"其他内容","n":12,"read":6228,"avg":519,"median":392.5,"fans":30,"share":277,"fanRate":4.82,"shareRate":4.45,"comp":27.13,"compN":12,"compZero":0,"open":null,"openN":0},{"label":"社会与生活","n":2,"read":2387,"avg":1194,"median":1193.5,"fans":20,"share":151,"fanRate":8.38,"shareRate":6.33,"comp":32.15,"compN":2,"compZero":0,"open":null,"openN":0},{"label":"学术与知识","n":1,"read":652,"avg":652,"median":652,"fans":4,"share":30,"fanRate":6.13,"shareRate":4.6,"comp":33.6,"compN":1,"compZero":0,"open":null,"openN":0}]};
const chartInstances=[];
// V15: fit short charts to the phone; scroll/expand only the dense charts.
const MOBILE_CHART_WIDTHS={
  'ed-matrix':500,'ed-heat':410,'ed-life':500,'ed-titletypes':440,'ed-titlelen':420,
  'ed-length':400,'ed-corr':420,'ed-model':450,'ed-shift':390,'ed-term':410,
  'ed-punct':420,'ed-density':390,'ed-densmatrix':430,'ed-opener':480,
  'ed-pareto':520,'ed-theme':440,'ed-series':480,'ed-forms':420,
  'ds-monthly':650,'au-fan':420,'op-phases':420,'op-weekcal':700,'op-monthly':720,
  'in-topic':440
};
const EXPAND_CHARTS=new Set(['ed-matrix','ed-heat','ed-life','ed-series','ed-densmatrix','ed-pareto','ds-channel','ds-monthly','op-weekcal','op-monthly','in-topic']);
const DENSE_TIPS=new Set(['ed-life','ed-series','ds-channel','in-topic']);
const mobileChartQuery=window.matchMedia('(max-width:600px)');
const chartOriginalOptions=new WeakMap();
let expandedChart=null, chartDialog=null;
function closeExpandedChart(){
  if(!expandedChart)return;
  const {frame,placeholder,readout,readoutPlaceholder,button}=expandedChart;
  placeholder.replaceWith(frame);
  if(readout&&readoutPlaceholder)readoutPlaceholder.replaceWith(readout);
  expandedChart=null;
  if(chartDialog.open)chartDialog.close();
  document.documentElement.classList.remove('chart-view-open');
  const inst=echarts.getInstanceByDom(frame.querySelector('.chart'));
  if(inst&&!inst.isDisposed()){
    inst.resize();
    const opt=chartOriginalOptions.get(inst);
    if(opt)inst.setOption(mobileChartOption(opt,inst.getDom()),true);
  }
  button?.focus({preventScroll:true});
}
function expandChart(el,button){
  if(expandedChart)closeExpandedChart();
  const frame=el.parentElement;
  if(!frame.classList.contains('chart-mobile-frame'))return;
  if(!chartDialog){
    chartDialog=document.createElement('dialog');chartDialog.className='chart-viewer';
    chartDialog.setAttribute('aria-labelledby','chart-view-title');
    chartDialog.innerHTML='<div class="chart-view-head"><h3 id="chart-view-title"></h3><button type="button" class="minor-btn" aria-label="关闭放大图表">关闭</button></div><div class="chart-view-body"></div>';
    document.body.append(chartDialog);
    chartDialog.querySelector('button').onclick=closeExpandedChart;
    chartDialog.addEventListener('cancel',e=>{e.preventDefault();closeExpandedChart();});
    chartDialog.addEventListener('close',()=>{if(expandedChart)closeExpandedChart();});
  }
  const placeholder=document.createElement('div');placeholder.style.height=frame.offsetHeight+'px';placeholder.setAttribute('aria-hidden','true');frame.before(placeholder);
  const readout=frame.nextElementSibling?.classList.contains('chart-readout')?frame.nextElementSibling:null;
  const readoutPlaceholder=readout?document.createElement('div'):null;
  if(readout){readoutPlaceholder.style.height=readout.offsetHeight+'px';readoutPlaceholder.setAttribute('aria-hidden','true');readout.before(readoutPlaceholder);}
  chartDialog.querySelector('h3').textContent=el.closest('.card')?.querySelector('h3')?.textContent||'图表详情';
  expandedChart={frame,placeholder,readout,readoutPlaceholder,button};
  const body=chartDialog.querySelector('.chart-view-body');body.replaceChildren(frame);
  if(readout)body.append(readout);
  chartDialog.showModal();
  document.documentElement.classList.add('chart-view-open');
  const inst=echarts.getInstanceByDom(el);
  if(inst&&!inst.isDisposed()){
    inst.resize();
    const opt=chartOriginalOptions.get(inst);
    if(opt)inst.setOption(mobileChartOption(opt,el),true);
  }
}
function prepareChartFrame(el,id){
  const w=MOBILE_CHART_WIDTHS[id],expand=EXPAND_CHARTS.has(id),dense=DENSE_TIPS.has(id);
  if((!w&&!expand&&!dense)||el.parentElement.classList.contains('chart-mobile-frame'))return;
  const frame=document.createElement('div');frame.className='chart-mobile-frame';
  if(w)frame.style.setProperty('--chart-mobile-width',w+'px');
  const tools=document.createElement('div');tools.className='chart-mobile-tools';tools.hidden=true;
  const hint=document.createElement('span');hint.className='chart-touch-hint';tools.append(hint);
  if(expand&&typeof HTMLDialogElement!=='undefined'&&typeof HTMLDialogElement.prototype.showModal==='function'){
    const button=document.createElement('button');button.type='button';button.className='minor-btn chart-expand';
    button.textContent='放大查看';button.onclick=()=>expandChart(el,button);tools.append(button);
  }
  el.before(tools,frame);frame.appendChild(el);
  if(dense){
    const readout=document.createElement('div');readout.className='chart-readout';
    readout.hidden=true;readout.setAttribute('role','status');frame.after(readout);
  }
  const check=()=>{
    const scroll=frame.clientWidth>0&&el.offsetWidth>frame.clientWidth+1;
    tools.hidden=!(mobileChartQuery.matches&&(scroll||expand));
    hint.textContent=scroll?(dense?'↔ 横滑 · 点击查看数据':'↔ 横滑查看完整图表'):(dense?'点击查看数据':'');
  };
  if(window.ResizeObserver){const ro=new ResizeObserver(check);ro.observe(el);ro.observe(frame);}
  mobileChartQuery.addEventListener('change',check);check();
}
function mobileChartOption(opt,el){
  if(!mobileChartQuery.matches)return opt;
  const id=el.id,large=!!el.closest('.chart-viewer');
  let result={...opt};
  // Leave axes/data/colors unchanged; adjust only chart geometry and label sizes on narrow screens.
  if(!large&&opt.grid&&!Array.isArray(opt.grid)){
    const compact=['ovAnnual','ds-channel','ds-two','ed-densyear','ds-seo-year','in-ai-years','au-active','op-low'];
    if(compact.includes(id)){
      const dual=Array.isArray(opt.yAxis);
      result.grid={...opt.grid,left:id==='ds-seo-year'?49:42,right:dual?42:12,top:id==='ds-channel'?86:Math.max(opt.grid.top||0,dual?58:32),bottom:Math.max(opt.grid.bottom||0,34),containLabel:id==='ds-seo-year'};
      const axis=a=>({...a,axisLabel:{...a.axisLabel,fontSize:11,hideOverlap:true}});
      if(opt.xAxis)result.xAxis=Array.isArray(opt.xAxis)?opt.xAxis.map(axis):axis(opt.xAxis);
      if(opt.yAxis)result.yAxis=Array.isArray(opt.yAxis)?opt.yAxis.map(axis):axis(opt.yAxis);
      if(opt.legend&&!Array.isArray(opt.legend))result.legend={...opt.legend,textStyle:{...opt.legend.textStyle,fontSize:11},itemWidth:10,itemGap:6};
      if(id==='ds-channel'){
        result.grid={...result.grid,left:40,right:8,top:(el.clientWidth||340)<320?76:66};
        result.legend={...result.legend,width:'100%',left:'center',top:2,type:'plain',itemWidth:10,itemGap:6,textStyle:{...result.legend?.textStyle,fontSize:10}};
        result.series=opt.series.map(a=>({...a,barWidth:'72%',label:{...a.label,fontSize:9}}));
      }else if(dual){
        result.series=opt.series.map(a=>a.label?({...a,label:{...a.label,fontSize:10},labelLayout:{hideOverlap:true}}):a);
      }
    }
    // Simple horizontal bars: reserve the label area and keep enough plot room.
    if(!Array.isArray(opt.yAxis)&&opt.yAxis?.type==='category'&&opt.xAxis?.type==='value'&&!MOBILE_CHART_WIDTHS[id]){
      const w=el.clientWidth||340, left=Math.min(opt.grid.left||98,Math.round(w*.37));
      result.grid={...opt.grid,left,right:Math.min(opt.grid.right||46,Math.round(w*.20))};
      result.yAxis={...opt.yAxis,axisLabel:{...opt.yAxis.axisLabel,fontSize:11,width:Math.max(40,left-10),overflow:'truncate'}};
    }
  }
  const tip=opt.tooltip;if(!tip)return result;
  const dense=DENSE_TIPS.has(id),frame=el.parentElement,readout=frame.nextElementSibling;
  const inline=dense&&!large&&readout?.classList.contains('chart-readout')&&typeof tip.formatter==='function';
  if(!large&&dense&&readout?.classList.contains('chart-readout')){
    readout.hidden=true;readout.replaceChildren();
  }
  const format=inline?function(...args){
    const html=tip.formatter.apply(this,args);
    // Reuse the chart's existing local formatter so both display modes report the same values.
    const lines=String(html).split(/<br\s*\/?\s*>/i);
    readout.innerHTML=lines.length>1?'<div class="chart-readout-title">'+lines[0]+'</div><div class="chart-readout-values'+(id==='ed-series'?' one-column':'')+'">'+lines.slice(1).map(x=>'<div>'+x+'</div>').join('')+'</div>':html;
    readout.hidden=false;return html;
  }:tip.formatter;
  result.tooltip={...tip,formatter:format,triggerOn:window.matchMedia('(pointer:coarse)').matches?'click':'mousemove|click',
    position:tip.position||((point,params,dom,rect,size)=>{
      const scroll=frame.classList.contains('chart-mobile-frame')?frame.scrollLeft:0;
      const visible=frame.classList.contains('chart-mobile-frame')?frame.clientWidth:el.clientWidth;
      const x=Math.max(scroll+3,Math.min(point[0]+10,scroll+visible-size.contentSize[0]-3));
      const y=Math.max(3,Math.min(point[1]-size.contentSize[1]-9,el.clientHeight-size.contentSize[1]-3));
      return [x,y];
    }),extraCssText:(tip.extraCssText||'')+';max-width:min(290px,82vw);white-space:normal;overflow-wrap:anywhere;line-height:1.5;'+(inline?'visibility:hidden!important;pointer-events:none!important;':'max-height:min(62vh,360px);overflow-y:auto;'),enterable:!inline,textStyle:{...tip.textStyle,fontSize:12}};
  return result;
}
mobileChartQuery.addEventListener('change',()=>{
  if(!mobileChartQuery.matches&&expandedChart)closeExpandedChart();
  document.querySelectorAll('.chart-readout').forEach(d=>{d.hidden=true;d.replaceChildren();});
  requestAnimationFrame(()=>chartInstances.forEach(c=>{
    if(c.isDisposed()||!c.getDom().isConnected)return;
    const opt=chartOriginalOptions.get(c);if(opt){c.resize();c.setOption(mobileChartOption(opt,c.getDom()),true);}
  }));
});
function mk(id,opt){const el=document.getElementById(id); if(!el||!window.echarts) return; prepareChartFrame(el,id); let c=echarts.getInstanceByDom(el); if(!c) c=echarts.init(el); if(opt.grid&&!Array.isArray(opt.grid)&&['ds-seo-year','ed-opener','op-monthly'].includes(id)){opt.grid.containLabel=true;} chartOriginalOptions.set(c,opt); c.setOption(mobileChartOption(opt,c.getDom()),true); if(!chartInstances.includes(c))chartInstances.push(c);}
window.addEventListener('resize',()=>chartInstances.forEach(c=>{try{if(!c.isDisposed()&&c.getDom().isConnected)c.resize()}catch(e){}}));
function ax(o){return Object.assign({axisLine:{lineStyle:{color:C.line}},axisTick:{show:false},axisLabel:{color:C.muted,fontSize:12},splitLine:{lineStyle:{color:'#eceae0'}}},o||{});}
function tt(o){return Object.assign({backgroundColor:'#fbfaf5',borderColor:C.line,borderWidth:1,textStyle:{color:'#3d3b2e',fontSize:13},confine:true},o||{});}
function table(el,cols,rows){const e=document.querySelector(el); if(!e) return; e.innerHTML='<div class="tbl-wrap"><table><thead><tr>'+cols.map(c=>'<th'+(c.num?' class="num"':'')+'>'+c.label+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+cols.map(c=>'<td'+(c.num?' class="num"':'')+'>'+(c.fmt?c.fmt(r[c.key],r):esc(r[c.key]??'—'))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';}
function tableHTML(head,rows){return '<div class="tbl-wrap"><table><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';}
function sec(id,title,tag,desc,html){return '<section id="'+id+'"><div class="sec-h"><h2>'+title+'</h2>'+(tag?'<span class="tag '+tagCls(tag)+'">'+tag+'</span>':'')+'<span class="desc">'+(desc||'')+'</span></div>'+html+'</section>';}
function tagCls(t){if(!t)return '';if(t.indexOf('发现')>=0||t.indexOf('数据')>=0)return 'data';if(t.indexOf('案例')>=0||t.indexOf('方法')>=0||t.indexOf('解释')>=0)return 'case';if(t.indexOf('建议')>=0)return 'advice';return '';}
function badge(t){return '<span class="lab-tag '+tagCls(t)+'">'+t+'</span>';}
function card(title,hint,id,cls,note){return '<div class="card"><h3>'+title+'</h3>'+(hint?'<div class="hint">'+hint+'</div>':'')+'<div id="'+id+'" class="chart '+(cls||'')+'"></div>'+(note?'<div class="note">'+note+'</div>':'')+'</div>';}
function art(n){return U.articles&&U.articles[String(n)]?U.articles[String(n)]:null;}
function artLink(n,label){const a=art(n); if(!a) return esc('第'+n+'篇'); return '<button type="button" class="art-link" data-art="'+a.n+'">'+esc(label||('第'+a.n+'篇'))+'</button>';}
function artRef(n){const a=art(n); if(!a) return '第'+n+'篇'; return artLink(n,'第'+a.n+'篇 · '+a.date)+'《'+esc(a.title)+'》';}
function srcRef(s){return artRef(s.n);}
function attrText(n){return (U.attrib&&U.attrib[String(n)])||(art(n)?art(n).title:'原文资料');}
function attrLink(n){return '<button type="button" class="art-link" data-art="'+n+'">'+esc(attrText(n))+'</button>';}
function attrRef(n){const a=art(n); return attrLink(n)+(a?'《'+esc(a.title)+'》':'');}
function heatColor(v,min,max){const t=Math.max(0,Math.min(1,(v-min)/Math.max(1e-6,max-min)));const pal=[[247,241,222],[234,216,168],[223,185,120],[207,149,92],[188,115,71],[169,90,53]];const x=t*(pal.length-1),i=Math.min(pal.length-2,Math.floor(x)),k=x-i;const c=pal[i].map((a,j)=>Math.round(a+(pal[i+1][j]-a)*k));return 'rgb('+c.join(',')+')';}
function detail(title,body,open){return '<details class="fold"'+(open?' open':'')+'><summary>'+esc(title)+'</summary><div class="fold-body">'+body+'</div></details>';}
function kpi(html){return '<div class="kpis">'+html+'</div>';}
function kpiItem(k,v,n,hi){return '<div class="kpi'+(hi?' hi':'')+'"><div class="k">'+k+'</div><div class="v">'+v+'</div>'+(n?'<div class="n">'+n+'</div>':'')+'</div>';}
function jump(url,label){return '<a class="jump" href="'+url+'">'+label+' →</a>';}

const GLOSS=[
 ['篇均阅读','全部文章的阅读人数合计 ÷ 篇数，会被少数爆文拉高。'],
 ['中位阅读','文章按阅读量排序后的中间位置数值（偶数篇取中间两项的平均值），较少受到极端值影响。'],
 ['完读率','逐篇后台完读率的算术平均：打开文章的人里读到文末的比例。'],
 ['千读关注','每 1,000 次阅读带来多少个关注 = 阅读后关注人数 ÷ 阅读人数 × 1000。'],
 ['相关系数','两个指标一起变大或变小的程度，−1 到 +1；只说明一起变，不等于因果。'],
 ['数字密度','正文每 1,000 个字符里出现几个数字，年份、金额、人数、比例都算。'],
 ['回归模型','控制年份、栏目、内容类别后观察写作特征与完读率的关系；横线为 95% 置信区间，跨 0 表示方向不确定。'],
 ['首享率','旧后台字段：文章首次分享次数 ÷ 消息阅读次数，覆盖 2023–2025 年 11 月前。'],
 ['放大系数','每次分享平均带来的阅读次数；数值变小表示转出去后点开的人变少。'],
 ['低频周','完整自然周（周一至周日）只发了 0–1 篇；0 篇为停更。'],
 ['可统计文本','原创采写中匹配正文并清理文末推荐、署名与无有效正文记录后，可供正文形式与关键词统计的样本。'],
 ['爆文窗口','按全部 723 篇阅读人数最高的 10 篇选取；比较发布前 7 天与发布后 7 天的账号日均阅读。'],
 ['常读用户','公众号后台定义的“经常阅读”的读者，不等于真实留存用户。']
];

function renderShell(){
  const rp=document.body.dataset.page; const page=rp.indexOf('.html')>=0?rp:rp+'.html';
  $('#nav').innerHTML=pages.map(p=>'<a href="'+p[0]+'" class="'+(p[0]===page?'on':'')+'">'+p[1]+'</a>').join('');
  const mobileNav=document.createElement('div');mobileNav.className='mobile-navigation';
  mobileNav.innerHTML='<b>深度训练营 · 内容观察</b><select aria-label="切换研究栏目">'+pages.map(p=>'<option value="'+p[0]+'"'+(p[0]===page?' selected':'')+'>'+p[1]+'</option>').join('')+(page==='06-method.html'?'<option value="06-method.html" selected>说明</option>':'')+'</select>';
  $('#nav .on')?.setAttribute('aria-current','page');
  $('#nav').appendChild(mobileNav);mobileNav.querySelector('select').onchange=e=>{location.href=e.target.value;};
  const g=$('#glossary'); if(g) g.innerHTML='<details class="gloss"><summary>名词速查：看不懂指标名，点这里展开</summary><div class="g-body">'+GLOSS.map(x=>'<div><b>'+x[0]+'</b>：'+x[1]+'</div>').join('')+'</div></details>';
  if(!document.getElementById('readbar')){const d=document.createElement('div');d.id='readbar';document.body.appendChild(d);}
  if(!document.getElementById('totop')){const b=document.createElement('button');b.id='totop';b.type='button';b.innerHTML='<span class="top-label">顶部</span><span class="top-arrow" aria-hidden="true">↑</span>';b.setAttribute('aria-label','返回顶部');document.body.appendChild(b);b.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});}
  if(!document.getElementById('artmodal')){const m=document.createElement('div');m.id='artmodal';m.className='modal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','原文资料');m.setAttribute('aria-hidden','true');m.innerHTML='<div class="modal-sheet"><button class="modal-x" type="button" aria-label="关闭">×</button><div id="artmodal-body"></div></div>';document.body.appendChild(m);m.addEventListener('click',e=>{if(e.target===m||e.target.classList.contains('modal-x')) closeModal();});}
  window.addEventListener('scroll',()=>{const h=document.documentElement;const max=h.scrollHeight-h.clientHeight;const r=max>0?Math.min(100,h.scrollTop/max*100):0;const rb=document.getElementById('readbar');if(rb) rb.style.width=r+'%';const t=document.getElementById('totop');if(t) t.classList.toggle('show',h.scrollTop>400);},{passive:true});
  document.addEventListener('keydown',e=>{
    const modal=document.getElementById('artmodal');if(!modal?.classList.contains('show'))return;
    if(e.key==='Escape'){closeModal();return;}
    if(e.key==='Tab'){
      const stops=[...modal.querySelectorAll('button:not([disabled]),a[href]')];
      const first=stops[0],last=stops[stops.length-1];
      if(e.shiftKey&&(document.activeElement===first||!modal.contains(document.activeElement))){e.preventDefault();last?.focus();}
      else if(!e.shiftKey&&(document.activeElement===last||!modal.contains(document.activeElement))){e.preventDefault();first?.focus();}
    }
  });
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.art-link');if(b){openArticle(+b.dataset.art);}});
}
let articleFocus=null;
function closeModal(){const m=document.getElementById('artmodal');if(m){m.classList.remove('show');m.setAttribute('aria-hidden','true');}
  document.documentElement.classList.remove('article-open');articleFocus?.focus({preventScroll:true});articleFocus=null;
}
function openArticle(n){
  const a=art(n); if(!a) return;
  const groups=[];
  (U.internalCases||[]).forEach(c=>{if((c.final&&c.final.n===n)||(c.review&&c.review.n===n)) groups.push({p:'07-knowledge.html#ed-6',label:'采编知识 · 内部采编实践',t:'案例 '+c.id+'：'+c.question});});
  (U.knowledge48||[]).forEach(k=>{if(k.nums.indexOf(n)>=0) groups.push({p:'07-knowledge.html#in-kb',label:'采编案例知识库',t:'问题 '+k.id+'：'+k.question});});
  (U.institutions||[]).forEach(o=>{if((o.articles||[]).some(x=>x.n===n)) groups.push({p:'07-knowledge.html#in-inst',label:'媒体机构案例档案',t:o.name});});
  (Q.aiAngles||[]).forEach(o=>{if((o.cases||[]).some(c=>c.n===n)) groups.push({p:'05-industry.html#in-ai',label:'AI 与新闻生产',t:o.title});});
  (Q.careerPaths||[]).forEach(o=>{if((o.cases||[]).some(c=>c.n===n)) groups.push({p:'05-industry.html#in-career',label:'新闻职业流动',t:o.title});});
  (Q.ideals||[]).forEach(o=>{if((o.cases||[]).some(c=>c.n===n)) groups.push({p:'05-industry.html#in-career',label:'新闻理想',t:o.title});});
  (U.caseComparisons||[]).forEach(o=>{if(o.nums.indexOf(n)>=0) groups.push({p:'07-knowledge.html#in-compare',label:'案例对读',t:o.title});});
  if((D.seo||[]).some(s=>norm(s.label)===norm(a.title))) groups.push({p:'02-distribution.html#ds-4',label:'传播分析 · 长期内容资产',t:'进入搜索来源榜单 15 条记录'});
  if(n===637) groups.unshift({p:'01-editorial.html#ed-5',label:'内容研究 · 正文统计分析',t:'长报道结构、篇幅与阅读表现'});
  (D.seo||[]).forEach(s=>{}); // keep base lookup simple
  const html='<div class="modal-eyebrow">原文资料 · 篇号 '+n+'</div><h3>'+esc(a.title)+'</h3><button type="button" class="minor-btn copy-title">复制完整标题</button><div class="modal-meta">'+a.date+(a.column?' · 栏目：'+a.column:'')+(a.category?' · '+a.category:'')+(a.read?' · 阅读 '+fmt(a.read):'')+'</div>'+
    '<p class="modal-note">没有可用的公开原文链接时，保留篇号、日期和完整标题；同一篇文章的基础资料在全站只保存一份。</p>'+
    (groups.length?'<h4>涉及的其他研究内容</h4><div class="rel-list">'+groups.map(g=>'<a href="'+g.p+'"><span>'+esc(g.label)+'</span>'+esc(g.t)+'</a>').join('')+'</div>':'');
  document.getElementById('artmodal-body').innerHTML=html;
  document.querySelector('#artmodal-body .copy-title').onclick=async function(){
    try {
      if(navigator.clipboard&&window.isSecureContext) await navigator.clipboard.writeText(a.title);
      else {
        const t=document.createElement('textarea');t.value=a.title;t.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(t);t.select();
        let ok=false;try{ok=document.execCommand('copy');}finally{t.remove();}
        if(!ok)throw new Error('copy');
      }
      this.textContent='已复制';
    } catch(e){this.textContent='复制失败，请手动选取标题';}
  };
  const modal=document.getElementById('artmodal');articleFocus=document.activeElement;
  modal.classList.add('show');modal.setAttribute('aria-hidden','false');
  document.documentElement.classList.add('article-open');
  modal.querySelector('.modal-sheet').scrollTop=0;modal.querySelector('.modal-x').focus({preventScroll:true});
}
let chapterTrackingCleanup=null;
function setHead(meta,subnav){
  $('#eyebrow').textContent=meta.eyebrow; $('#h1').textContent=meta.h1; $('#sub').innerHTML=meta.sub; $('#lede').innerHTML=meta.lede;
  $('#subnav').innerHTML=subnav&&subnav.length?'<div class="subnav"><div class="subnav-in"><span class="lab">本页</span>'+subnav.map(s=>'<a href="#'+s[0]+'">'+s[1]+'</a>').join('')+'</div></div>':'';
  if(subnav&&subnav.length){
    const mobile=document.createElement('div');mobile.className='mobile-sections';
    mobile.innerHTML='<label for="mobile-section">本页章节</label><select id="mobile-section"><option value="">选择章节</option>'+subnav.map(s=>'<option value="'+esc(s[0])+'">'+esc(s[1])+'</option>').join('')+'</select>';
    $('#subnav .subnav').appendChild(mobile);
    const select=mobile.querySelector('select');
    if(location.hash&&subnav.some(s=>'#'+s[0]===location.hash))select.value=location.hash.slice(1);
    select.onchange=()=>{if(select.value)location.hash=select.value;};
    if(chapterTrackingCleanup)chapterTrackingCleanup();
    let scheduled=false,disposed=false;
    const nav=document.querySelector('.nav'),wrap=document.querySelector('#subnav'),links=[...wrap.querySelectorAll('.subnav-in a')];
    const update=()=>{
      scheduled=false;if(disposed)return;
      const navH=Math.ceil(nav.getBoundingClientRect().height),subH=Math.ceil(wrap.getBoundingClientRect().height);
      document.documentElement.style.setProperty('--topnav-h',navH+'px');
      document.documentElement.style.setProperty('--sectionnav-h',subH+'px');
      const line=navH+subH+24;
      const sections=subnav.map(([id])=>document.getElementById(id)).filter(Boolean);
      let current='',closestTop=-Infinity;
      for(const sec of sections){const top=sec.getBoundingClientRect().top;if(top<=line&&top>closestTop){current=sec.id;closestTop=top;}}
      if(select.value!==current)select.value=current;
      links.forEach(a=>{const active=a.hash==='#'+current;a.classList.toggle('on-section',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
    };
    const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update);}};
    const observer=window.ResizeObserver?new ResizeObserver(schedule):null;
    observer?.observe(nav);observer?.observe(wrap);
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    select.addEventListener('blur',schedule);
    chapterTrackingCleanup=()=>{disposed=true;observer?.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);};
    schedule();
  }
}
function hbar(id,cats,vals,opt){opt=opt||{};const max=Math.max.apply(null,vals.map(v=>Math.abs(v)||0))||1;mk(id,{tooltip:tt({trigger:'axis',axisPointer:{type:'shadow'},formatter:p=>'<b>'+cats[p[0].dataIndex]+'</b><br/>'+p[0].marker+opt.name+' '+fmt(p[0].value,opt.dec||0)+(opt.unit||'')}),grid:{left:opt.left||98,right:opt.right||52,top:14,bottom:26},xAxis:ax({type:'value',max:opt.max||undefined,splitNumber:4,axisLabel:{color:C.muted,fontSize:11}}),yAxis:ax({type:'category',data:cats,axisLabel:{color:C.brown,fontSize:12,interval:0},splitLine:{show:false}}),series:[{type:'bar',data:vals,barWidth:'58%',itemStyle:{color:opt.color||C.olive,borderRadius:[0,3,3,0]},label:{show:true,position:'right',fontSize:12,color:C.muted,formatter:p=>fmt(p.value,opt.dec||0)+(opt.unit||'')}}]});}

/* ================= 总览 ================= */
function renderOverview(){
  setHead({eyebrow:'01 / 整体总览',h1:'深度训练营 · 内容观察',sub:'2023-01-01 — 2026-12-14 ｜ 723 篇公众号推文 ｜ 719 篇原文档案',
    lede:'从内容生产、传播表现、读者行为、组织运营四个方面观察深度训练营 2023—2026 年的公众号内容，并通过记者访谈、编辑手记和稿件复盘整理新闻行业观察与采编实践经验。<br>定量数据与定性案例分开标注；2026 年数据截至 <b>12 月 14 日</b>，跨年度比较优先使用同期口径。'},
    [['ov-scope','研究范围'],['ov-1','核心数据'],['ov-find','核心发现'],['ov-annual','年度趋势'],['ov-mods','专题入口'],['ov-method','研究说明']]);
  const html=
    '<section id="ov-scope"><div class="sec-h"><h2>研究范围</h2><span class="tag data">研究对象</span><span class="desc">2023-01-01 至 2026-12-14</span></div>'+
      '<div class="card overview-scope-card"><div class="note" style="border-top:none;margin-top:0;padding-top:0">本研究以深度训练营 2023 年 1 月 1 日至 2026 年 12 月 14 日期间的 <b>723 篇公众号推文</b>及 <b>719 篇原文档案</b>为基础。</div></div></section>'+
    '<section id="ov-1"><div class="sec-h"><h2>核心数据</h2><span class="tag data">数据发现</span><span class="desc">默认原创采写口径 · 可切换口径与年份</span></div>'+
      '<div class="card"><div class="filters" style="margin-top:0"><div class="field"><label for="ovScope">统计口径</label><select id="ovScope">'+Object.keys(SCOPES).map(k=>'<option value="'+k+'"'+(k==='core'?' selected':'')+'>'+SCOPES[k]+'</option>').join('')+'</select></div>'+
      '<div class="field"><label for="ovYear">发表年份</label><select id="ovYear"><option value="all">2023–2026</option><option>2023</option><option>2024</option><option>2025</option><option>2026</option></select></div><div class="scope-note" id="ovScopeNote"></div></div>'+
      '<div id="ovKpis"></div>'+
      '<details class="fold" id="ovMore"><summary>展开明细：篇均阅读、分享人数、分享人数比</summary><div class="fold-body" id="ovMoreBody"></div></details></div></section>'+
    '<section id="ov-find"><div class="sec-h"><h2>重要研究发现</h2><span class="tag data">数据发现</span><span class="desc">五项结论，均可进入对应专题</span></div><div class="findings" id="ovFindings"></div></section>'+
    '<section id="ov-annual"><div class="sec-h"><h2>年度同期趋势</h2><span class="tag data">数据发现</span><span class="desc">原创采写 · 每年截至 12 月 14 日</span></div>'+
      '<div class="card"><h3>发文量与阅读表现</h3><div class="hint">每年 1 月 1 日至 12 月 14 日同期口径；柱 = 发文篇数，线 = 篇均阅读与阅读中位数</div><div id="ovAnnual" class="chart tall"></div><div id="ovAnnualTable"></div><div class="note">历史文章拥有更长阅读积累时间，近期文章的累计阅读仍可能增长。即使采用每年截至 12 月 14 日的同期口径，也不能完全消除阅读积累时间不同带来的影响。</div><details class="fold"><summary>稳健性检查：剔除年度最高阅读文章后，中位阅读趋势是否成立</summary><div class="fold-body" id="ov-robust"></div></details></div></section>'+
    '<section id="ov-mods"><div class="sec-h"><h2>专题入口</h2><span class="tag data">导航</span><span class="desc">七个研究部分</span></div><div class="mods">'+
      [['01-editorial.html','02','内容研究','内容主题、栏目演变、标题与正文研究。','专业主题供给 64.3% / 学术阅读贡献 9.1%'],
       ['02-distribution.html','03','传播分析','渠道结构、分享机制、爆文研究与长期内容资产。','搜索与推荐合计 37.98%'],
       ['03-audience.html','04','读者画像','用户结构、阅读活跃、关注行为与主动需求。','常读 4,388 → 3,670'],
       ['04-operations.html','05','运营分析','招募与组织内容、生产稳定性、资源配置建议、深度重温。','2026 低频周 18.37%'],
       ['05-industry.html','06','行业观察','四年议题变化、AI 与新闻生产、职业流动与专业价值。','481 篇可统计文本'],
       ['07-knowledge.html','07','采编知识','机构档案、采编知识库、案例对读与内部采编实践。','48 个问题 / 32 篇来源']].map(m=>'<a class="mod" href="'+m[0]+'"><span class="num">'+m[1]+'</span><h3>'+m[2]+'</h3><p>'+m[3]+'</p><span class="k">'+m[4]+'</span></a>').join('')+'</div></section>'+
    '<section id="ov-method"><div class="sec-h"><h2>研究说明</h2><span class="tag method">研究方法</span><span class="desc">口径、样本与边界</span></div>'+
      '<div class="card"><div class="note" style="border-top:none;margin-top:0;padding-top:0">定量部分基于后台发表记录、原文档案与每日渠道数据；定性部分来自记者访谈、编辑手记与稿件复盘。完整的四种口径、样本关系、定性分类和统计边界见说明页。</div><details class="fold"><summary>展开研究样本与边界概览</summary><div class="fold-body"><ul><li>定量：基于 723 条后台发表记录、719 篇正文档案与每日渠道数据；原创采写默认口径 498 篇，匹配正文 488 篇，清理后可统计文本 481 篇，回归样本 486 篇。</li><li>定性：语境检查覆盖人工智能相关 93 篇命中文章、职业相关词表 41 篇命中文章，并结合记者访谈、编辑手记和稿件复盘做案例比较；未对全部 481 篇完成人工语义编码。</li><li>关键词命中不等于文章主题，也不代表整个新闻行业的实际变化；案例为目的性抽样，不能推算行业比例。</li><li>观察性统计只说明关联，不宣称因果；小样本、部分年度与字段变化均单独标注。</li></ul></div></details><div style="margin-top:10px">'+jump('06-method.html','查看说明')+'</div></div></section>';
  $('#content').innerHTML=html;
  const kpis=()=>{
    const sc=$('#ovScope').value, yr=$('#ovYear').value; const agg=D.agg[sc][yr]||D.agg[sc].all; const k=agg.kpi;
    $('#ovScopeNote').innerHTML='当前口径：<b>'+SCOPES[sc]+'</b>；年份：<b>'+(yr==='all'?'2023–2026':yr==='2026'?'2026（截至 12 月 14 日）':yr)+'</b>。默认展示原创采写口径。';
    $('#ovKpis').innerHTML=kpi(kpiItem('原创采写'===SCOPES[sc]?'原创采写':'篇数',fmt(k.n)+' 篇','当前口径文章数',true)+
      kpiItem('累计阅读',fmt(k.read),'各篇阅读人数加总')+
      kpiItem('阅读中位数',fmt(k.median,1),'一半文章低于该值')+
      kpiItem('平均完读率',pct(k.comp,2),'逐篇完读率平均')+
      kpiItem('阅读后关注',fmt(k.fans),'阅读后带来关注人数')+
      kpiItem('千读关注',fmt(k.fanRate,2),'每千次阅读带来关注'));
    $('#ovMoreBody').innerHTML=tableHTML(['明细指标','数值'],[['篇均阅读',fmt(k.avg,1)],['分享人数',fmt(k.share)],['分享人数比',pct(k.shareRate,2)]]);
  };
  $('#ovScope').onchange=kpis; $('#ovYear').onchange=kpis; kpis();
  const findings=[
   {n:'01',h:'典型文章阅读表现改善，头部文章对累计阅读的贡献出现变化',p:'<ul><li>2026 年与 2025 年同期相比，原创采写由 104 篇减少至 94 篇，阅读中位数由 1,097 提高至 1,249.5（+13.9%），但累计阅读下降 18.1%。</li><li>剔除全期阅读量 Top10 中的原创采写文章后，2025 年同期累计阅读为 144,038，2026 年为 143,155，相差仅 883。</li><li>两年累计阅读规模的差距主要集中在少数高阅读文章上；现有 Top10 比较说明头部文章贡献存在较大差异，还不足以判断所有高阅读文章的数量都在减少。</li></ul>',u:'01-editorial.html#ed-5',l:'查看正文与统计分析'},
   {n:'02',h:'专业采编是内容基础，学术知识具有增长潜力',p:'<ul><li>采编方法与复盘、媒体人与行业两类内容在复核后的主题口径中合计占 64.3%，贡献 63.7% 的阅读；关注贡献为 69.0%。</li><li>学术与知识类文章仅 20 篇，占复核后供给的 4.3%，贡献 9.1% 的阅读。</li><li>该类型阅读中位数达到 2,295，具有进一步试验的价值，但样本仍小，应通过增加少量供给继续观察。</li></ul>',u:'01-editorial.html#ed-1',l:'查看内容主题与贡献'},
   {n:'03',h:'文章被发现的方式正在改变',p:'<ul><li>2023 年至 2026 年，朋友圈渠道占比由 30.25% 下降至 12.52%。</li><li>搜索与推荐合计占比由 17.62% 提高至 37.98%。</li><li>历史文章的持续检索价值和平台推荐带来的内容发现值得重视。</li></ul>',u:'02-distribution.html#ds-1',l:'查看传播渠道结构'},
   {n:'04',h:'关注规模增长，常读活跃下降',p:'<ul><li>2026 年 1 月至 11 月，常读人数由 4,388 下降至 3,670，常读比例由 9.44% 下降至 7.22%。</li><li>与此同时，2026 年 9 月 16 日至 12 月 14 日，账号净增关注 1,239 人。</li><li>两个统计窗口不同，但提示账号需要分别关注新增关注与既有读者活跃。</li></ul>',u:'03-audience.html#au-2',l:'查看读者研究'},
   {n:'05',h:'四年内容记录了新闻专业实践的变化',p:'<ul><li>从人工智能进入新闻生产，到记者职业流动、新闻理想和深度报道方法，深度训练营积累了大量可以进行专题研究的采编经验。</li><li>采编案例知识库收录 <b>48 个具体问题</b>，涉及 <b>32 篇原文材料</b>。</li><li>案例分析来自受访者经验与原文材料，不推断整个新闻行业的变化。</li></ul>',u:'07-knowledge.html#in-kb',l:'进入采编案例知识库'}];
  $('#ovFindings').innerHTML=findings.map(f=>'<div class="cc"><div class="idx">发现 '+f.n+'</div><h4>'+f.h+'</h4><div class="cp">'+f.p+'</div><div class="ev"><a class="jump" href="'+f.u+'">'+f.l+' →</a></div></div>').join('');
  const sy=D.agg.core.all.sameCutoff||[];
  mk('ovAnnual',{tooltip:tt({trigger:'axis',formatter:p=>{const d=sy[p[0].dataIndex];return '截至 12 月 14 日 '+d.label+' 年<br/>发文 '+d.n+' 篇<br/>篇均阅读 '+fmt(d.avg)+'<br/>阅读中位数 '+fmt(d.median,1)+'<br/>平均完读率 '+pct(d.comp,2)+'<br/>累计阅读 '+fmt(d.read)}}),legend:{data:['发文篇数','篇均阅读','阅读中位数'],top:0,textStyle:{color:C.muted,fontSize:12},type:'scroll'},grid:{left:48,right:52,top:36,bottom:28},xAxis:ax({type:'category',data:sy.map(d=>d.label)}),yAxis:[ax({type:'value',name:'篇数',nameTextStyle:{color:C.muted,fontSize:12}}),ax({type:'value',name:'阅读',nameTextStyle:{color:C.muted,fontSize:12},splitLine:{show:false}})],series:[{name:'发文篇数',type:'bar',data:sy.map(d=>d.n),barWidth:'42%',itemStyle:{color:C.wheat,borderRadius:[3,3,0,0]},label:{show:true,position:'top',fontSize:12,color:C.muted}},{name:'篇均阅读',type:'line',yAxisIndex:1,data:sy.map(d=>d.avg),lineStyle:{width:2,color:C.olive},itemStyle:{color:C.olive},symbolSize:5,label:{show:true,fontSize:12,color:C.olive,formatter:p=>fmt(p.value)}},{name:'阅读中位数',type:'line',yAxisIndex:1,data:sy.map(d=>d.median),lineStyle:{width:2,color:C.clay,type:'dashed'},itemStyle:{color:C.clay},symbolSize:5,label:{show:true,fontSize:12,color:C.clay,formatter:p=>fmt(p.value,1)}}]});
  table('#ovAnnualTable',[{key:'label',label:'年份'},{key:'n',label:'发文篇数',num:true},{key:'median',label:'阅读中位数',num:true,fmt:v=>fmt(v,1)},{key:'avg',label:'篇均阅读',num:true,fmt:v=>fmt(v)},{key:'read',label:'累计阅读',num:true,fmt:v=>fmt(v)},{key:'comp',label:'平均完读率',num:true,fmt:v=>pct(v,2)}],sy);
  const rb=document.getElementById('ov-robust'); if(rb){const an=D.agg.core.all.annual||[],sc=D.agg.core.all.sameCutoff||an,nt=D.agg.core.all.noTop||[]; rb.innerHTML=tableHTML(['年份','全年中位','同期截至 12-14','剔除年度最高阅读篇后中位'],an.map((d,i)=>[d.label,fmt(d.median,1),fmt(sc[i]?sc[i].median:null,1),fmt(nt[i]?nt[i].median:null,1)]));}
}

/* ================= 内容与编辑 ================= */
function renderEditorial(){
  setHead({eyebrow:'02 / 内容研究',h1:'写什么，怎么写',sub:'原创采写 498 篇 ｜ 可统计文本 481 篇 ｜ 回归样本 486 篇',
    lede:'本页使用<b>原创采写</b>口径：先看内容主题与栏目分工，再看标题、正文形式和统计特征；内部采编实践见采编知识页。<br>正文长度与相关分析使用匹配正文 488 篇；正文形式与关键词统计使用 481 篇；回归模型使用 486 篇。'},
    [['ed-1','主题贡献'],['ed-2','栏目演变'],['ed-3','标题研究'],['ed-4','正文形式'],['ed-5','正文统计'],['ed-lang','词频与语言'],['ed-7','本页结论']]);
  const html=
    '<div id="ed-filters"></div>'+
    sec('ed-1','内容主题与贡献','数据发现','人工复核后 470 篇 · 供给、阅读与关注贡献',
      card('发文占比、阅读贡献与关注贡献','复核后主题口径；点击或悬停查看篇数、阅读中位数与千读关注（缺失项显示 —）','ed-theme','tall','')+
      '<div class="card"><h3>内容主题贡献（全期）</h3><div id="ed-theme-table"></div><div class="note">主题统计采用复核后的 470 篇原创采写样本。原「其他内容」78 篇中，8 篇转入媒体人与行业，28 篇非新增原创采写（运营、合作、转载及旧稿重推）剔除，剩余 42 篇以天天泛读、值得嚼嚼、周报合集及社会专题为主。媒体人与行业的阅读中位数、完读率待完整明细重算；其余研究仍采用原 498 篇统计快照。</div><div class="note">采编方法与复盘、媒体人与行业构成账号的主要专业内容。职业与成长类文章阅读贡献高于供给占比，更适合承担职业信息传播功能。<br>学术与知识类文章阅读中位数达到 2,295，阅读贡献约为供给占比的 2.1 倍，同时具有较好的关注效率。不过该类型仅 20 篇，应通过增加少量供给继续观察。</div></div>')+
    sec('ed-2','栏目表现与演变','数据发现','栏目价值矩阵 · 年度热力图 · 生命周期',
      '<div class="card"><h3>栏目价值矩阵</h3><div class="hint" id="ed-matrix-hint"></div><div id="ed-matrix" class="chart tall"></div><div id="ed-col-table"></div><div class="note">参考线与气泡数据随上方年份切换。矩阵定位用于观察栏目分工，不作为淘汰依据；「其他」共 227 篇，占原创采写 45.6%，不作为独立栏目参与价值排名。小样本栏目只作为线索，不做过度排名。</div></div>'+
      '<div class="card"><h3>栏目年度热力图</h3><div class="hint">颜色越深表示数值越高；空白格表示该栏目当年样本不足或未发文</div><div class="filters" style="margin-top:4px"><div class="field"><label for="edMetric">指标</label><select id="edMetric"><option value="n">发文篇数</option><option value="median">阅读中位数</option><option value="fanRate">千读关注</option><option value="comp">完读率</option><option value="avg">篇均阅读</option></select></div><div class="scope-note">8 个重点栏目 · 2023—2026 年；2026 年为部分年度</div></div><div id="ed-heat" class="chart tall"></div><div id="ed-heat-fold"></div></div>'+
      '<div class="card"><h3>栏目发文量变化</h3><div class="hint">按年展示全部具名栏目发文量，观察栏目生命周期与供给变化</div><div id="ed-life" class="chart tall"></div><div class="note">面面俱到由 2023 年的 4 篇增加至 2026 年的 15 篇，阅读中位数由 658.5 提高至 1,862，栏目供给和典型阅读表现同时增长。<br>媒笔记 2026 年发文量回升至 17 篇，但阅读中位数由 2025 年的 1,667 下降至 1,275，供给回升尚未伴随阅读表现同步改善。</div></div>')+
    sec('ed-3','标题研究','数据发现','标题类型、真实案例与标题长度',
      card('标题类型的阅读与关注效率','柱 = 阅读中位数（左轴），线 = 千读关注（右轴）','ed-titletypes','tall','')+
      '<div class="card"><h3>标题类型研究（全期）</h3><div id="ed-title-table"></div><div class="note">职业成长型标题的阅读中位数最高，方法论型标题的千读关注最高。方法论型文章每千次阅读对应 17.76 次关注，比整体 10.15 高约 75%。<br>职业成长内容能够回应较广泛的现实需求，方法论内容则可能更容易体现账号持续提供专业知识的价值。<br>该结果同时受到文章选题、栏目、受访者和发布时间影响，不能直接归因于标题写法。</div></div>'+
      '<div class="card"><h3>同类型标题：高阅读与普通表现参照</h3><div class="hint">每类列出一篇高阅读标题与一篇接近该类型中位阅读的普通表现标题</div><div id="ed-title-examples"></div></div>'+
      card('标题字数与阅读表现','柱 = 阅读中位数（左轴），线 = 完读率（右轴）','ed-titlelen','','26–35 字组共 245 篇，阅读中位数 1,199，高于其他字数分组；但阅读量回归模型中标题字数系数置信区间跨零，不能直接称为“最佳标题长度”。')+
      detail('展开标题字数明细表','<div id="ed-titlelen-table"></div>',false))+
    sec('ed-4','正文形式与阅读行为','数据发现','481 篇可统计文本 · 形式对照与篇幅',
      '<div class="card"><h3>正文形式对照（全期 · 481 篇可统计文本）</h3><div id="ed-forms-table"></div><div class="note">问答与对谈占 481 篇可统计正文的 62.6%，是深度训练营最主要的内容生产形式。手记与叙事类文章虽然数量较少，但同时具有较好的完读表现和关注效率，值得尝试增加第一人称实践记录、采写过程和职业经历类内容。<br>播客简介和通知单独标注，不参与不同采写形式的优劣评价。正文形式由规则识别（先识别播客/通知，再按问答标记与标题特征分类），并非人工语义核验。</div></div>'+
      card('正文长度与阅读行为（匹配正文 488 篇）','柱 = 阅读中位数（左轴），线 = 完读率（右轴），另看千读关注','ed-length','tall','7,000–10,000 字组阅读中位数达到 1,352.5，万字以上组千读关注达到 13.21、分享人数比 9.69%。短文章具有明显完读优势，但长文章在阅读规模、关注转化和专业内容积累上仍有价值；建议优化导语、分节、小标题与段落组织，避免把压缩篇幅作为唯一优化手段。')+
      detail('展开正文长度明细表','<div id="ed-length-table"></div>',false))+
    sec('ed-5','正文特征与统计分析','数据发现','正文长度、数字密度、相关性、回归模型与零值敏感性',
      card('正文特征与完读率、阅读人数的相关性','相关系数：+1 同向，0 无关，−1 反向；横轴按数据范围自适应','ed-corr','tall','')+
      '<div class="note" style="margin-top:8px">正文长度与完读率呈负相关，相关系数为 −0.407。数字密度与完读率的简单相关系数为 0.396。</div>'+
      '<div class="card"><h3>完读率回归模型（486 篇）</h3><div class="hint">点 = 标准化系数，横线 = 95% 置信区间，虚线 = 0；区间跨过 0 表示方向不确定</div><div id="ed-model" class="chart tall"></div><div id="ed-model-note" class="note">在 486 篇文章的完读率回归模型中，正文长度和标题字数的系数仍为负，置信区间均未跨零。数字密度的置信区间跨零，现有证据不足以支持增加数字能够独立提高完读率。模型 R² 为 0.506。</div></div>'+
      detail('展开统计表：相关系数、回归系数与置信区间','<div id="ed-stats-table"></div>',false)+
      '<div class="card"><h3>完读率零值敏感性分析</h3><div class="note" style="border-top:none;margin-top:0;padding-top:0">2026 年原创采写平均完读率 22.10%，排除 2 篇零值通知后为 22.58%，进一步排除 9 篇播客简介后为 21.94%，仍然低于 2025 年同期的 30.66%。<br>零值记录：第 614 篇《我们如何报道新闻中的女性？》为讲座通知；第 626 篇《一键“夯”实快乐｜五一放假通知》为通知及文章合集。</div></div>');
  $('#content').innerHTML=html;
  $('#ed-filters').innerHTML='<div class="filters"><div class="field"><label for="edYear">发表年份</label><select id="edYear"><option value="all">2023–2026（全期）</option><option>2023</option><option>2024</option><option>2025</option><option>2026</option></select></div><div class="scope-note">本页使用「原创采写」口径；切换年份会更新主题贡献、栏目矩阵、标题类型、正文长度、相关分析与回归图等适用图表；固定表格、研究结论与案例仍为全期分析，跨年趋势保留完整序列。</div></div>';
  $('#ed-filters').insertAdjacentHTML('beforeend','<div class="quick-links">快速查看：<a href="#ed-lang">正文词云图</a><a href="#ed-shift">用词兴衰</a><a href="#ed-term">候选词年度趋势</a><a href="#ed-7">本页结论</a></div>');
  // static tables
  const thAll=REVISED_THEME.all; const thMap={}; thAll.forEach(d=>thMap[d.label]=d); const fTot=thAll.reduce((s,d)=>s+d.fans,0)||1; const rTot=thAll.reduce((s,d)=>s+d.read,0)||1; const nTot=thAll.reduce((s,d)=>s+d.n,0)||1;
  table('#ed-theme-table',[{key:'label',label:'内容主题'},{key:'n',label:'篇数',num:true},{key:'share',label:'发文占比',num:true,fmt:v=>pct(v,1)},{key:'readShare',label:'阅读贡献',num:true,fmt:v=>pct(v,1)},{key:'fanShare',label:'关注贡献',num:true,fmt:v=>pct(v,1)},{key:'fanRate',label:'千读关注',num:true,fmt:v=>fmt(v,2)}],thAll.map(d=>({label:d.label,n:d.n,share:100*d.n/nTot,readShare:100*d.read/rTot,fanShare:100*d.fans/fTot,fanRate:d.fanRate})));
  const cmAll=E.columnMatrix&&E.columnMatrix.all||[]; const cmMap={}; cmAll.forEach(d=>cmMap[d.label]=d);
  table('#ed-col-table',[{key:'label',label:'栏目'},{key:'n',label:'篇数',num:true},{key:'median',label:'阅读中位数',num:true,fmt:v=>fmt(v,1)},{key:'fanRate',label:'千读关注',num:true,fmt:v=>fmt(v,2)},{key:'shareRate',label:'分享人数比',num:true,fmt:v=>pct(v,2)},{key:'comp',label:'完读率',num:true,fmt:v=>pct(v,2)},{key:'role',label:'定位'}],U.columns.map(d=>Object.assign({},d,{shareRate:cmMap[d.label]?cmMap[d.label].shareRate:null,comp:cmMap[d.label]?cmMap[d.label].comp:null})));
  table('#ed-forms-table',[{key:'label',label:'形式'},{key:'n',label:'篇数',num:true},{key:'median',label:'阅读中位数',num:true,fmt:v=>fmt(v,1)},{key:'comp',label:'完读率',num:true,fmt:v=>pct(v,2)},{key:'fanRate',label:'千读关注',num:true,fmt:v=>fmt(v,2)}],Q.bodyFormsClean||[]);
  // title examples
  const te=U.titleExamples||{};
  $('#ed-title-examples').innerHTML=tableHTML(['标题类型','表现','标题','日期','阅读','栏目','完读率'],Object.keys(te).flatMap(k=>te[k].map(x=>[k,x.kind,esc(x.title),x.date,fmt(x.read),x.column||x.col||'—',x.comp!=null?pct(x.comp,1):'—'])));
  // heatmap fold helper
  function heatTable(){
    const labels=E.columnYear.columns; const years=['2023','2024','2025','2026'];
    const m=$('#edMetric').value;
    const fmh=v=>v==null?'—':((m==='comp')?fmt(v,2)+'%':fmt(v,m==='n'?0:1));
    return tableHTML(['栏目'].concat(years),labels.map((lb,i)=>[lb].concat(years.map(y=>fmh(E.columnYear.metrics[m][E.columnYear.columns.indexOf(lb)][years.indexOf(y)])))));
  }
  function drawHeat(){
    const labels=E.columnYear.columns; const years=['2023','2024','2025','2026']; const m=$('#edMetric').value;
    const mat=[]; labels.forEach((lb,i)=>years.forEach((y,j)=>{const v=E.columnYear.metrics[m][E.columnYear.columns.indexOf(lb)][j];if(v!=null)mat.push([j,i,v]);}));
    const all=mat.map(x=>x[2]).filter(v=>v!=null); const vmax=Math.max.apply(null,all), vmin=Math.min.apply(null,all);
    const data=mat.map(x=>({value:x,itemStyle:{color:heatColor(x[2]==null?vmin:x[2],vmin,vmax),borderColor:'#fbfaf5',borderWidth:1}}));
    mk('ed-heat',{tooltip:tt({formatter:p=>labels[p.value[1]]+' '+years[p.value[0]]+'<br/>'+({n:'发文篇数',median:'阅读中位数',fanRate:'千读关注',comp:'完读率',avg:'篇均阅读'}[m])+'：'+((m==='comp')?fmt(p.value[2],2)+'%':fmt(p.value[2],m==='n'?0:1)+(m==='n'?' 篇':''))}),grid:{left:98,right:20,top:16,bottom:66},xAxis:ax({type:'category',data:years,splitLine:{show:false},axisLabel:{color:C.brown,fontSize:12,interval:0}}),yAxis:ax({type:'category',data:labels,splitLine:{show:false},axisLabel:{color:C.brown,fontSize:12,interval:0}}),visualMap:{dimension:2,min:vmin,max:vmax,calculable:false,orient:'horizontal',left:'center',bottom:6,itemWidth:12,itemHeight:120,textStyle:{fontSize:12,color:C.muted},inRange:{color:['#f7f1de','#ead8a8','#dfb978','#cf955c','#bc7347','#a95a35']}},series:[{type:'heatmap',data:data,label:{show:true,fontSize:12,color:'#2f2e26',formatter:p=>((m==='comp')?fmt(p.value[2],1)+'%':fmt(p.value[2],m==='n'?0:1))}}]});
    $('#ed-heat-fold').innerHTML=detail('展开年度指标表',heatTable(),false);
  }
  function drawLife(){
    const years=['2023','2024','2025','2026']; const labels=E.columnYear.columns;
    mk('ed-life',{tooltip:tt({trigger:'axis',formatter:p=>{const y=years[p[0].dataIndex];return y+' 年<br/>'+p.map(x=>x.marker+x.seriesName+' '+fmt(x.value)+' 篇').join('<br/>')}}),legend:{type:'plain',width:'96%',itemWidth:12,itemGap:8,top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:42,right:18,top:112,bottom:40},xAxis:ax({type:'category',data:years}),yAxis:ax({type:'value',name:'篇数',nameTextStyle:{color:C.muted,fontSize:12}}),series:labels.map((lb,i)=>({name:lb,type:'line',data:E.columnYear.metrics.n[E.columnYear.columns.indexOf(lb)],lineStyle:{width:2,color:P[i%P.length],type:i%2?'dashed':'solid'},symbol:['circle','rect','triangle','diamond','pin','roundRect'][i%6],symbolSize:5,itemStyle:{color:P[i%P.length]}}))});
  }
  function drawMatrix(yr){
    const key=yr==='all'?'all':yr; const arr=(E.columnMatrix[key]||[]).filter(d=>d.n>=5&&d.label!=='其他');
    const k=D.agg.core[key].kpi; const labels=U.columns.map(c=>c.label); const pts=arr.map(d=>({name:d.label,value:[d.median,d.fanRate,d.n],label:d.label}));
    $('#ed-matrix-hint').innerHTML='横轴 = 阅读中位数，纵轴 = 千读关注，气泡大小 = 发文量；栏目名在右侧直接标注，点击或悬停查看数据；参考线为'+(yr==='all'?'全期':'当年（'+yr+'）')+'原创采写基准：阅读中位数 '+fmt(k.median,1)+'，千读关注 '+fmt(k.fanRate,2);
    mk('ed-matrix',{tooltip:tt({formatter:p=>'<b>'+p.data.name+'</b><br/>'+p.value[2]+' 篇<br/>阅读中位数 '+fmt(p.value[0],1)+'<br/>千读关注 '+fmt(p.value[1],2)}),grid:{left:56,right:104,top:48,bottom:62},xAxis:ax({type:'value',splitNumber:3,axisLabel:{color:C.muted,fontSize:10,hideOverlap:true},name:'阅读中位数',nameLocation:'middle',nameGap:26,nameTextStyle:{color:C.muted,fontSize:12}}),yAxis:ax({type:'value',name:'千读关注',nameTextStyle:{color:C.muted,fontSize:12}}),series:[{type:'scatter',data:pts.slice().sort((a,b)=>b.value[2]-a.value[2]),symbolSize:function(v){return Math.max(8,Math.min(28,Math.sqrt(v[2])*3));},itemStyle:{color:C.olive,opacity:.75,borderColor:C.olive,borderWidth:1},label:{show:true,formatter:'{b}',position:'right',fontSize:11,color:C.brown,opacity:1},labelLine:{show:true,length2:5,lineStyle:{color:C.line}},labelLayout:p=>{const ordered=pts.slice().sort((a,b)=>b.value[2]-a.value[2]);const ranked=ordered.map((d,i)=>({i,y:d.value[1]})).sort((a,b)=>b.y-a.y);const rank=ranked.findIndex(d=>d.i===p.dataIndex);const h=document.getElementById('ed-matrix').clientHeight;return {x:document.getElementById('ed-matrix').clientWidth-96,y:50+rank*Math.min(23,(h-112)/Math.max(1,ranked.length-1)),align:'left',verticalAlign:'middle',hideOverlap:false};},markLine:{silent:true,symbol:'none',lineStyle:{color:C.clay,type:'dashed'},label:{show:false},data:[{xAxis:k.median,name:'基准 '+fmt(k.median,1)},{yAxis:k.fanRate,name:'基准 '+fmt(k.fanRate,2)}]}}]});
  }
  function drawTitle(yr){
    const tts=(E.titleTypes[yr]||E.titleTypes.all||[]);
    mk('ed-titletypes',{tooltip:tt({trigger:'axis',formatter:p=>{const d=tts[p[0].dataIndex];return d.label+'<br/>'+d.n+' 篇<br/>阅读中位数 '+fmt(d.median,1)+'<br/>千读关注 '+fmt(d.fanRate,2)}}),legend:{data:['阅读中位数','千读关注'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:48,right:48,top:36,bottom:58},xAxis:ax({type:'category',data:tts.map(d=>d.label),axisLabel:{color:C.brown,fontSize:12,interval:0,lineHeight:14,formatter:v=>v.length>3?v.slice(0,3)+'\n'+v.slice(3):v}}),yAxis:[ax({type:'value'}),ax({type:'value',splitLine:{show:false}})],series:[{name:'阅读中位数',type:'bar',data:tts.map(d=>d.median),barWidth:'45%',itemStyle:{color:C.sage},label:{show:true,position:'top',distance:4,fontSize:11,color:C.muted,formatter:p=>fmt(p.value,0)}},{name:'千读关注',type:'line',yAxisIndex:1,data:tts.map(d=>d.fanRate),lineStyle:{color:C.clay,width:2},itemStyle:{color:C.clay},label:{show:true,position:'bottom',distance:6,fontSize:12,color:C.clay,backgroundColor:C.card,padding:[1,2],formatter:p=>fmt(p.value,2)}}]});
    $('#ed-title-table').innerHTML=tableHTML(['标题类型','篇数','阅读中位数','篇均阅读','完读率','千读关注'],tts.map(d=>[d.label,fmt(d.n),fmt(d.median,1),fmt(d.avg),pct(d.comp,2),fmt(d.fanRate,2)]));
  }
  function drawTitleLen(yr){
    const tl=(D.agg.core[yr]||D.agg.core.all).titleLength||[];
    mk('ed-titlelen',{tooltip:tt({trigger:'axis',formatter:p=>{const d=tl[p[0].dataIndex];return d.label+' 字<br/>'+d.n+' 篇<br/>阅读中位数 '+fmt(d.median,1)+'<br/>完读率 '+pct(d.comp,2)}}),legend:{data:['阅读中位数','完读率'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:48,right:48,top:36,bottom:32},xAxis:ax({type:'category',data:tl.map(d=>d.label)}),yAxis:[ax({type:'value'}),ax({type:'value',splitLine:{show:false}})],series:[{name:'阅读中位数',type:'bar',data:tl.map(d=>d.median),barWidth:'45%',itemStyle:{color:C.olive},label:{show:true,position:'insideTop',distance:4,fontSize:11,color:'#fff',formatter:p=>fmt(p.value,0)}},{name:'完读率',type:'line',yAxisIndex:1,data:tl.map(d=>d.comp),lineStyle:{color:C.clay,width:2},itemStyle:{color:C.clay},label:{show:true,position:'top',distance:6,fontSize:12,color:C.clay,backgroundColor:C.card,padding:[1,2],formatter:p=>pct(p.value,1)}}]});
    $('#ed-titlelen-table').innerHTML=tableHTML(['标题字数','篇数','阅读中位数','篇均阅读','完读率'],tl.map(d=>[d.label+' 字',fmt(d.n),fmt(d.median,1),fmt(d.avg),pct(d.comp,2)]));
  }
  function drawLength(yr){
    const le=(D.agg.core[yr]||D.agg.core.all).length||[];
    mk('ed-length',{tooltip:tt({trigger:'axis',formatter:p=>{const d=le[p[0].dataIndex];return d.label+' 字符<br/>'+d.n+' 篇<br/>阅读中位数 '+fmt(d.median,1)+'<br/>篇均阅读 '+fmt(d.avg)+'<br/>完读率 '+pct(d.comp,2)+'<br/>千读关注 '+fmt(d.fanRate,2)}}),legend:{data:['阅读中位数','完读率'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:48,right:48,top:36,bottom:34},xAxis:ax({type:'category',data:le.map(d=>d.label)}),yAxis:[ax({type:'value',name:'阅读中位数',nameTextStyle:{color:C.muted,fontSize:12}}),ax({type:'value',name:'完读率 %',nameTextStyle:{color:C.muted,fontSize:12},splitLine:{show:false}})],series:[{name:'阅读中位数',type:'bar',data:le.map(d=>d.median),barWidth:'45%',itemStyle:{color:C.sage},label:{show:true,position:'top',fontSize:12,color:C.muted,formatter:p=>fmt(p.value,0)}},{name:'完读率',type:'line',yAxisIndex:1,data:le.map(d=>d.comp),lineStyle:{color:C.clay,width:2},itemStyle:{color:C.clay},label:{show:true,fontSize:12,color:C.clay,formatter:p=>pct(p.value,1)}}]});
    $('#ed-length-table').innerHTML=tableHTML(['正文长度','篇数','阅读中位数','篇均阅读','完读率','千读关注'],le.map(d=>[d.label+' 字符',fmt(d.n),fmt(d.median,1),fmt(d.avg),pct(d.comp,2),fmt(d.fanRate,2)]));
  }
  function drawCorr(yr){
    const co=((D.agg.core[yr]||D.agg.core.all).correlations||[]).slice().sort((a,b)=>a.comp-b.comp);
    mk('ed-corr',{tooltip:tt({trigger:'axis',formatter:p=>{const d=co[p[0].dataIndex];return d.label+'<br/>与完读率相关 '+d.comp+'<br/>与阅读人数相关 '+d.read+'<br/>n='+d.n}}),legend:{data:['与完读率相关','与阅读人数相关'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:112,right:26,top:36,bottom:28},xAxis:ax({type:'value',min:-0.6,max:0.6}),yAxis:ax({type:'category',data:co.map(d=>d.label),axisLabel:{color:C.brown,fontSize:12,interval:0},splitLine:{show:false}}),series:[{name:'与完读率相关',type:'bar',data:co.map(d=>d.comp),itemStyle:{color:C.olive},barWidth:'34%'},{name:'与阅读人数相关',type:'bar',data:co.map(d=>d.read),itemStyle:{color:C.wheat},barWidth:'34%'}]});
  }
  function drawModel(yr){
    const mods=((X.scopes&&X.scopes.core&&X.scopes.core[yr])||X.scopes.core.all||{}).model||[];
    const mod=mods.find(m=>m.outcome&&m.outcome.indexOf('完读率')>=0)||mods[1]; if(!mod) return;
    const rows=mod.rows.map(r=>({label:r.label,coef:r.coef,low:r.low,high:r.high}));
    mk('ed-model',{tooltip:tt({formatter:p=>{const r=rows[p.dataIndex];return r.label+'<br/>系数 '+r.coef+'<br/>95% 置信区间 '+r.low+' 至 '+r.high}}),grid:{left:118,right:76,top:20,bottom:40},xAxis:ax({type:'value',name:'回归系数（百分点）',nameLocation:'middle',nameGap:24,nameTextStyle:{color:C.muted,fontSize:12}}),yAxis:ax({type:'category',data:rows.map(r=>r.label),axisLabel:{color:C.brown,fontSize:12,interval:0},splitLine:{show:false}}),series:[{type:'scatter',symbolSize:9,data:rows.map(r=>r.coef),itemStyle:{color:C.olive},label:{show:true,position:'right',distance:8,fontSize:12,color:C.muted,backgroundColor:C.card,padding:[1,3],formatter:p=>fmt(p.value,3)},markLine:{silent:true,symbol:'none',lineStyle:{color:C.muted,type:'dashed'},data:[{xAxis:0}]}},{type:'custom',renderItem:function(params,api){const i=api.value(0),lo=api.value(1),hi=api.value(2);const a=api.coord([lo,i]),b=api.coord([hi,i]);return {type:'line',shape:{x1:a[0],y1:a[1],x2:b[0],y2:b[1]},style:{stroke:C.clay,lineWidth:2}};},encode:{x:[1,2],y:0},data:rows.map((r,i)=>[i,r.low,r.high]),silent:true}]});
    $('#ed-model-note').innerHTML=(yr==='all'?'在 486 篇文章的完读率回归模型中，正文长度和标题字数的系数仍为负，置信区间均未跨零。数字密度的置信区间跨零，现有证据不足以支持增加数字能够独立提高完读率。模型 R² 为 0.506。':'当前年份模型为 '+yr+' 年探索性结果（n='+mod.n+'，R²='+mod.r2+'）；全期主结论见下方统计表与说明。');
    $('#ed-stats-table').innerHTML=tableHTML(['变量','标准化系数','95% 置信区间'],rows.map(r=>[r.label,fmt(r.coef,3),fmt(r.low,3)+' 至 '+fmt(r.high,3)]))+'<div class="note">全期模型 n=486，R²=0.506；控制年份、栏目与内容类别。</div>'+tableHTML(['变量','与完读率相关','与阅读人数相关','n'],((D.agg.core.all.correlations)||[]).map(r=>[r.label,r.comp,r.read,r.n]));
  }
  function drawAll(){
    const yr=$('#edYear').value; drawTheme(yr); drawMatrix(yr); drawHeat(); drawLife(); drawSeries(yr); drawTitle(yr); drawTitleLen(yr); drawForms(); drawTitleExtras(yr); drawBodyExtras(yr); drawPareto(yr); drawLength(yr); drawCorr(yr); drawModel(yr);
  }
  $('#edYear').onchange=drawAll; $('#edMetric').onchange=drawHeat; drawAll();
  // 补回原有栏目结论、生命周期、正文形式图、编辑延伸专题与本页结论
  const ed2=document.getElementById('ed-2'); if(ed2) ed2.insertAdjacentHTML('beforeend',
    '<div class="card"><h3>栏目生命周期（按发表顺序四等分）</h3><div class="hint">按每个栏目文章发表顺序四等分，比较各阶段阅读中位数；四等分不代表相同自然时长，样本少于 3 篇的段不展示</div><div id="ed-series" class="chart tall"></div><div class="note">生命周期只用于观察栏目演进，不构成栏目淘汰依据。</div></div>'+
    '<div class="card"><h3>栏目研究结论（全期）</h3><div class="note" style="border-top:none;margin-top:0;padding-top:0"><ul>'+
    ['<b>核心增长型：媒笔记、记者手记。</b>阅读表现与关注效率均高于整体水平；记者手记千读关注 16.35，媒笔记分享人数比 10.33%（整体 7.33%）。建议保持稳定供给。',
     '<b>广泛传播型：面面俱到、社会观察。</b>阅读规模较好，关注效率相对较低，适合扩大传播范围，可增加栏目导读与关联阅读。',
     '<b>小众高关注效率型：对话自媒体人。</b>阅读中位数略低于整体，但千读关注 13.92，具有保留价值。',
     '<b>潜力型：对话学者、实习生手记。</b>阅读与关注表现较好，但分别只有 10 篇和 8 篇，适合逐步增加供给并继续观察。',
     '<b>需要重新审视定位：天天泛读。</b>阅读中位数 452.5、千读关注 7.04，均低于整体，建议优化选题与呈现形式，同时考虑其教育及社群服务功能。'].map(t=>'<li>'+t+'</li>').join('')+'</ul></div></div>');
  const ed4=document.getElementById('ed-4'); if(ed4) ed4.querySelector('.sec-h').insertAdjacentHTML('afterend', card('正文形式与阅读表现（全期 · 481 篇可统计文本）','柱 = 篇数（左轴），线 = 千读关注（右轴）；先识别播客与通知，再按问答标记与标题特征分类','ed-forms','tall','问答与对谈是主要形式（301 篇）；手记与叙事阅读中位数 1,170、完读率 29.84%、千读关注 16.20，表现较好。播客简介与通知单独标注，不参与不同采写形式的优劣评价。'));
  const ed6=document.getElementById('ed-6'); if(false && ed6) ed6.insertAdjacentHTML('beforeend','<div class="card"><h3>延伸专题：编辑如何从个人故事进入公共议题</h3><div class="note" style="border-top:none;margin-top:0;padding-top:0">以下内容为原有编辑实践专题，已同步纳入<a class="inline-link" href="07-knowledge.html#in-kb">采编案例知识库</a>与案例对读。</div><div id="ed-old-public"></div></div><div class="card"><h3>延伸专题：采访如何改变最初判断</h3><div id="ed-old-interview"></div></div><div class="card"><h3>延伸专题：媒体编辑的深度报道实践</h3><div id="ed-old-media"></div></div>');
  function qcardSimple(it){return '<div class="qcard"><h4>'+esc(it.title||it.note||'')+'</h4>'+(it.cases||[]).map(c=>'<div class="src">'+attrLink(c.n)+' — '+esc(c.note||'')+'</div>').join('')+(it.steps?'<ol class="steps">'+it.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>':'')+(it.desc?'<p>'+esc(it.desc)+'</p>':'')+'</div>';}
  const pub=document.getElementById('ed-old-public'); if(pub){pub.innerHTML=((Q.publicTopic&&Q.publicTopic.cases)||[]).map(c=>qcardSimple({title:c.note,cases:[c]})).join('')+'<div class="case-path">'+((Q.publicTopic&&Q.publicTopic.path)||[]).map(x=>'<span>'+esc(x)+'</span>').join('<i>→</i>')+'</div>';}
  const iv=document.getElementById('ed-old-interview'); if(iv) iv.innerHTML=(Q.interviewChange||[]).map(it=>qcardSimple(it)).join('')+'<div class="note">采访前的判断帮助确定方向，但新证据可能改变研究问题、采访对象与写作结构；高质量采访应允许原有假设被修正。</div>';
  const md=document.getElementById('ed-old-media'); if(md) md.innerHTML=(Q.editing||[]).filter(e=>e.group==='media').map(e=>qcardSimple(e)).join('')+'<div class="note">案例来自晚点LatePost高洪浩复盘（第 637 篇）与冷杉RECORD编辑雪梨王访谈（第 703 篇），属于媒体机构的深度报道编辑经验；深度训练营内部编辑流程见本模块上方五组案例。</div>';
  document.getElementById('content').insertAdjacentHTML('beforeend','<section id="ed-7"><div class="sec-h"><h2>本页结论</h2><span class="tag data">数据发现</span><span class="desc">原创采写口径 · 全期分析</span></div><div class="findings">'+
    [{i:'01',h:'专业采编是核心，学术知识与职业成长值得试验',p:'<ul><li>采编方法与复盘、媒体人与行业复核后合计贡献约 64.3% 的供给与 63.7% 的阅读；关注贡献为 69.0%。</li><li>学术与知识以 4.3% 的供给贡献 9.1% 的阅读（仅 20 篇）。</li></ul>',e:'学术与知识阅读贡献约为供给占比的 2.1 倍。'},
     {i:'02',h:'栏目承担不同功能，不能只用阅读量考核',p:'<ul><li>媒笔记、记者手记兼具阅读与关注效率；面面俱到、社会观察偏广泛传播；对话自媒体人小众但关注效率高。</li><li>天天泛读阅读与关注效率均低，应优化呈现并考虑服务价值。</li></ul>',e:'记者手记千读关注 16.35，媒笔记分享人数比 10.33%。'},
     {i:'03',h:'篇幅与完读表现存在稳定统计关联',p:'<ul><li>短文章完读率明显更高；长文章在阅读规模与关注效率上仍有价值。</li><li>完读率模型：正文长度系数 −5.252、标题字数 −1.009，置信区间均不跨零。</li><li>数字密度简单相关为正，但多变量模型中不确定。</li></ul>',e:'7000–10000 字组阅读中位数 1,352.5；万字以上千读关注 13.21。'},
     {i:'04',h:'编辑实践贯穿问题、证据与表达',p:'<ul><li>夏杰艺用动机、结构、历史三个维度“剖题”；李彤从具体城市解释宏观政策。</li><li>李彤、苏有鹏、夏杰艺的案例都显示采访会修正最初判断。</li><li>媒体编辑案例来自晚点LatePost高洪浩与冷杉RECORD雪梨王的复盘访谈；吴飞访谈属于训练营内部编辑流程。</li></ul>',e:'以上为定性案例，来自目的性抽样，不能据此推算行业比例。'}].map(c=>'<div class="cc"><div class="idx">发现 '+c.i+'</div><h4>'+c.h+'</h4><div class="cp">'+c.p+'</div><div class="ev">'+c.e+'</div></div>').join('')+'</div></section>');

  // ===== 补回：词频与语言演变、标题语言、数字密度与首段等既有分析 =====
  (function(){
    const ed3=document.getElementById('ed-3');
    if(ed3) ed3.insertAdjacentHTML('beforeend',
      '<div class="card"><h3>高阅读与低阅读标题的用词差</h3><div class="hint">原创采写最高与最低阅读四分位各 124 篇，比较同一个词在两组标题中的命中率差（单位：个百分点）</div><div id="ed-titlewords" class="wdiff"></div><div class="note">这只说明用词与阅读分组一起出现，可能受栏目、题材影响，不是“加某个词就能提升阅读”。</div></div>'+
      card('标题结构的效果排序','固定全期统计（全部 723 篇）；柱 = 篇均阅读','ed-struct','','这是全部 723 篇的固定汇总，不随年份筛选变化。结构不代表因果，只说明哪种写法与高阅读一起出现。')+
      card('标题元素的效果倍数','标题中带某元素时，篇均阅读是不带它的几倍；1.0 = 没差别','ed-features','tall','“求职”只有 29 篇且受爆文影响，不宜当通用规律；“职业”“机构”“冒号”样本更充足。')+
      card('标点与句式','固定全期统计；柱 = 篇均阅读（左轴），线 = 完读率（右轴）','ed-punct','','标点与句式分类由规则自动识别，只作为写作线索，不构成因果结论。'));
    const ed5=document.getElementById('ed-5');
    if(ed5) ed5.insertAdjacentHTML('beforeend',
      card('数字密度分档','每千字符数字个数分为 6 档；柱 = 篇均阅读，线 = 完读率','ed-density','','数字密度与完读率的简单相关为正，但控制年份、栏目和类别后置信区间跨零，不能机械要求每千字塞入固定数字。')+
      card('数字密度的年度变化','柱 = 中位数字密度（每千字），线 = 完读率','ed-densyear','','2026 年完读率下跌时，数字密度也在下降；但这不等于“提高密度就能提升完读率”，见上方回归模型。')+
      card('篇幅 × 数字密度：完读率热力图','每一格是该组合的平均完读率；颜色越深完读率越高，浅米色「—」表示样本不足 5 篇或无有效完读率','ed-densmatrix','tall','同样篇幅下，数字密度的差异没有稳定方向；热力图只是描述，不是因果。')+
      card('第一段的写法','按首段特征归类的固定汇总；柱与标签 = 完读率，点击或悬停查看篇均阅读','ed-opener','','分类由规则自动判断，尚未逐篇核实，因此只作为线索，不下“数字开头更好”的结论。'));
    if(ed5){const corr=[...ed5.querySelectorAll('.card')].find(c=>c.querySelector('h3')&&c.querySelector('h3').innerText.indexOf('正文特征与完读率')>=0); if(corr){['数字密度分档','数字密度的年度变化','篇幅 × 数字密度：完读率热力图','第一段的写法'].forEach(t=>{const c=[...ed5.querySelectorAll('.card')].find(x=>x.querySelector('h3')&&x.querySelector('h3').innerText===t); if(c) corr.parentNode.insertBefore(c,corr);});}}
    const ed2=document.getElementById('ed-2');
    if(ed2){ed2.insertAdjacentHTML('beforeend', card('栏目阅读贡献（帕累托）','柱 = 各栏目阅读人数合计，线 = 累计占比；不含「其他」类','ed-pareto','tall','「其他」类 227 篇占供给的 45.6%，未参与栏目排名；图中只比较有明确栏目归属的文章。')); const pc=[...ed2.querySelectorAll('.card')].find(c=>c.querySelector('h3')&&c.querySelector('h3').innerText.indexOf('帕累托')>=0); const cc=[...ed2.querySelectorAll('.card')].find(c=>c.querySelector('h3')&&c.querySelector('h3').innerText==='栏目研究结论（全期）'); if(pc&&cc) cc.parentNode.insertBefore(pc,cc);}
    if(ed5) ed5.insertAdjacentHTML('afterend',
      '<section id="ed-lang"><div class="sec-h"><h2>词频与语言演变</h2><span class="tag data">数据发现</span><span class="desc">高频词云、用词兴衰与候选词趋势</span></div>'+
      '<div class="card"><h3>正文高频词云</h3><div class="hint">710 篇全文分词；字越大 = 出现次数越多，点击或悬停看次数</div><div id="ed-cloud" class="cloud"></div><div class="note">词云只是快速摘要。更有价值的是词频变化与具体文章的联系，而不是词本身。</div></div>'+
      card('用词兴衰：2026 vs 2023','每万字符出现次数的变化；绿向右 = 变多，陶土色向左 = 变少','ed-shift','tall','分词口径固定；不能与下方候选字符串匹配直接拼成一条趋势。')+
      card('候选词的年度趋势','按每万字符出现次数；候选字符串直接匹配，不是重新分词','ed-term','','统计单位与匹配方式与上方不同：只适合看方向，不与上方词表合并成一条序列。')+
      detail('正文高频词明细（前 40 词）','<div id="ed-wordtop-table"></div>',false)+
      '</section>');
  })();
  function drawCloud(){
    const box=document.getElementById('ed-cloud'); if(!box||!X.wordTop) return;
    box.className='cloud'; box.style.position='relative'; box.style.height='330px'; box.innerHTML='';
    const K=X.wordTop.slice(0,40); if(!K.length) return; const max=K[0].n,min=K[K.length-1].n;
    const cols=[C.olive,C.clay,C.sage,C.brown,'#8f9954','#927e64'];
    let seed=20261218; function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
    let items=K.map((d,i)=>{const t=(d.n-min)/Math.max(1,max-min);return {w:d.w,n:d.n,size:+(11+t*26).toFixed(1),color:cols[i%cols.length],opacity:+(0.84+t*0.16).toFixed(2)}});
    for(let i=items.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));const tmp=items[i];items[i]=items[j];items[j]=tmp;}
    items.sort((a,b)=>b.size-a.size);
    if(mobileChartQuery.matches){const scale=Math.min(1,Math.max(.72,box.clientWidth/420));items.forEach(it=>it.size=Math.max(10,it.size*scale));}
    const W=box.clientWidth||319,H=box.clientHeight||380;cloudWidth=W; const cx=W/2, cy=H/2, RX=W/2-4, RY=H/2-4;
    const placed=[]; const cv=document.createElement('canvas').getContext('2d');
    function fits(x,y,w,h){ if(x-w/2<3||x+w/2>W-3||y-h/2<3||y+h/2>H-3)return false; if(((x-cx)*(x-cx))/(RX*RX)+((y-cy)*(y-cy))/(RY*RY)>0.94) return false; for(const r of placed){ if(Math.abs(x-r.x)<(w+r.w)/2+2 && Math.abs(y-r.y)<(h+r.h)/2+2) return false; } return true; }
    items.forEach(function(it){ cv.font='700 '+it.size+'px -apple-system,"PingFang SC","Microsoft YaHei",sans-serif'; const tw=cv.measureText(it.w).width, th=it.size*1.1; let best=null; const a0=rnd()*6.28; for(let k=0;k<2600;k++){const rr=k*0.62,ang=a0+k*0.32;const x=cx+Math.cos(ang)*rr*1.12,y=cy+Math.sin(ang)*rr*0.98;if(fits(x,y,tw,th)){best={x:x,y:y};break;}} if(!best)return; placed.push({x:best.x,y:best.y,w:tw,h:th}); const el=document.createElement('span'); el.textContent=it.w; el.title=it.w+'：'+fmt(it.n)+' 次'; el.style.cssText='left:'+best.x.toFixed(1)+'px;top:'+best.y.toFixed(1)+'px;font-size:'+it.size+'px;color:'+it.color+';opacity:'+it.opacity+';font-weight:'+(it.size>=24?700:500)+';transform:translate(-50%,-50%)'; el.addEventListener('click',()=>{if(!mobileChartQuery.matches)return;const readout=box.nextElementSibling;if(readout?.classList.contains('cloud-readout')){readout.textContent=el.title;readout.hidden=false;}}); box.appendChild(el); });
    if(placed.length){const lo=Math.min(...placed.map(r=>r.y-r.h/2)),hi=Math.max(...placed.map(r=>r.y+r.h/2));box.querySelectorAll('span').forEach(el=>el.style.top=(parseFloat(el.style.top)-lo+8)+'px');box.style.height=(hi-lo+16)+'px';}
    let readout=box.nextElementSibling;
    if(!readout?.classList.contains('cloud-readout')){readout=document.createElement('div');readout.className='cloud-readout';readout.setAttribute('role','status');box.after(readout);}
    readout.hidden=true;
    const wt=document.getElementById('ed-wordtop-table'); if(wt) wt.innerHTML=tableHTML(['词语','出现次数'],K.map(d=>[esc(d.w),fmt(d.n)]));
  }
  let cloudWidth=0,cloudTimer;
  window.addEventListener('resize',()=>{const box=document.getElementById('ed-cloud');if(!box||box.clientWidth===cloudWidth)return;const wasMobile=cloudWidth>0&&cloudWidth<570;cloudWidth=box.clientWidth;if(!mobileChartQuery.matches&&!wasMobile)return;clearTimeout(cloudTimer);cloudTimer=setTimeout(drawCloud,120);});
  function drawLang(){
    drawCloud();
    const sh=X.wordShift||{up:[],down:[]};
    const arr=(sh.up||[]).map(d=>({w:d.w,v:d.d,a:d.a,b:d.b})).concat((sh.down||[]).map(d=>({w:d.w,v:-Math.abs(d.d),a:d.a,b:d.b}))).sort((a,b)=>a.v-b.v);
    mk('ed-shift',{tooltip:tt({trigger:'axis',formatter:p=>{const d=arr[p[0].dataIndex];return '「'+d.w+'」<br/>2023 年每万字 '+d.a+' 次 → 2026 年 '+d.b+' 次<br/>变化 '+(d.v>0?'+':'')+d.v.toFixed(1)+' 次/万字'}}),grid:{left:64,right:72,top:22,bottom:30},xAxis:ax({type:'value',axisLabel:{formatter:v=>(v>0?'+':'')+v}}),yAxis:ax({type:'category',data:arr.map(d=>d.w),axisLabel:{color:C.brown,fontSize:12,interval:0},splitLine:{show:false}}),series:[{name:'用得更多',type:'bar',data:arr.map(d=>d.v>0?d.v:null),barWidth:'58%',itemStyle:{color:C.olive},label:{show:true,position:'right',fontSize:12,color:C.muted,formatter:p=>'+'+fmt(p.value,1)}},{name:'用得更少',type:'bar',data:arr.map(d=>d.v<0?d.v:null),barWidth:'58%',itemStyle:{color:C.clay},label:{show:true,position:'left',fontSize:12,color:C.muted,formatter:p=>fmt(p.value,1)}}]});
    const XA=(X.scopes.core.all||{}); const ty=XA.termYear||[]; const terms=['写作','复盘','学者','律师','解困','面面俱到']; const te=document.getElementById('ed-term'); if(te) te.style.height='310px';
    mk('ed-term',{tooltip:tt({trigger:'axis',formatter:p=>{const d=ty[p[0].dataIndex];return d.label+' 年<br/>'+p.map(x=>x.marker+x.seriesName+' '+fmt(x.value,2)+' 次/万字').join('<br/>')}}),legend:{data:terms,top:0,left:'center',width:'96%',type:'plain',itemWidth:12,itemHeight:8,itemGap:8,textStyle:{color:C.muted,fontSize:11}},grid:{left:42,right:18,top:76,bottom:28},xAxis:ax({type:'category',data:ty.map(d=>d.label)}),yAxis:ax({type:'value'}),series:terms.map((t,i)=>({name:t,type:'line',data:ty.map(d=>d[t]),lineStyle:{color:P[i%P.length],width:2},itemStyle:{color:P[i%P.length]},symbolSize:5}))});
  }
  function drawTitleExtras(yr){
    const XA=(X.scopes.core.all||{}), XS=((X.scopes&&X.scopes.core&&X.scopes.core[yr])||XA);
    const tw=(XS.titleWords||XA.titleWords||[]).slice().sort((a,b)=>b.diff-a.diff);
    const box=document.getElementById('ed-titlewords'); if(box){
      const hi=tw.filter(d=>d.diff>0), lo=tw.filter(d=>d.diff<0).slice().sort((a,b)=>a.diff-b.diff);
      const mx=Math.max.apply(null,tw.map(d=>Math.abs(d.diff)).concat([1]));
      function rows(arr,color){return arr.map(d=>{const w=Math.max(8,Math.round(Math.abs(d.diff)/mx*100));return '<div class="wd-row"><span class="wd-w">'+esc(d.label)+'</span><div class="wd-bar"><span style="width:'+w+'%;background:'+color+'"></span></div><span class="wd-n">'+(d.diff>0?'+':'')+d.diff+' 个百分点（高 '+d.hi+' 篇 / 低 '+d.lo+' 篇）</span></div>';}).join('');}
      box.innerHTML='<div><div class="wd-h"><b>▲ 高阅读组更常用</b>（右侧数字为命中率差，正数表示高阅读组更常见）</div><div class="wd-g">'+rows(hi,C.olive)+'</div></div><div><div class="wd-h"><b style="color:'+C.clay+'">▼ 低阅读组更常用</b>（负值表示高阅读组更少见）</div><div class="wd-g">'+rows(lo,C.clay)+'</div></div>';
    }
    const st7=(X.structures||[]).slice().sort((a,b)=>a.avgRead-b.avgRead);
    hbar('ed-struct',st7.map(d=>d.name),st7.map(d=>d.avgRead),{left:108,name:'篇均阅读',tips:st7.map(d=>d.cnt+' 篇 ｜ 篇均分享 '+d.avgShare+' ｜ 篇均涨粉 '+d.avgFans)});
    const fe=(X.features||[]).slice().sort((a,b)=>a.mult-b.mult);
    hbar('ed-features',fe.map(d=>d.name),fe.map(d=>d.mult),{left:64,name:'倍数',dec:2,unit:'×',tips:fe.map(d=>'含该元素 '+d.cnt+' 篇，篇均 '+fmt(d.withAvg)+'；不含 '+fmt(d.withoutAvg))});
    const pu=(XS.punct||XA.punct||[]);
    mk('ed-punct',{tooltip:tt({trigger:'axis',formatter:p=>{const d=pu[p[0].dataIndex];return d.label+'<br/>'+d.n+' 篇<br/>篇均阅读 '+fmt(d.avg)+' ｜ 中位 '+fmt(d.median)+'<br/>完读率 '+pct(d.comp,2)}}),legend:{data:['篇均阅读','完读率'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:48,right:48,top:36,bottom:40},xAxis:ax({type:'category',data:pu.map(d=>d.label),axisLabel:{color:C.muted,fontSize:12,interval:0}}),yAxis:[ax({type:'value',name:'篇均阅读',nameTextStyle:{color:C.muted,fontSize:12}}),ax({type:'value',axisLabel:{formatter:'{value}%',color:C.muted,fontSize:12},splitLine:{show:false}})],series:[{name:'篇均阅读',type:'bar',data:pu.map(d=>d.avg),barWidth:'42%',itemStyle:{color:C.sage}},{name:'完读率',type:'line',yAxisIndex:1,data:pu.map(d=>d.comp),lineStyle:{color:C.clay,width:2},itemStyle:{color:C.clay}}]});
  }
  function drawBodyExtras(yr){
    const XA=(X.scopes.core.all||{}), XS=((X.scopes&&X.scopes.core&&X.scopes.core[yr])||XA);
    const db=(XS.densityBands||XA.densityBands||[]);
    mk('ed-density',{tooltip:tt({trigger:'axis',formatter:p=>{const d=db[p[0].dataIndex];return d.label+' 个/千字<br/>'+d.n+' 篇<br/>篇均阅读 '+fmt(d.avg)+'<br/>完读率 '+pct(d.comp,2)}}),legend:{data:['篇均阅读','完读率'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:48,right:48,top:36,bottom:28},xAxis:ax({type:'category',data:db.map(d=>d.label)}),yAxis:[ax({type:'value',name:'篇均阅读',nameTextStyle:{color:C.muted,fontSize:12}}),ax({type:'value',axisLabel:{formatter:'{value}%',color:C.muted,fontSize:12},splitLine:{show:false}})],series:[{name:'篇均阅读',type:'bar',data:db.map(d=>d.avg),barWidth:'42%',itemStyle:{color:C.olive}},{name:'完读率',type:'line',yAxisIndex:1,data:db.map(d=>d.comp),lineStyle:{color:C.clay,width:2},itemStyle:{color:C.clay}}]});
    const dy=(XS.densityYear||XA.densityYear||[]);
    mk('ed-densyear',{tooltip:tt({trigger:'axis',formatter:p=>{const d=dy[p[0].dataIndex];return d.label+' 年<br/>中位密度 '+d.dens+' 个/千字<br/>完读率 '+pct(d.comp,2)+'<br/>n='+d.n}}),legend:{data:['中位数字密度','完读率'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:48,right:48,top:36,bottom:28},xAxis:ax({type:'category',data:dy.map(d=>d.label)}),yAxis:[ax({type:'value',name:'个/千字',nameTextStyle:{color:C.muted,fontSize:12}}),ax({type:'value',axisLabel:{formatter:'{value}%',color:C.muted,fontSize:12},splitLine:{show:false}})],series:[{name:'中位数字密度',type:'bar',data:dy.map(d=>d.dens),barWidth:'38%',itemStyle:{color:C.sage}},{name:'完读率',type:'line',yAxisIndex:1,data:dy.map(d=>d.comp),lineStyle:{color:C.clay,width:2},itemStyle:{color:C.clay}}]});
    const mx=(XS.matrix||XA.matrix||[]); const dcols=['不足1','1–3','3–5','5–8','8–12','12及以上'];
    const vals=[]; mx.forEach(r=>dcols.forEach(c=>{const cell=r[c]; if(cell&&cell.n>=5&&cell.comp!=null) vals.push(cell.comp);})); const dmmin=Math.min.apply(null,vals.concat([20])), dmmax=Math.max.apply(null,vals.concat([50]));
    const mdata=[]; mx.forEach((r,ri)=>dcols.forEach((c,ci)=>{const cell=r[c]; const ok=cell&&cell.n>=5&&cell.comp!=null; mdata.push({value:[ci,ri,ok?+cell.comp.toFixed(1):null,cell?cell.n:0,ok?pct(cell.comp,1):'—'],itemStyle:{color:ok?heatColor(cell.comp,dmmin,dmmax):'#f1eee5',borderColor:'#fbfaf5',borderWidth:1}});}));
    mk('ed-densmatrix',{tooltip:tt({formatter:p=>p.value[4]==='—'?'样本不足（'+p.value[3]+' 篇）':dcols[p.value[0]]+' 个/千字 ｜ '+mx[p.value[1]].label+'<br/>完读率 '+p.value[4]+' ｜ '+p.value[3]+' 篇'}),grid:{left:66,right:9,top:38,bottom:100},xAxis:ax({type:'category',data:dcols,name:'每千字数字个数',nameLocation:'middle',nameGap:48,nameTextStyle:{color:C.muted,fontSize:12},splitArea:{show:false},axisLabel:{color:C.brown,fontSize:12,interval:0,rotate:26,margin:8}}),yAxis:ax({type:'category',data:mx.map(r=>r.label),name:'篇幅',nameTextStyle:{color:C.muted,fontSize:12},splitArea:{show:false},axisLabel:{color:C.brown,fontSize:12,interval:0}}),visualMap:{seriesIndex:0,dimension:2,min:dmmin,max:dmmax,calculable:false,orient:'horizontal',left:'center',bottom:6,itemWidth:12,itemHeight:120,textStyle:{fontSize:12,color:C.muted},inRange:{color:['#f7f1de','#ead8a8','#dfb978','#cf955c','#bc7347','#a95a35']}},series:[{type:'heatmap',data:mdata.filter(d=>d.value[2]!=null),label:{show:true,fontSize:10,color:'#2f2e26',formatter:p=>p.value[2]==null?'':fmt(p.value[2],1)+'%' }},{type:'heatmap',data:mdata.filter(d=>d.value[2]==null).map(d=>({value:[d.value[0],d.value[1],0,d.value[3],'—'],itemStyle:{color:'#f1eee5',borderColor:'#fbfaf5',borderWidth:1}})),label:{show:true,formatter:'—',color:C.muted},tooltip:{formatter:p=>'样本不足或无有效完读率（'+p.value[3]+' 篇）'}}]});
    const op=(XS.opener||X.opener||[]).slice().sort((a,b)=>a.comp-b.comp);
    mk('ed-opener',{tooltip:tt({trigger:'axis',formatter:p=>{const d=op[p[0].dataIndex];return d.k+'<br/>'+d.n+' 篇<br/>篇均阅读 '+fmt(d.read)+' ｜ 完读率 '+pct(d.comp*100,1)+'<br/>数字密度 '+d.dens}}),legend:{show:false},grid:{left:50,right:20,top:32,bottom:30},xAxis:ax({type:'category',data:op.map(d=>d.k)}),yAxis:ax({type:'value',axisLabel:{formatter:'{value}%',color:C.muted,fontSize:12}}),series:[{name:'完读率',type:'bar',data:op.map(d=>+(d.comp*100).toFixed(1)),barWidth:'38%',itemStyle:{color:p=>op[p.dataIndex].k.indexOf('数字')>=0?C.olive:C.sage},label:{show:true,position:'top',fontSize:12,color:C.muted,formatter:p=>p.value+'%'}}]});
  }
  function drawPareto(yr){
    const A=(D.agg.core[yr]||D.agg.core.all); const cs=(A.column||[]).filter(d=>d.label!=='其他').sort((a,b)=>b.read-a.read); const tot=cs.reduce((s,d)=>s+d.read,0); let cum=0; const pe=document.getElementById('ed-pareto'); if(pe) pe.style.height='380px';
    mk('ed-pareto',{tooltip:tt({trigger:'axis',formatter:p=>{const d=cs[p[0].dataIndex];return d.label+'<br/>阅读 '+fmt(d.read)+' ｜ '+pct(d.read/tot*100,1)+'<br/>累计 '+pct(p[1]?p[1].value:0,1)}}),legend:{data:['阅读人数','累计占比'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:52,right:46,top:36,bottom:108},xAxis:ax({type:'category',data:cs.map(d=>d.label),axisLabel:{color:C.muted,fontSize:11,interval:0,rotate:42}}),yAxis:[ax({type:'value'}),ax({type:'value',max:100,axisLabel:{formatter:'{value}%',color:C.muted,fontSize:12},splitLine:{show:false}})],series:[{name:'阅读人数',type:'bar',data:cs.map(d=>d.read),barWidth:'46%',itemStyle:{color:C.olive}},{name:'累计占比',type:'line',yAxisIndex:1,data:cs.map(d=>{cum+=d.read;return +(cum/tot*100).toFixed(1);}),lineStyle:{color:C.clay,width:2},itemStyle:{color:C.clay},symbolSize:5}]});
  }
  drawSeries($('#edYear').value); drawForms(); drawLang(); drawTitleExtras($('#edYear').value); drawBodyExtras($('#edYear').value); drawPareto($('#edYear').value);
  function drawTheme(yr){
    const th=REVISED_THEME[yr]||REVISED_THEME.all; const totN=th.reduce((a,d)=>a+d.n,0)||1,totR=th.reduce((a,d)=>a+d.read,0)||1,totF=th.reduce((a,d)=>a+d.fans,0)||1;
    const supply=th.map(d=>({label:d.label,n:d.n,supply:+(d.n/totN*100).toFixed(1),readShare:+(d.read/totR*100).toFixed(1),fanShare:+(100*d.fans/totF).toFixed(1),median:d.median,fanRate:d.fanRate}));
    mk('ed-theme',{tooltip:tt({trigger:'axis',formatter:p=>{const d=supply[supply.length-1-p[0].dataIndex];return '<b>'+d.label+'</b><br/>'+d.n+' 篇（供给 '+d.supply+'%）<br/>阅读贡献 '+d.readShare+'%<br/>关注贡献 '+d.fanShare+'%<br/>阅读中位数 '+fmt(d.median,1)+'<br/>千读关注 '+fmt(d.fanRate,2)}}),legend:{data:['发文占比','阅读贡献','关注贡献'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:86,right:36,top:36,bottom:24},xAxis:ax({type:'value',max:60,axisLabel:{formatter:'{value}%',color:C.muted,fontSize:12}}),yAxis:ax({type:'category',data:supply.map(d=>d.label).reverse(),axisLabel:{color:C.brown,fontSize:12,interval:0},splitLine:{show:false}}),series:[['发文占比','supply',C.wheat],['阅读贡献','readShare',C.olive],['关注贡献','fanShare',C.clay]].map(x=>({name:x[0],type:'bar',barWidth:'22%',data:supply.map(d=>d[x[1]]).reverse(),itemStyle:{color:x[2],borderRadius:[0,3,3,0]},label:{show:true,position:'right',fontSize:12,color:C.muted,formatter:'{c}%'}}))});
  }
  function drawSeries(yr){
    const src=((X.scopes&&X.scopes.core&&X.scopes.core[yr])||{}).series||(((X.scopes&&X.scopes.core&&X.scopes.core.all)||{}).series)||[];
    const series=src.filter(s=>s.n>=8&&(s.segments||[]).filter(g=>g.n>=3).length>=3).slice(0,5); if(!series.length){const el=document.getElementById('ed-series'); if(el){const c=echarts.getInstanceByDom(el);if(c)c.dispose();el.innerHTML='<div class="note">当前年份暂无可展示的生命周期分段。</div>';} return;} const seriesBox=document.getElementById('ed-series');if(seriesBox&&!echarts.getInstanceByDom(seriesBox))seriesBox.innerHTML='';
    const serEl=document.getElementById('ed-series'); if(serEl) serEl.style.height='360px'; const SCOL=[C.olive,C.clay,C.sage,C.brown]; mk('ed-series',{tooltip:tt({trigger:'axis',formatter:p=>{return p[0].axisValue+'<br/>'+series.map((a,i)=>{const g=a.segments[p[0].dataIndex];return a.label+'：'+(g&&g.n>=3?fmt(g.median,1)+'（'+g.n+' 篇；篇均 '+fmt(g.avg)+'；完读 '+pct(g.comp,2)+'）':'样本不足');}).join('<br/>')}}),legend:{data:series.map(s=>s.label),top:0,left:'center',width:'96%',type:'plain',itemWidth:12,itemHeight:8,itemGap:8,textStyle:{color:C.muted,fontSize:11}},grid:{left:46,right:20,top:82,bottom:30},xAxis:ax({type:'category',data:['第1段','第2段','第3段','第4段']}),yAxis:ax({type:'value'}),series:series.map((s,i)=>({name:s.label,type:'line',data:s.segments.map(g=>g.n>=3?g.median:null),lineStyle:{color:SCOL[i%SCOL.length],width:2},itemStyle:{color:SCOL[i%SCOL.length]},symbolSize:5,connectNulls:false}))});
  }
  function drawForms(){
    const bf=Q.bodyFormsClean||[];
    mk('ed-forms',{tooltip:tt({trigger:'axis',formatter:p=>{const d=bf[p[0].dataIndex];return d.label+'<br/>'+d.n+' 篇<br/>阅读中位数 '+fmt(d.median,1)+'<br/>完读率 '+pct(d.comp,2)+'<br/>千读关注 '+fmt(d.fanRate,2)}}),legend:{data:['篇数','千读关注'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:44,right:46,top:36,bottom:44},xAxis:ax({type:'category',data:bf.map(d=>d.label),axisLabel:{color:C.brown,fontSize:11,interval:0,rotate:12}}),yAxis:[ax({type:'value'}),ax({type:'value',splitLine:{show:false}})],series:[{name:'篇数',type:'bar',data:bf.map(d=>d.n),barWidth:'42%',itemStyle:{color:C.sage},label:{show:true,position:'top',distance:4,fontSize:11,color:C.muted}},{name:'千读关注',type:'line',yAxisIndex:1,data:bf.map(d=>d.fanRate),lineStyle:{color:C.clay,width:2},itemStyle:{color:C.clay},label:{show:true,position:'top',distance:6,fontSize:12,color:C.clay,backgroundColor:C.card,padding:[1,2],formatter:p=>fmt(p.value,1)}}]});
  }
  // internal cases

}

/* ================= 传播与流量 ================= */
function renderDistribution(){
  setHead({eyebrow:'03 / 传播分析',h1:'读者从哪里读到我们',sub:'渠道结构 ｜ 分享机制 ｜ 爆文研究 ｜ 长期内容资产',
    lede:'这一页看三件事：<b>读者通过什么渠道读到文章</b>、<b>分享如何带来后续阅读</b>、<b>哪些内容在发表多年后仍能通过搜索被读到</b>。<br>2026 年数据截至 12 月 14 日；渠道为记录人数口径，不同渠道可能重叠。'},
    [['ds-1','渠道结构'],['ds-2','分享机制'],['ds-3','爆文研究'],['ds-4','长期内容资产']]);
  const seo=D.seo||[]; const seoTotal=seo.reduce((s,d)=>s+d.read,0);
  const html=
    sec('ds-1','传播渠道结构','数据发现','年度占比 / 记录人数可切换 · 保留月度趋势',
      '<div class="card"><h3>年度渠道结构</h3><div class="filters" style="margin-top:4px"><div class="field"><label for="dsMetric">指标</label><select id="dsMetric"><option value="pct">渠道占比（%）</option><option value="abs">记录人数</option></select></div><div class="scope-note">按年度堆叠各渠道记录人数；占比以渠道记录人数加总为分母。较小分段点击或悬停查看；搜索与推荐合计仅在表中单列，避免重复堆叠。</div></div><div id="ds-channel" class="chart tall"></div><div id="ds-channel-table"></div><div class="note">朋友圈渠道记录人数由 2023 年的 134,909 下降至 2026 年的 44,405，搜一搜由 21,117 增长至 64,586，推荐由 57,487 增长至 70,076。<br>搜索渠道的增长同时体现在绝对规模和相对占比上。2026 年尚未覆盖完整年度，绝对量比较需注明统计截止日期（12 月 14 日）。</div></div>'+
      '<div class="card"><h3>月度渠道趋势</h3><div class="filters" style="margin-top:4px"><div class="field"><label for="dsMonthlyMetric">月度指标</label><select id="dsMonthlyMetric"><option value="pct">渠道占比（%）</option><option value="abs">记录人数</option></select></div><div class="scope-note">朋友圈、搜一搜、推荐三渠道月度趋势；可点击查看具体月份</div></div><div id="ds-monthly" class="chart tall"></div></div>')+
    sec('ds-2','分享机制','数据发现','首次分享率与放大系数',
      '<div class="card"><h3>首享率与放大系数</h3><div class="hint">旧后台字段覆盖期内（2023—2025 年 11 月前）：柱 = 首次分享率，线 = 每次分享带来的阅读次数</div><div id="ds-two" class="chart tall"></div><h3 style="margin-top:12px">年度分享指标</h3><div id="ds-two-table"></div><div class="note">旧后台字段覆盖期内，首次分享率由 7.34% 提高至 9.36%，每次分享带来的阅读次数由 8.56 下降至 5.00。<br>文章获得首次分享的比例提高，但分享之后产生的阅读有所减少。需要分别评价内容的分享吸引力和后续传播规模。该字段不延伸至 2026 年。</div></div>')+
    sec('ds-3','爆文研究','数据发现','全部 723 篇阅读人数最高 10 篇',
      '<div class="card"><h3>爆文如何定义</h3><div class="note" style="border-top:none;margin-top:0;padding-top:0"><b>研究对象为全部 723 篇中阅读人数最高的 10 篇</b>。比较发布后 7 天与发布前 7 天的账号日均阅读；比值 = 后 7 天 ÷ 前 7 天；每行对应一篇，按阅读人数排序。</div></div>'+
      '<div id="ds-hit-kpis"></div>'+
      '<div class="card"><h3>Top10 发布前后 7 天账号日均阅读</h3><div class="hint">纵轴编号对应下方表格；浅色 = 前 7 天日均，深色 = 后 7 天日均</div><div id="ds-hits" class="chart tall"></div><div id="ds-hit-table"></div><div class="note">全部 723 篇推文中，阅读量最高的 10 篇包括 9 篇原创采写和 1 篇招聘资讯。阅读最高：人民视频招聘新媒体运营编辑，28,797；原创采写最高：程亚龙食品安全调查复盘，13,182。Top10 篇均阅读 11,208，合计阅读后关注 1,229。<br>爆文发布前后 7 天账号日均阅读比值中位数 2.67，普通对照文章对应比值中位数 0.90。高阅读文章通常伴随短期流量上升，但不能把增长全部归因于该文章，也不能据此判断长期留存。</div></div>'+
      detail('展开对照组：日期与类别参考匹配（非严格因果对照）','<div id="ds-controls"></div><div class="note">对照组按日期及类别参考匹配，用于提供日常波动参照，不能作为严格因果推断。</div>',false))+
    sec('ds-4','长期内容资产','数据发现','搜索来源榜单 15 条记录',
      '<div id="ds-seo-kpis"></div>'+
      '<div class="card"><h3>搜索来源文章的发表年份分布</h3><div class="hint">近一年搜索来源榜单 15 条记录，按文章发表年份汇总；部分文章发表于覆盖期之前</div><div id="ds-seo-year" class="chart"></div><div id="ds-seo-year-table"></div></div>'+
      '<div class="card"><h3>长期搜索表现突出的五篇文章</h3><div id="ds-seo-high"></div></div>'+
      '<div class="card"><h3>搜索来源榜单 15 条记录</h3><div id="ds-seo-table"></div></div>'+
      '<div class="card"><div class="note" style="border-top:none;margin-top:0;padding-top:0">15 条搜索来源记录合计 '+"10,621"+' 次阅读，其中发表多年的 GQ 编辑部访谈仍具有较高搜索表现。事件背景梳理、专业方法和职业经验具备持续被检索的可能。<br><b>运营建议：</b>将相关历史文章整理为事件复盘目录、人物访谈目录及采编方法索引，并在新文章中添加关联历史内容。<br>搜索来源榜单是有限窗口的记录，不能代表全部历史文章的搜索表现。</div></div>');
  $('#content').innerHTML=html;
  const d1=document.getElementById('ds-1'); if(d1){const p23=U.channelPct.map(d=>d.values[0]),p26=U.channelPct.map(d=>d.values[3]); d1.insertAdjacentHTML('afterbegin', kpi(kpiItem('朋友圈占比',pct(p23[0],2)+' → '+pct(p26[0],2),'2023 → 2026',true)+kpiItem('搜一搜占比',pct(p23[1],2)+' → '+pct(p26[1],2),'2023 → 2026')+kpiItem('推荐占比',pct(p23[2],2)+' → '+pct(p26[2],2),'2023 → 2026')+kpiItem('搜索+推荐合计',pct(p23[3],2)+' → '+pct(p26[3],2),'占比合计')));}
  const years=['2023','2024','2025','2026'];
  function drawChannel(){
    const mode=$('#dsMetric').value; const rows=mode==='pct'?U.channelPct:U.channelAbs;
    mk('ds-channel',{tooltip:tt({trigger:'axis',formatter:p=>p[0].axisValue+' 年<br/>'+p.map(x=>x.marker+x.seriesName+' '+(mode==='pct'?pct(x.value,2):fmt(x.value)+' 人')).join('<br/>')}),legend:{data:D.channels,top:0,width:'96%',itemWidth:12,itemGap:8,textStyle:{color:C.muted,fontSize:11}},grid:{left:60,right:18,top:100,bottom:45},xAxis:ax({type:'category',data:years}),yAxis:ax({type:'value',max:mode==='pct'?100:undefined,axisLabel:{formatter:mode==='pct'?'{value}%':undefined,color:C.muted,fontSize:11}}),series:D.channels.map((ch,i)=>({name:ch,type:'bar',stack:'channels',barWidth:'65%',data:D.channelYear.map(d=>mode==='pct'?+(100*(d[ch]||0)/D.channels.reduce((a,k)=>a+(d[k]||0),0)).toFixed(2):d[ch]||0),itemStyle:{color:[C.olive,C.clay,C.sage,C.wheat,C.oliveL,'#927e64',C.brown,'#c9a227',C.muted][i]},label:{show:mode==='pct',position:'inside',fontSize:10,color:[2,3,4,7].includes(i)?C.brown:'#fff',formatter:p=>p.value>=4?p.value.toFixed(1)+'%':''}}))});
    $('#ds-channel-table').innerHTML=tableHTML(['渠道'].concat(years),rows.map(d=>[d.name].concat(d.values.map(v=>mode==='pct'?pct(v,2):fmt(v)))));
  }
  $('#dsMetric').onchange=drawChannel; drawChannel();
  const cm=(D.channelMonth||[]); const focus=['朋友圈','搜一搜','推荐'];
  function monthShare(d,c){const sum=D.channels.reduce((s,ch)=>s+(d[ch]||0),0)||1;return +(d[c]||0)/sum*100;}
  function drawMonthly(){
    const mode=$('#dsMonthlyMetric').value;
    mk('ds-monthly',{tooltip:tt({trigger:'axis',formatter:p=>{const d=cm[p[0].dataIndex];return d.label+'<br/>'+p.map(x=>x.marker+x.seriesName+' '+fmt(x.value,2)+(mode==='pct'?'%':' 人')).join('<br/>')}}),legend:{data:focus,top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:48,right:18,top:36,bottom:40},xAxis:ax({type:'category',data:cm.map(d=>d.label),axisLabel:{color:C.muted,fontSize:11,interval:5,formatter:v=>v.slice(2).replace('-','/')}}),yAxis:ax({type:'value',axisLabel:{formatter:mode==='pct'?'{value}%':undefined,color:C.muted,fontSize:12}}),series:focus.map((k,i)=>({name:k,type:'line',showSymbol:false,data:cm.map(d=>mode==='pct'?monthShare(d,k):d[k]),lineStyle:{width:1.8,color:P[i]},itemStyle:{color:P[i]}}))});
  }
  $('#dsMonthlyMetric').onchange=drawMonthly; drawMonthly();
  const ty=(X.twoYear||[]).slice();
  mk('ds-two',{tooltip:tt({trigger:'axis',formatter:p=>{const d=ty[p[0].dataIndex];return d.year+' 年<br/>首享率 '+pct(d.firstShare*100,2)+'<br/>放大系数 '+fmt(d.amplify,2)+'<br/>n='+d.n}}),legend:{data:['首享率','放大系数'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:48,right:48,top:36,bottom:28},xAxis:ax({type:'category',data:ty.map(d=>String(d.year))}),yAxis:[ax({type:'value',name:'首享率 %',nameTextStyle:{color:C.muted,fontSize:12},axisLabel:{formatter:'{value}%',color:C.muted,fontSize:12}}),ax({type:'value',name:'放大系数',nameTextStyle:{color:C.muted,fontSize:12},splitLine:{show:false}})],series:[{name:'首享率',type:'bar',data:ty.map(d=>+(d.firstShare*100).toFixed(2)),barWidth:'40%',itemStyle:{color:C.sage},label:{show:true,position:'top',fontSize:12,color:C.muted,formatter:p=>fmt(p.value,2)+'%'}},{name:'放大系数',type:'line',yAxisIndex:1,data:ty.map(d=>d.amplify),lineStyle:{color:C.clay,width:2},itemStyle:{color:C.clay},label:{show:true,fontSize:12,color:C.clay,formatter:p=>fmt(p.value,2)}}]});
  table('#ds-two-table',[{key:'year',label:'年份'},{key:'firstShare',label:'首次分享率',num:true,fmt:v=>pct(v*100,2)},{key:'amplify',label:'放大系数',num:true,fmt:v=>fmt(v,2)},{key:'n',label:'样本篇数',num:true}],ty);
  const H=E.hitsTop10||{rows:[],controls:[],summary:{}}; const hs=H.summary||{}; const rows=H.rows||[];
  $('#ds-hit-kpis').innerHTML=kpi(kpiItem('Top10 篇均阅读',fmt(hs.topAvgRead),'9 篇原创采写 + 1 篇招聘资讯',true)+kpiItem('Top10 合计阅读后关注',fmt(hs.top10FansTotal),'10 篇合计')+kpiItem('爆文前后比值中位数',fmt(hs.topMedianRatio,2),'后 7 天 ÷ 前 7 天')+kpiItem('对照组比值中位数',fmt(hs.controlMedianRatio,2),'日期与类别参考匹配'));
  mk('ds-hits',{tooltip:tt({trigger:'axis',formatter:p=>{const d=rows[rows.length-1-p[0].dataIndex];return '<b>'+d.title+'</b><br/>前 7 天日均 '+fmt(d.pre)+'<br/>后 7 天日均 '+fmt(d.post)+'<br/>比值 '+fmt(d.ratio,2)+'<br/>阅读 '+fmt(d.read)+' ｜ 阅读后关注 '+fmt(d.fans)}}),legend:{data:['前 7 天日均','后 7 天日均'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:42,right:30,top:36,bottom:40},xAxis:ax({type:'value',name:'日均阅读',nameLocation:'middle',nameGap:24,nameTextStyle:{color:C.muted,fontSize:12}}),yAxis:ax({type:'category',data:rows.map((d,i)=>String(i+1).padStart(2,'0')).reverse(),axisLabel:{color:C.brown,fontSize:12,interval:0},splitLine:{show:false}}),series:[{name:'前 7 天日均',type:'bar',data:rows.map(d=>d.pre).reverse(),barWidth:'30%',itemStyle:{color:C.wheat}},{name:'后 7 天日均',type:'bar',data:rows.map(d=>d.post).reverse(),barWidth:'30%',itemStyle:{color:C.olive}}]});
  table('#ds-hit-table',[{key:'idx',label:'编号',num:true},{key:'title',label:'文章'},{key:'date',label:'日期'},{key:'category',label:'类别'},{key:'column',label:'栏目'},{key:'read',label:'阅读',num:true,fmt:v=>fmt(v)},{key:'fans',label:'阅读后关注',num:true,fmt:v=>fmt(v)},{key:'pre',label:'前7天日均',num:true,fmt:v=>fmt(v)},{key:'post',label:'后7天日均',num:true,fmt:v=>fmt(v)},{key:'ratio',label:'前后比值',num:true,fmt:v=>fmt(v,2)}],rows.map((r,i)=>Object.assign({idx:String(i+1).padStart(2,'0')},r)));
  table('#ds-controls',[{key:'title',label:'对照文章'},{key:'date',label:'日期'},{key:'category',label:'类别'},{key:'pre',label:'前 7 天日均',num:true,fmt:v=>fmt(v)},{key:'post',label:'后 7 天日均',num:true,fmt:v=>fmt(v)},{key:'ratio',label:'比值',num:true,fmt:v=>fmt(v,2)}],H.controls||[]);
  // SEO
  $('#ds-seo-kpis').innerHTML=kpi(kpiItem('搜索来源记录',seo.length+' 条','有限窗口榜单',true)+kpiItem('搜索阅读合计',fmt(seoTotal),'15 条记录合计')+kpiItem('最早发表年份','2018','GQ 编辑部访谈')+kpiItem('进入榜单的最新年份','2026','高洪浩商业长报道复盘'));
  table('#ds-seo-high',[{key:'name',label:'文章'},{key:'year',label:'发表年份'},{key:'read',label:'搜索阅读',num:true,fmt:v=>fmt(v)},{key:'seoTitle',label:'搜索来源标题'}],U.seoHighlights||[]);
  table('#ds-seo-table',[{key:'rank',label:'#'},{key:'title',label:'文章'},{key:'date',label:'发表日期'},{key:'year',label:'年份'},{key:'read',label:'搜索阅读',num:true,fmt:v=>fmt(v)}],seo.slice().sort((a,b)=>b.read-a.read).map((d,i)=>({rank:i+1,title:d.label,date:(d.date||'').slice(0,4)+'-'+(d.date||'').slice(4,6)+'-'+(d.date||'').slice(6,8),year:(d.date||'').slice(0,4),read:d.read})));
  const sy={}; seo.forEach(d=>{const y=(d.date||'').slice(0,4); (sy[y]=sy[y]||{year:y,n:0,read:0}); sy[y].n++; sy[y].read+=d.read;}); const sya=Object.values(sy).sort((a,b)=>a.year-b.year);
  mk('ds-seo-year',{tooltip:tt({trigger:'axis',formatter:p=>{const d=sya[p[0].dataIndex];return d.year+' 年发表 '+d.n+' 篇<br/>搜索阅读合计 '+fmt(d.read)}}),grid:{left:58,right:20,top:52,bottom:45},xAxis:ax({type:'category',data:sya.map(d=>d.year)}),yAxis:ax({type:'value',name:'搜索阅读',nameTextStyle:{color:C.muted,fontSize:12}}),series:[{type:'bar',data:sya.map(d=>d.read),barWidth:'46%',itemStyle:{color:C.olive},label:{show:true,position:'top',fontSize:12,color:C.muted}}]});
  table('#ds-seo-year-table',[{key:'year',label:'发表年份'},{key:'n',label:'进入榜单篇数',num:true},{key:'read',label:'搜索阅读合计',num:true,fmt:v=>fmt(v)}],sya);
  document.getElementById('content').insertAdjacentHTML('beforeend','<section id="ds-5"><div class="sec-h"><h2>本页结论回顾</h2><span class="tag data">数据发现</span><span class="desc">渠道、分享与搜索资产</span></div><div class="findings">'+
    [{i:'01',h:'朋友圈相对贡献收缩，搜索与推荐重要性提高',p:'<ul><li>朋友圈占比 30.25% → 12.52%；搜一搜 4.73% → 18.21%；推荐 12.89% → 19.76%。</li><li>搜索与推荐合计 17.62% → 37.98%，被发现的方式正在改变。</li><li>相对份额变化不直接归因于平台算法调整。</li></ul>',e:'朋友圈 30.25% → 12.52%；搜索与推荐合计 17.62% → 37.98%。'},
     {i:'02',h:'首享率提高，但分享后放大系数下降',p:'<ul><li>首享率 7.34% → 9.36%，放大系数 8.56 → 5.00。</li><li>分别评价内容的分享吸引力与后续传播规模。</li><li>旧字段仅覆盖 2023—2025 年 11 月前。</li></ul>',e:'首享率 7.34% → 9.36%；放大系数 8.56 → 5.00。'},
     {i:'03',h:'高阅读文章伴随短期流量抬升，但需区分文章类型',p:'<ul><li>Top10 发布前后 7 天日均阅读比值中位 2.67，全部大于 1。</li><li>第一名是招聘资讯（28,797），第二名是专业复盘（13,182），机制不同。</li><li>不能把增长全部归因于单篇文章，也不能证明长期留存效果。</li></ul>',e:'10 个爆文窗口比值全部高于 1；对照组中位 0.90。'},
     {i:'04',h:'历史内容具备持续检索价值',p:'<ul><li>15 条搜索来源记录合计 10,621 阅读。</li><li>2018 年 GQ 编辑部访谈仍获得 1,517 次搜索阅读；2025 年恒大复盘 1,522、康美药业复盘 1,409。</li><li>搜索榜单来自有限窗口，不代表全部历史流量。</li></ul>',e:'2018 年与 2022 年发表的文章仍进入近一年搜索来源榜单。'}].map(c=>'<div class="cc"><div class="idx">发现 '+c.i+'</div><h4>'+c.h+'</h4><div class="cp">'+c.p+'</div><div class="ev">'+c.e+'</div></div>').join('')+'</div></section>');

}

/* ================= 读者研究 ================= */
function renderAudience(){
  setHead({eyebrow:'04 / 读者画像',h1:'谁在读，有没有留下来',sub:'用户结构 ｜ 阅读活跃 ｜ 关注行为 ｜ 主动需求',
    lede:'这一页看读者的结构和行为：<b>谁在关注账号</b>、<b>常读活跃如何变化</b>、<b>新增与取关的情况</b>，以及读者主动点击菜单表达出的内容需求。<br>各维度分母可能不同，不进行没有直接数据支持的职业身份推断。'},
    [['au-1','用户结构'],['au-2','阅读活跃'],['au-3','关注行为'],['au-4','主动需求'],['au-5','本页结论']]);
  const p=D.profile||{}; const act=D.activity||[]; const ft=D.fanTotal||{};
  const html=
    sec('au-1','用户结构','数据发现','性别、年龄、地域与设备',
      '<div class="card"><h3>性别结构</h3><div id="au-gender" class="chart"></div></div>'+
      '<div class="card"><h3>年龄结构</h3><div id="au-age" class="chart"></div></div>'+
      '<div class="card"><h3>主要地域来源</h3><div id="au-region" class="chart"></div></div>'+
      '<div class="card"><h3>设备结构</h3><div id="au-device" class="chart"></div></div>'+
      '<div class="note" style="margin-top:8px"><b>数据发现：</b>女性用户占 70.95%，18–35 岁用户合计占 73.60%，广东、北京、上海为主要地域来源。各维度仅描述后台可见画像，不推算新闻学生、媒体从业者或职业转型人群比例。</div>')+
    sec('au-2','阅读活跃','数据发现','常读用户趋势与关键月份对照',
      '<div class="card"><h3>2026 年常读用户趋势</h3><div class="hint">柱 = 常读人数，线 = 常读比例（%）；精确数值见下方关键月份表</div><div id="au-active" class="chart tall"></div><div class="note">2026 年 1 月至 11 月，常读人数由 4,388 下降至 3,670，常读比例由 9.44% 下降至 7.22%。</div></div>'+
      '<div class="card"><h3>关键月份对照：常读人数与内容供给</h3><div id="au-months"></div><div class="note">2026 年 5 月与 7 月原创采写均为 11 篇，但 7 月常读人数比 5 月增加 826 人；同期原创运营内容由 0 篇增加至 5 篇。<br>11 月原创采写降至 5 篇，全部发文仅 7 篇，常读人数也再次下降。常读变化可能与选题、运营活动及供给节奏共同相关，不能仅用原创采写数量解释。</div></div>')+
    sec('au-3','关注行为','数据发现','2026-09-16 至 2026-12-14',
      '<div id="au-fan-kpis"></div>'+
      '<div class="card"><h3>月度新增、取关与净增关注</h3><div class="hint">柱 = 新增 / 取关，线 = 净增；9 月包含 15 天数据</div><div id="au-fan" class="chart tall"></div><div class="note">统计日期：2026-09-16 至 2026-12-14；期初关注 49,748 人，新增 1,597 人、取关 358 人、净增 1,239 人，期末 50,987 人。关注增长与内容、招募节点之间只能做关联观察，不能直接归因。</div></div>')+
    sec('au-4','主动需求','数据发现','菜单版本 2025092401',
      '<div class="card"><div class="note" style="border-top:none;margin-top:0;padding-top:0">按实际点击行为形成三类需求；菜单点击不等于报名或阅读转化，不同菜单版本不可混合计算。</div></div>'+
      '<div id="au-needs"></div>'+
      detail('展开菜单点击完整明细（版本 2025092401）','<div id="au-menu-table"></div>',false));
  $('#content').innerHTML=html;
  function pie(id,arr,color){mk(id,{tooltip:tt({trigger:'item',formatter:p=>p.name+'：'+fmt(p.value)+' 人（'+fmt(p.percent??(100*p.value/arr.reduce((a,d)=>a+d.n,0)),2)+'%）'}),legend:{bottom:0,textStyle:{color:C.muted,fontSize:12}},series:[{type:'pie',radius:['38%','62%'],center:['50%','44%'],data:arr.map((d,i)=>({name:d.k,value:d.n,itemStyle:{color:P[i%P.length]}})),label:{fontSize:12,color:C.muted,formatter:p=>p.name+' '+p.percent+'%'}}]});}
  pie('au-gender',p.gender||[]); pie('au-device',p.device||[]);
  hbar('au-age',(p.age||[]).map(d=>d.k),(p.age||[]).map(d=>d.p),{name:'占比',unit:'%',dec:1,left:86});
  hbar('au-region',(p.region||[]).map(d=>d.k),(p.region||[]).map(d=>d.n),{name:'人数',left:62,right:62});
  mk('au-active',{tooltip:tt({trigger:'axis',formatter:p=>{const d=act[p[0].dataIndex];return d.label+'<br/>常读人数 '+fmt(d.n)+'<br/>常读比例 '+pct(d.rate,2)}}),legend:{data:['常读人数','常读比例'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:48,right:44,top:36,bottom:38},xAxis:ax({type:'category',data:act.map(d=>d.label),axisLabel:{color:C.muted,fontSize:11,interval:1,formatter:v=>v.slice(2).replace('-','/')}}),yAxis:[ax({type:'value',axisLabel:{formatter:'{value}'}}),ax({type:'value',axisLabel:{formatter:'{value}%'},splitLine:{show:false}})],series:[{name:'常读人数',type:'bar',data:act.map(d=>d.n),barWidth:'48%',itemStyle:{color:C.sage},label:{show:false}},{name:'常读比例',type:'line',yAxisIndex:1,data:act.map(d=>d.rate),lineStyle:{color:C.clay,width:2},itemStyle:{color:C.clay},label:{show:false}}]});
  table('#au-months',[{key:'month',label:'月份'},{key:'regular',label:'常读人数',num:true,fmt:v=>fmt(v)},{key:'rate',label:'常读比例',num:true,fmt:v=>pct(v,2)},{key:'core',label:'原创采写',num:true},{key:'ops',label:'原创运营',num:true},{key:'all',label:'全部发文',num:true}],U.activeMonths||[]);
  $('#au-fan-kpis').innerHTML=kpi(kpiItem('统计日期','09-16 至 12-14','2026 年',true)+kpiItem('期初关注',fmt(49748),'2026-09-16 期初')+kpiItem('新增关注',fmt(ft.new||1597),'统计期内')+kpiItem('取消关注',fmt(ft.lost||358),'统计期内')+kpiItem('净增关注',fmt(ft.net||1239),'新增 − 取关')+kpiItem('期末关注',fmt(ft.last||50987),'2026-12-14'));
  const fm=D.fanMonth||[];
  mk('au-fan',{tooltip:tt({trigger:'axis',formatter:p=>{const d=fm[p[0].dataIndex];return d.label+'（'+d.days+' 天）<br/>新增 '+fmt(d.new)+'<br/>取关 '+fmt(d.lost)+'<br/>净增 '+fmt(d.net)}}),legend:{data:['新增','取关','净增'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:46,right:24,top:36,bottom:28},xAxis:ax({type:'category',data:fm.map(d=>d.label)}),yAxis:ax({type:'value'}),series:[{name:'新增',type:'bar',data:fm.map(d=>d.new),itemStyle:{color:C.olive},barWidth:'28%',label:{show:true,position:'top',fontSize:12,color:C.muted}},{name:'取关',type:'bar',data:fm.map(d=>d.lost),itemStyle:{color:C.clay},barWidth:'28%',label:{show:true,position:'top',fontSize:12,color:C.muted}},{name:'净增',type:'line',data:fm.map(d=>d.net),lineStyle:{color:C.brown,width:2},itemStyle:{color:C.brown},label:{show:true,position:'top',fontSize:11,color:C.brown}}]});

  const mn=(D.menu||[]).filter(x=>x.version==='2025092401').slice().sort((a,b)=>b.clicks-a.clicks);
  const au4=document.getElementById('au-needs'); if(au4) au4.insertAdjacentHTML('beforebegin','<div class="card"><h3>菜单点击排行（菜单版本 2025092401）</h3><div class="hint">按菜单版本独立统计，不与其他版本混合计算</div><div id="au-menu" class="chart tall"></div><div class="note">「定期招募」点击 428 次、328 人，是最突出的主动查询需求；「关于我们」186 次、167 人；「面面俱到」121 次、101 人；「媒体手记」103 次、85 人；「自媒体人」95 次、86 人；「稿件复盘」72 次、66 人；「媒笔记」72 次、60 人。</div></div><div class="card"><h3>消息关键词</h3><div class="hint">读者主动发消息中出现次数较多的关键词，样本有限，仅作需求线索</div><div class="chips">'+(D.keywords||[]).slice(0,16).map(k=>'<span class="chip">'+esc(k.label)+' <b>'+k.n+'</b></span>').join('')+'</div><div class="note">结合菜单点击与文章主题表现，以下方向可作为潜在需求：新闻采编实践、实习与职业成长、媒体行业经验、专业知识与方法。建议将招募信息、职业成长内容与采编方法内容放在更清晰的菜单入口；菜单点击不等于报名或阅读转化。</div></div>');
  mk('au-menu',{tooltip:tt({trigger:'axis',formatter:p=>{const d=mn[mn.length-1-p[0].dataIndex];return d.label+'（'+d.group+'）<br/>点击 '+d.clicks+' 次 ｜ '+d.users+' 人'}}),grid:{left:102,right:46,top:12,bottom:24},xAxis:ax({type:'value',axisLabel:{color:C.muted,fontSize:12}}),yAxis:ax({type:'category',data:mn.map(d=>d.label).reverse(),axisLabel:{color:C.brown,fontSize:12,interval:0},splitLine:{show:false}}),series:[{type:'bar',data:mn.slice().reverse().map(d=>({value:d.clicks,itemStyle:{color:d.label==='定期招募'?C.clay:C.olive}})),barWidth:'56%',label:{show:true,position:'right',fontSize:12,color:C.muted,formatter:p=>fmt(p.value)+' 次'}}]});
  const au3=document.getElementById('au-3'); if(au3) au3.insertAdjacentHTML('beforeend', detail('展开 2026 年 1 月、5 月、7 月、11 月常读对照（含较 1 月变化）', tableHTML(['月份','常读人数','常读比例','较 1 月人数变化'],[['2026-01',fmt(4388),'9.44%','—'],['2026-05',fmt(3576),'7.45%',fmt(3576-4388)],['2026-07',fmt(4402),'8.96%',fmt(4402-4388)],['2026-11',fmt(3670),'7.22%',fmt(3670-4388)]],false)));
  document.getElementById('content').insertAdjacentHTML('beforeend','<section id="au-5"><div class="sec-h"><h2>本页结论回顾</h2><span class="tag data">数据发现</span><span class="desc">固定样本与观察性结论</span></div><div class="findings">'+
    [{i:'01',h:'读者以青年群体为主，女性占比较高',p:'<ul><li>女性 70.95%；18–25 岁 34.48%，26–35 岁 39.12%，18–35 岁合计 73.60%。</li><li>广东、北京、上海为主要地域来源；iPhone 53.55%。</li><li>不能直接推算新闻学生、媒体从业者的人数及比例。</li></ul>',e:'女性 70.95%；18–35 岁合计 73.60%。'},
     {i:'02',h:'常读整体下降，但存在阶段性回升',p:'<ul><li>1–11 月常读人数 4,388 → 3,670，减少 718 人（−16.4%）。</li><li>常读比例 9.44% → 7.22%，下降 2.22 个百分点。</li><li>7 月回升至 4,402 人、8.96%，说明活跃程度存在阶段性波动。</li></ul>',e:'1 月至 11 月常读人数减少 718 人，下降 16.4%；7 月曾回升到 8.96%。'},
     {i:'03',h:'新增关注与常读活跃表现分化',p:'<ul><li>2026-09-16 至 12-14 新增 1,597 人、取关 358 人、净增 1,239 人。</li><li>期末 50,987 人，期初 49,748 人。</li><li>两组统计时间不同，需同时观察新增关注与既有读者活跃。</li></ul>',e:'同期净增关注 1,239 人，期末 50,987 人。'},
     {i:'04',h:'主动需求集中在招募、职业与采编内容',p:'<ul><li>「定期招募」菜单点击 428 次，是最突出的主动查询需求。</li><li>「面面俱到」「媒体手记」「自媒体人」「稿件复盘」「媒笔记」均有较明确点击需求。</li><li>点击不等于报名或阅读转化，不制作缺少报名数据的转化漏斗。</li></ul>',e:'定期招募 428 次 / 328 人；面面俱到 121 次；媒笔记 72 次。'}].map(c=>'<div class="cc"><div class="idx">发现 '+c.i+'</div><h4>'+c.h+'</h4><div class="cp">'+c.p+'</div><div class="ev">'+c.e+'</div></div>').join('')+'</div></section>');
  $('#au-needs').innerHTML=(U.audienceNeeds||[]).map(g=>'<div class="case-block"><h3>'+esc(g.title)+'</h3><div class="chips">'+g.items.map(it=>'<span class="chip"><b>'+esc(it.name)+'</b> '+it.clicks+' 次 / '+it.users+' 人</span>').join('')+'</div><p style="margin-top:6px">'+esc(g.note)+'</p></div>').join('');
  table('#au-menu-table',[{key:'label',label:'菜单'},{key:'group',label:'分组'},{key:'clicks',label:'点击次数',num:true},{key:'users',label:'点击人数',num:true,fmt:v=>fmt(v)}],mn);
}

/* ================= 组织与运营 ================= */
function renderOperations(){
  setHead({eyebrow:'05 / 运营分析',h1:'内容怎么持续生产',sub:'招募与组织内容 ｜ 生产稳定性 ｜ 资源配置建议 ｜ 重复发布',
    lede:'这一页看账号自己的运营动作：<b>招募与组织内容的分阶段表现</b>、<b>每周发文节奏与低频周</b>、<b>资源配置建议</b>，以及「深度重温」系列。<br>关注人数不能直接当作报名人数；现有数据缺少真实报名、录取与参与数据，无法计算真实转化率。'},
    [['op-1','招募与组织内容'],['op-2','生产稳定性'],['op-3','资源配置'],['op-4','重复发布']]);
  const labelMap={'招募预热/进行':'招募预热及进行','品牌/公告':'品牌及公告','招募回顾':'招募回顾','结营/年度总结':'结营及年度总结','录取/组队':'录取及组队'};
  const phases=(D.phases||[]).map(p=>Object.assign({},p,{label:labelMap[p.label]||p.label}));
  const low=[{y:'2023',low:3,zero:3,one:0,total:49,rate:6.12},{y:'2024',low:2,zero:1,one:1,total:49,rate:4.08},{y:'2025',low:2,zero:0,one:2,total:49,rate:4.08},{y:'2026',low:9,zero:1,one:8,total:49,rate:18.37}];
  const html=
    sec('op-1','招募与组织内容','数据发现','四类招募内容 + 一类日常组织内容',
      '<div class="card"><h3>招募内容与品牌公告</h3><div class="hint">柱 = 阅读中位数（左轴），线 = 千读关注（右轴）；品牌公告单独展示，不放入招募流程</div><div id="op-phases" class="chart tall"></div><div id="op-phase-table"></div><div class="note">当前五类合计 127 篇，累计阅读 169,016；原创运营总计 129 篇，累计阅读 171,303。两者相差 2 篇、2,287 阅读，属于未归入五类的原创运营记录。<br>录取及组队文章阅读中位数达到 4,115，体现出结果信息的集中查询需求。招募预热及进行阶段具有较好的关注效率，适合承担项目介绍和吸引潜在参与者的功能。品牌公告单独展示。</div></div>')+
    sec('op-2','内容生产稳定性','数据发现','前 49 个完整自然周',
      '<div class="card"><h3>低频周占比（前 49 个完整自然周）</h3><div class="hint">低频周 = 周一至周日全部推文 0–1 篇；每年均比较前 49 个完整自然周</div><div id="op-low" class="chart"></div><div id="op-low-table"></div><div class="note">2026 年有 5 个低频周集中在 10 月至 11 月，11 月 16 日所在周完全没有发文。<br>2025 年至 2026 年同期，原创采写由 104 篇下降至 94 篇，原创运营均为 31 篇。原创采写是原创内容供给减少的主要来源。<br>不能据此判断团队人数减少或工作能力下降。</div></div>'+
      '<div class="card"><h3>2026 年周发文日历</h3><div class="hint">每一根柱代表一个完整自然周的发文篇数；标色为低频周（0–1 篇）</div><div id="op-weekcal" class="chart"></div></div>'+
      '<div class="card"><h3>月度内容结构：原创采写与原创运营</h3><div class="hint">2023-01 至 2026-12 全部 48 个月；2026 年 12 月截至 14 日</div><div id="op-monthly" class="chart tall"></div></div>'+
      detail('展开周发文分档与篇均阅读','<div id="op-weekly"></div>',false))+
    sec('op-3','内容资源配置建议','运营建议','基于栏目、主题与稳定性研究',
      '<div class="card"><h3>内容调整方向</h3><div id="op-decision"></div><div class="note">以上属于运营试验建议，尚待验证；缺少实际工时与生产成本，不做 ROI 或自动评分，也不作为自动增减栏目的依据。</div></div>')+
    sec('op-4','重复发布：深度重温系列','数据发现','12 篇深度重温记录',
      '<div class="card"><div class="note" style="border-top:none;margin-top:0;padding-top:0">重复发布为「深度重温」系列共 <b>12 篇</b>，标题分别标注①—⑫，均为以往访谈或旧文的再次发布。</div></div>'+
      '<div class="card"><h3>深度重温 12 篇清单</h3><div id="op-revisit"></div></div>');
  $('#content').innerHTML=html;
  mk('op-phases',{tooltip:tt({trigger:'axis',formatter:p=>{const d=phases[p[0].dataIndex];return '<b>'+d.label+'</b><br/>'+d.n+' 篇<br/>阅读中位数 '+fmt(d.median,1)+'<br/>篇均阅读 '+fmt(d.avg)+'<br/>千读关注 '+fmt(d.fanRate,2)}}),legend:{data:['阅读中位数','千读关注'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:48,right:44,top:36,bottom:50},xAxis:ax({type:'category',data:phases.map(d=>d.label),axisLabel:{color:C.brown,fontSize:11,interval:0,formatter:v=>({'招募预热及进行':'招募预热','品牌及公告':'品牌公告','招募回顾':'招募回顾','结营及年度总结':'结营总结','录取及组队':'录取组队'}[v]||v)}}),yAxis:[ax({type:'value'}),ax({type:'value',max:20,splitLine:{show:false}})],series:[{name:'阅读中位数',type:'bar',data:phases.map(d=>d.median),barWidth:'40%',itemStyle:{color:C.sage},label:{show:false}},{name:'千读关注',type:'line',yAxisIndex:1,data:phases.map(d=>d.fanRate),lineStyle:{color:C.clay,width:2},itemStyle:{color:C.clay},label:{show:true,position:'top',distance:6,fontSize:12,color:C.clay,backgroundColor:C.card,padding:[1,2],formatter:p=>fmt(p.value,2)}}]});
  table('#op-phase-table',[{key:'label',label:'类型'},{key:'n',label:'篇数',num:true},{key:'median',label:'阅读中位数',num:true,fmt:v=>fmt(v,1)},{key:'fanRate',label:'千读关注',num:true,fmt:v=>fmt(v,2)},{key:'read',label:'累计阅读',num:true,fmt:v=>fmt(v)}],phases);
  mk('op-low',{tooltip:tt({trigger:'axis',formatter:p=>{const d=low[p[0].dataIndex];return d.y+' 年<br/>低频周 '+d.low+'/'+d.total+' 周<br/>占比 '+pct(d.rate,2)}}),grid:{left:46,right:20,top:24,bottom:28},xAxis:ax({type:'category',data:low.map(d=>d.y)}),yAxis:ax({type:'value',axisLabel:{formatter:'{value}%',color:C.muted,fontSize:12}}),series:[{type:'bar',data:low.map(d=>d.rate),barWidth:'42%',itemStyle:{color:p=>p.dataIndex===3?C.clay:C.olive},label:{show:true,position:'top',fontSize:12,color:C.muted,formatter:p=>fmt(p.value,2)+'%'}}]});
  table('#op-low-table',[{key:'y',label:'年份'},{key:'zero',label:'停更周',num:true},{key:'one',label:'单篇周',num:true},{key:'low',label:'低频周',num:true},{key:'total',label:'完整自然周',num:true},{key:'rate',label:'低频周占比',num:true,fmt:v=>pct(v,2)}],low);
  const cal=E.weeklyCalendar||[];
  mk('op-weekcal',{tooltip:tt({trigger:'axis',formatter:p=>{const d=cal[p[0].dataIndex];return d.week+' 当周<br/>发文 '+d.n+' 篇'+(d.low?'（低频周）':'')}}),legend:{data:['正常周','低频周（0–1 篇）'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:36,right:14,top:36,bottom:40},xAxis:ax({type:'category',data:cal.map(d=>d.label),axisLabel:{color:C.muted,fontSize:11,interval:4,rotate:36}}),yAxis:ax({type:'value',minInterval:1}),series:[{name:'正常周',type:'bar',stack:'w',data:cal.map(d=>d.low?null:d.n),barWidth:'58%',itemStyle:{color:C.olive}},{name:'低频周（0–1 篇）',type:'bar',stack:'w',data:cal.map(d=>d.low?d.n:null),barWidth:'58%',barMinHeight:5,itemStyle:{color:C.clay}}]});
  const ms=[{"month":"2023-01","core":9,"ops":7,"other":0},{"month":"2023-02","core":14,"ops":2,"other":6},{"month":"2023-03","core":23,"ops":2,"other":2},{"month":"2023-04","core":31,"ops":1,"other":0},{"month":"2023-05","core":16,"ops":3,"other":2},{"month":"2023-06","core":9,"ops":0,"other":6},{"month":"2023-07","core":8,"ops":7,"other":3},{"month":"2023-08","core":6,"ops":5,"other":4},{"month":"2023-09","core":10,"ops":1,"other":1},{"month":"2023-10","core":8,"ops":0,"other":1},{"month":"2023-11","core":18,"ops":9,"other":3},{"month":"2023-12","core":17,"ops":7,"other":3},{"month":"2024-01","core":10,"ops":2,"other":3},{"month":"2024-02","core":7,"ops":2,"other":3},{"month":"2024-03","core":14,"ops":0,"other":0},{"month":"2024-04","core":12,"ops":0,"other":3},{"month":"2024-05","core":13,"ops":0,"other":2},{"month":"2024-06","core":10,"ops":1,"other":1},{"month":"2024-07","core":7,"ops":8,"other":3},{"month":"2024-08","core":9,"ops":2,"other":2},{"month":"2024-09","core":7,"ops":4,"other":0},{"month":"2024-10","core":11,"ops":2,"other":0},{"month":"2024-11","core":13,"ops":1,"other":1},{"month":"2024-12","core":10,"ops":1,"other":5},{"month":"2025-01","core":6,"ops":6,"other":6},{"month":"2025-02","core":7,"ops":2,"other":3},{"month":"2025-03","core":9,"ops":5,"other":1},{"month":"2025-04","core":11,"ops":0,"other":3},{"month":"2025-05","core":8,"ops":1,"other":3},{"month":"2025-06","core":10,"ops":0,"other":1},{"month":"2025-07","core":9,"ops":10,"other":2},{"month":"2025-08","core":6,"ops":5,"other":1},{"month":"2025-09","core":8,"ops":1,"other":2},{"month":"2025-10","core":12,"ops":0,"other":1},{"month":"2025-11","core":13,"ops":1,"other":2},{"month":"2025-12","core":13,"ops":0,"other":2},{"month":"2026-01","core":4,"ops":6,"other":1},{"month":"2026-02","core":5,"ops":4,"other":0},{"month":"2026-03","core":10,"ops":3,"other":2},{"month":"2026-04","core":9,"ops":1,"other":1},{"month":"2026-05","core":11,"ops":0,"other":1},{"month":"2026-06","core":8,"ops":1,"other":2},{"month":"2026-07","core":11,"ops":5,"other":2},{"month":"2026-08","core":11,"ops":4,"other":1},{"month":"2026-09","core":9,"ops":3,"other":2},{"month":"2026-10","core":6,"ops":2,"other":2},{"month":"2026-11","core":5,"ops":1,"other":1},{"month":"2026-12","core":5,"ops":1,"other":0}];
  mk('op-monthly',{tooltip:tt({trigger:'axis',formatter:p=>{const d=ms[p[0].dataIndex];return d.month+'<br/>原创采写 '+d.core+' 篇<br/>原创运营 '+d.ops+' 篇<br/>其他 '+d.other+' 篇'}}),legend:{data:['原创采写','原创运营'],top:0,textStyle:{color:C.muted,fontSize:12}},grid:{left:38,right:16,top:36,bottom:38},xAxis:ax({type:'category',data:ms.map(d=>d.month),axisLabel:{color:C.muted,fontSize:12,interval:3,rotate:30}}),yAxis:ax({type:'value',name:'篇数',nameTextStyle:{color:C.muted,fontSize:12}}),series:[{name:'原创采写',type:'bar',data:ms.map(d=>d.core),barWidth:'40%',itemStyle:{color:C.olive}},{name:'原创运营',type:'bar',data:ms.map(d=>d.ops),barWidth:'40%',itemStyle:{color:C.wheat}}]});
  const wf=E.weeksFixed||[];
  $('#op-weekly').innerHTML=tableHTML(['每周发文篇数','周数','文章数','篇均阅读','篇均阅读中位'],wf.map(d=>[d.label+' 篇',d.weeks,d.articles,d.avg==null?'—':fmt(d.avg),d.median==null?'—':fmt(d.median)]))+'<div class="note">篇均阅读 = 总阅读 ÷ 文章数；每周 2 篇的周数最多。周度图使用文章平均，不使用周累计阅读。</div>';
  table('#op-decision',[{key:'direction',label:'调整方向'},{key:'content',label:'对应内容'},{key:'advice',label:'具体建议'}],U.decisionTable||[]);
  const rv=(E.reposts&&E.reposts.revisit)||[];
  table('#op-revisit',[{key:'date',label:'日期'},{key:'read',label:'阅读',num:true,fmt:v=>fmt(v)},{key:'title',label:'标题'}],rv);
}

/* ================= 新闻行业观察与采编知识 ================= */
function renderIndustry(knowledge=false){
  setHead({eyebrow:'06 / 新闻行业观察与采编知识',h1:'深度训练营在看哪些行业议题',sub:'四年议题变化 ｜ AI 与新闻生产 ｜ 职业流动与专业价值 ｜ 机构档案 ｜ 48 条采编知识',
    lede:'这一页把关键词统计与原文语境核查结合，呈现四年历史内容中的行业观察与采编经验。<br>关键词命中不等于文章主题，也不代表整个新闻行业的变化；定性案例来自目的性抽样，不能据此推算行业比例。议题趋势使用清理后的 <b>481 篇可统计文本</b>（2023—2026，2026 年截至 12 月 14 日）。'},
    [['in-1','议题演变'],['in-ai','AI 与新闻生产'],['in-career','职业与理想'],['in-inst','机构档案'],['in-kb','采编知识库'],['in-compare','案例对读'],['in-6','本页结论']]);
  const tc=Q.topicClean||[]; const topics=['人工智能','就业与实习','媒体转型','新闻理想','独立创作','新闻教育'];
  const html=
    sec('in-1','行业议题演变（四年）','数据发现','2023—2026 · 清理后 481 篇可统计文本',
      '<div class="card"><h3>六类议题关键词命中率</h3><div class="hint">按年份统计命中任一关键词的文章比例；同一篇可命中多个议题；2026 年截至 12 月 14 日</div><div id="in-topic" class="chart tall"></div><div id="in-topic-table"></div><div class="note">人工智能相关词汇命中比例增长最明显。就业与实习相关词汇持续保持较高出现比例，媒体转型和新闻理想相关讨论在 2025 年之后也处于相对较高水平。<br>独立创作相关词汇的出现比例没有持续上升，新闻教育相关讨论则存在较明显的年度波动。<br>上述数据反映深度训练营文章中的议题出现情况，不能直接推断新闻行业整体发展趋势。AI 关键词包含设计软件、背景音乐等非核心语境，词频 ≠ 文章主题比例。</div></div>')+
    sec('in-ai','AI 与新闻生产','案例分析','五个层面与原文案例',
      '<div class="card"><div class="note" style="border-top:none;margin-top:0;padding-top:0">AI 应用与讨论来自受访者自述、记者转述和研究者归纳，保留不同受访者的观点差异，不统一概括为“AI 提升效率”。</div></div>'+
      '<div id="in-ai-list"></div>')+
    sec('in-career','新闻职业流动与专业价值','案例分析','五种职业路径、四种新闻理想表达与学习能力',
      '<div id="in-career-list"></div>'+
      '<div class="card"><h3>学习能力与知识积累</h3><div class="note" style="border-top:none;margin-top:0;padding-top:0"><b>杜锐峰的阅读方法</b>：'+attrLink(650)+'。<br>杜锐峰为深度训练营往届编辑，文章中讨论在信息爆炸环境中如何建立稳定的阅读方法、辨别信息与积累知识。<br><b>新闻训练的可迁移价值</b>：信息组织、沟通表达、快速学习与调研能力；相关能力迁移的讨论还可参见 '+attrLink(601)+'、'+attrLink(650)+' 与 '+attrLink(719)+'。</div></div>')+
    sec('in-inst','媒体机构案例档案','案例分析','当前可检索 14 家机构、85 篇文章',
      '<div class="card"><div class="note" style="border-top:none;margin-top:0;padding-top:0">498 篇原创采写中，108 篇标题至少命中一个机构名称，涉及 27 个机构。现有检索档案覆盖 <b>14 家机构、86 条机构关联记录、85 篇文章</b>（按文章＋日期去重）；检索覆盖不等同于全部 108 篇。<br>档案只展示机构相关文章、人物与采编案例，不做机构能力排名；出现次数不代表合作次数、机构影响力或人脉关系。</div>'+
      '<div class="filters" style="margin-top:8px"><div class="field" style="flex:1"><label for="instSearch">搜索机构、人物或文章</label><div class="search-row"><input id="instSearch" type="search" placeholder="如：三联、程亚龙、高洪浩"><button type="button" class="minor-btn" id="instSearchClear">清空</button></div></div></div><div id="instCount" class="scope-note"></div></div>'+
      '<div id="inst-list"></div>')+
    sec('in-kb','采编案例知识库','案例分析','48 个问题 · 32 篇来源材料',
      '<div class="card"><div class="note" style="border-top:none;margin-top:0;padding-top:0">共 <b>48 个采编问题</b>，涉及 <b>32 篇来源材料</b>，均为媒体记者与编辑的实际工作经验。同一篇文章可回答多个采编问题；来源文章数量、案例问题数量分别统计。<br>分类：选题 9 · 采访 8 · 事实核查 9 · 结构与表达 9 · 编辑协作 8 · 伦理与发布 5。</div>'+
      '<div class="entry-tabs" id="kbEntries"><button type="button" data-entry="cat" class="on">按采编环节</button><button type="button" data-entry="problem">按实际问题</button><button type="button" data-entry="people">按人物与机构</button></div>'+
      '<div class="filters" style="margin-top:8px"><div class="field" style="flex:1;min-width:160px"><label for="kbSearch">搜索篇号、人物、机构、问题或关键词</label><div class="search-row"><input id="kbSearch" type="search" placeholder="输入问题关键词，如：被拒、材料不足、选题被推翻"><button type="button" class="minor-btn" id="kbSearchClear">清空</button></div></div>'+
      '<div class="field"><label for="kbExp">经验归属</label><select id="kbExp"><option value="">全部</option><option>编辑本人自述</option><option>记者转述编辑决定</option><option>记者自身采写经验</option><option>团队共同实践</option></select></div>'+
      '<div class="field"><label for="kbMat">材料类型</label><select id="kbMat"><option value="">全部</option><option>稿件复盘</option><option>媒笔记/访谈</option><option>记者手记</option><option>作者手记</option></select></div></div>'+
      '<div class="chips" id="kbQuick"></div><div class="chips" id="kbCats"></div><div class="scope-note" id="kbCount"></div></div>'+
      '<div class="card"><h3>媒体编辑方法论</h3><div class="hint">按采编环节归类的案例索引；点击专题可筛选关联卡片</div><div id="mediaTopics"></div></div>'+
      '<div id="kbList"></div>'+
      '<div class="card"><h3>课堂方法示范</h3><div class="note" style="border-top:none;margin-top:0;padding-top:0"><b>苏有鹏 · 县城衰落概念操作化</b>：'+attrLink(U.classroom.n)+'。<br>'+esc(U.classroom.intro)+'<br><b>练习：</b>'+esc(U.classroom.exercise)+'<br>'+esc(U.classroom.note)+'</div></div>')+
    sec('in-compare','案例对读（六组）','案例分析','同一问题在不同案例中的做法',
      '<div id="in-compares"></div>');
  $('#content').innerHTML=html;
  // topic chart
  const itEl=document.getElementById('in-topic'); if(itEl) itEl.style.height='360px'; mk('in-topic',{tooltip:tt({trigger:'axis',formatter:p=>{const d=tc[p[0].dataIndex];return d.label+' 年（n='+d.n+'）<br/>'+p.map(x=>x.marker+x.seriesName+' '+fmt(x.value,2)+'%').join('<br/>')}}),legend:{type:'plain',top:0,left:'center',width:'96%',itemWidth:12,itemHeight:8,itemGap:8,textStyle:{color:C.muted,fontSize:11}},grid:{left:46,right:18,top:82,bottom:30},xAxis:ax({type:'category',data:tc.map(d=>d.label)}),yAxis:ax({type:'value',axisLabel:{formatter:'{value}%',color:C.muted,fontSize:12}}),series:topics.map((t,i)=>({name:t,type:'line',data:tc.map(d=>d[t]),lineStyle:{width:2.5,color:[C.olive,C.clay,C.sage,C.brown,C.oliveL,'#927e64'][i%6],type:i%2?'dashed':'solid'},symbol:['circle','rect','triangle','diamond','pin','roundRect'][i],symbolSize:7,itemStyle:{color:[C.olive,C.clay,C.sage,C.brown,C.oliveL,'#927e64'][i%6]}}))});
  // rebuild topic table properly
  $('#in-topic-table').innerHTML=tableHTML(['议题','2023','2024','2025','2026'],[['年度样本'].concat(tc.map(d=>String(d.n)))].concat(topics.map(t=>[t].concat(tc.map(d=>pct(d[t],2))))));

  // 补回：AI 年度补充图、机构采编方法卡、核心方法专题、本页结论文本
  document.getElementById('in-ai-list').insertAdjacentHTML('beforebegin','<div class="card"><details class="fold" open><summary>AI 相关词汇的四年变化（图表与明细）</summary><div class="fold-body"><div id="in-ai-years" class="chart"></div><div id="in-ai-table"></div><div class="note">AI 关键词包含设计软件、背景音乐等非核心语境；此图作为补充，主议题趋势见上方六类议题折线图。</div></div></details></div>');
  const ai=Q.aiYears||[];
  mk('in-ai-years',{tooltip:tt({trigger:'axis',formatter:p=>{const d=ai[p[0].dataIndex];return d.year+' 年<br/>命中 '+d.hits+' / '+d.n+' 篇<br/>命中率 '+d.rate+'%'}}),grid:{left:48,right:20,top:24,bottom:28},xAxis:ax({type:'category',data:ai.map(d=>d.year)}),yAxis:ax({type:'value',axisLabel:{formatter:'{value}%',color:C.muted,fontSize:12}}),series:[{type:'bar',data:ai.map(d=>d.rate),barWidth:'44%',itemStyle:{color:C.clay,borderRadius:[3,3,0,0]},label:{show:true,position:'top',fontSize:12,color:C.muted,formatter:p=>fmt(p.value,2)+'%'}}]});
  table('#in-ai-table',[{key:'year',label:'年份'},{key:'hits',label:'命中篇数',num:true},{key:'n',label:'可统计文本',num:true},{key:'rate',label:'命中率',num:true,fmt:v=>pct(v,2)}],ai);
  const firstInstCard=document.querySelector('#in-inst .card'); if(firstInstCard) firstInstCard.insertAdjacentHTML('afterend','<div class="card"><h3>机构采编方法卡</h3><div class="hint">来自受访记者与编辑的具体经验，仅代表所选案例，不作为对整个媒体机构的统一评价</div><div id="in-orgs"></div></div>');
  const orgBox=document.getElementById('in-orgs'); if(orgBox) orgBox.innerHTML=(Q.institutions||[]).map(o=>'<div class="case-mini"><b>'+esc(o.name)+'</b><p><b>受访人物：</b>'+esc(o.people)+'<br><b>体现的方法：</b>'+esc(o.methods)+'</p>'+(o.cases||[]).map(c=>'<div class="src">'+attrLink(c.n)+' — '+esc(c.note||'')+'</div>').join('')+'</div>').join('');
  const kbFirst=document.querySelector('#in-kb .card'); if(kbFirst) kbFirst.insertAdjacentHTML('afterend','<div class="card"><h3>从个体故事进入公共议题：核心方法专题</h3><div class="hint">四位记者/编辑的案例都指向同一问题：如何通过具体人物与可验证事实解释更大范围的社会现象</div><div id="in-public"></div><div class="case-path">'+((Q.publicTopic&&Q.publicTopic.path)||[]).map(x=>'<span>'+esc(x)+'</span>').join('<i>→</i>')+'</div></div><div class="card"><h3>采访如何改变选题：初始判断 → 新证据 → 判断变化 → 最终方向</h3><div id="in-interview"></div></div><div class="card"><h3>事实核查方法：四个层面</h3><div class="note" style="border-top:none;margin-top:0;padding-top:0"><ol style="padding-left:18px">'+((Q.verificationLevels||[]).map(t=>'<li>'+esc(t)+'</li>').join(''))+'</ol></div><div id="in-verify"></div><div class="note">相关内部编辑案例见“内容与编辑”页；媒体编辑案例见本页知识卡片。</div></div>');
  const pubBox=document.getElementById('in-public'); if(pubBox) pubBox.innerHTML=((Q.publicTopic&&Q.publicTopic.cases)||[]).map(c=>'<div class="case-mini"><b>'+esc(c.note||'')+'</b><div class="src">'+attrLink(c.n)+' — '+esc(c.note||'')+'</div></div>').join('');
  const intBox=document.getElementById('in-interview'); if(intBox) intBox.innerHTML=(Q.interviewChange||[]).map(it=>'<div class="case-mini"><b>'+esc(it.title)+'</b><ol style="padding-left:18px;margin:4px 0">'+(it.steps||[]).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></div>').join('');
  const verBox=document.getElementById('in-verify'); if(verBox) verBox.innerHTML=(Q.verification||[]).map(it=>'<div class="case-mini"><b>'+esc(it.title)+'</b><p>'+esc(it.desc||'')+'</p>'+(it.cases||[]).map(c=>'<div class="src">'+attrLink(c.n)+' — '+esc(c.note||'')+'</div>').join('')+'</div>').join('');
  // AI list
  const aiMap={'AI成为新闻报道对象':'AI成为报道对象','AI承担资料处理和基础生产工作':'AI参与资料处理与生产','效率提高，也可能削弱对材料的理解':'自动化处理与材料理解','AI使用存在明确的职业边界':'事实核查与保密边界','技术越普及，编辑判断越重要':'技术环境下的专业判断'};
  const aiSpec={'AI成为报道对象':[58,373,595],'AI参与资料处理与生产':[265,363,492,666,700],'自动化处理与材料理解':[492,599,703],'事实核查与保密边界':[474,683,717],'技术环境下的专业判断':[518,579,705]};
  $('#in-ai-list').innerHTML=(Q.aiAngles||[]).map(o=>{const title=aiMap[o.title]||o.title; const cases=(o.cases||[]).slice().sort((a,b)=>(aiSpec[title]||[]).indexOf(a.n)-(aiSpec[title]||[]).indexOf(b.n)); return '<div class="case-block"><h3>'+esc(title)+'</h3><div class="src">参考来源：'+(aiSpec[title]||[]).map(n=>attrLink(n)).join(' ')+'</div><p>'+esc(o.desc||'')+'</p><div class="src-list">'+cases.map(c=>'<div>'+attrLink(c.n)+' — '+esc(c.note||'')+'</div>').join('')+'</div><div class="case-find">'+badge('案例分析')+esc(o.conclusion||'')+'</div>'+(title==='技术环境下的专业判断'?'<div class="note">'+attrLink(579)+'涉及宣传视频制作，应理解为具体工作场景中的专业判断，不能整体概括为新闻报道编辑流程。</div>':'')+'</div>';}).join('');
  // career paths
  const paths=[
   {t:'跨专业进入新闻业',ns:[164,589,653],c:'新闻行业仍能吸引不同专业背景的人群；职业选择受兴趣、表达需求、工作自主性与生活体验影响。'},
   {t:'离开媒体后重新回归',ns:[166,343],c:'职业流动具有可逆性；离开可能是职业探索的一部分。'},
   {t:'从媒体进入其他行业',ns:[203,601,628],c:'部分职业转换是专业能力在不同组织环境中的重新应用，工作能力具有连续性。'},
   {t:'从机构媒体进入独立创作',ns:[96,652],c:'独立创作给予重新定义选题与表达的机会，也需面对资源、商业模式与持续生产问题。'},
   {t:'在现实压力下选择留下',ns:[668,717],c:'留下并非单一原因，包含专业认同、生活选择与现实条件之间的权衡。'}];
  const ideals=[
   {t:'公共价值导向',ns:[652,703],c:'关注作品能否帮助具体的人、呈现被忽视的问题，或推动报道进入制度与公共讨论。'},
   {t:'工作兴趣与专业认同',ns:[564],c:'把记者首先视为一种职业，同时承认薪酬、发展与生活条件的重要性。'},
   {t:'实践中的自我怀疑',ns:[176,559],c:'因能力比较、写作速度、经验传承与现场机会减少而产生怀疑。'},
   {t:'离开新闻岗位后的价值延续',ns:[602,719],c:'离开记者岗位后，新闻训练中的资料整理、表达、沟通与公共问题意识仍在其他领域延续。'}];
  $('#in-career-list').innerHTML='<div class="card"><h3>五种职业路径</h3>'+paths.map(p=>'<div class="case-mini"><b>'+p.t+'</b><div class="src">'+p.ns.map(n=>attrLink(n)).join('；')+'</div><p>'+p.c+'</p></div>').join('')+'<div class="note">以上为不同职业路径的案例展示，来自目的性抽样，不推算行业离职率、人才流失比例或职业去向比例。</div></div>'+
    '<div class="card"><h3>新闻理想的四种表达</h3>'+ideals.map(p=>'<div class="case-mini"><b>'+p.t+'</b><div class="src">'+p.ns.map(n=>attrLink(n)).join('；')+'</div><p>'+p.c+'</p></div>').join('')+'<div class="note">职业路径说明“去了哪里”，新闻理想讨论“为什么选择、仍重视什么”；不能用是否继续当记者评价新闻教育成果。</div></div>';
  // institutions
  function renderInst(q){
    q=(q||'').trim().toLowerCase(); const rows=(U.institutions||[]).filter(o=>!q||(o.name+' '+o.people.join(' ')+' '+o.articles.map(a=>a.title).join(' ')).toLowerCase().includes(q));
    $('#instCount').textContent='当前显示 '+rows.length+' 家机构；点击机构卡片展开人物、文章、报道领域与关联采编案例。';
    $('#inst-list').innerHTML=rows.map(o=>{const arts=o.articles.map(a=>'<li>'+(a.n?attrLink(a.n)+'《'+esc(a.title)+'》':esc(a.title))+' · '+a.date+'（'+esc(a.column||'—')+'）</li>').join(''); const links=(o.linked||[]).map(id=>{const k=(U.knowledge48||[]).find(x=>x.id===id); return k?'<li>问题 '+k.id+'：'+esc(k.question)+'</li>':'';}).join(''); return '<details class="inst-card"><summary><b>'+esc(o.name)+'</b><span>'+o.articleN+' 篇相关文章</span></summary><div class="inst-body"><div><b>相关人物及受访时身份：</b>'+esc((o.peopleRoles||o.people).join('、')||'—')+'</div><div><b>相关文章及发表日期：</b><ul>'+arts+'</ul></div><div><b>涉及报道领域：</b>'+esc(o.columns.join('、')||'—')+'</div><div><b>可查看的采编案例：</b>'+(links?'<ul>'+links+'</ul>':'<span>暂无关联知识卡片</span>')+'</div></div></details>';}).join('');
  }
  $('#instSearchClear').onclick=()=>{const el=$('#instSearch');el.value='';el.dispatchEvent(new Event('input',{bubbles:true}));el.focus();};
  $('#instSearch').addEventListener('input',e=>renderInst(e.target.value)); renderInst('');
  // knowledge base
  const K=U.knowledge48||[]; const cats=['全部','选题','采访','事实核查','结构与表达','编辑协作','伦理与发布'];
  let kbState={cat:'全部',entry:'cat',topic:null,q:''};
  $('#kbCats').innerHTML=cats.map((c,i)=>'<button type="button" class="chip-btn'+(i===0?' on':'')+'" data-cat="'+c+'">'+c+(i?' '+(U.knowledge48.filter(k=>k.cat===c).length):'')+'</button>').join('');
  $('#mediaTopics').innerHTML=(U.mediaTopics||[]).map(mt=>'<div class="case-mini"><b>'+esc(mt.name)+'</b><div class="src">'+mt.articles.map(a=>attrLink(a.n)).join(' ')+'</div><button type="button" class="chip-btn mini" data-topic="'+esc(mt.name)+'">查看关联卡片</button></div>').join('');
  function renderKB(){
    let list=K.slice();
    if(kbState.cat!=='全部') list=list.filter(k=>k.cat===kbState.cat);
    if(kbState.topic){const mt=(U.mediaTopics||[]).find(m=>m.name===kbState.topic); if(mt){const nums=new Set(mt.nums); list=list.filter(k=>k.nums.some(n=>nums.has(n)));}}
    if($('#kbExp').value) list=list.filter(k=>k.experience===$('#kbExp').value);
    if($('#kbMat').value) list=list.filter(k=>k.material===$('#kbMat').value);
    const q=kbState.q.trim().toLowerCase();
    if(q) list=list.filter(k=>k.search.toLowerCase().includes(q)||String(k.id)===q||k.nums.some(n=>String(n)===q));
    $('#kbCount').textContent='显示 '+list.length+' / '+K.length+' 条问题'+(kbState.topic?'；媒体编辑方法论：'+kbState.topic:'')+(kbState.cat!=='全部'?'；环节：'+kbState.cat:'');
    $('#kbList').innerHTML=list.map(k=>'<details class="kb-card" data-id="'+k.id+'"><summary><span class="kb-q"><b>'+k.id+'.</b> '+esc(k.question)+'</span><span class="kb-meta">'+esc(k.orgPerson||k.person)+' ｜ '+esc(k.cat)+'</span></summary><div class="kb-body"><div class="kb-tags"><span class="pill">'+esc(k.cat)+'</span><span class="pill">'+esc(k.experience)+'</span><span class="pill">'+esc(k.material)+'</span></div><div><b>案例：</b>'+esc(k.case)+'</div><div><b>方法：</b>'+esc(k.method)+'</div><div><b>适用边界：</b>'+esc(k.boundary)+'</div><div><b>受访者/作者：</b>'+esc(k.person)+'</div><div><b>原文出处：</b>'+k.sources.map(s=>attrRef(s.n)+' · '+s.date).join('；')+'</div><div><b>检索词：</b>'+esc([String(k.id),k.nums.join('、'),k.cat,k.person,k.question.split(/[？?]/)[0]].join('｜'))+'</div></div></details>').join('')||'<div class="card">没有符合条件的问题，换一个关键词或清除筛选。</div>';
  }
  $('#kbCats').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return; kbState.cat=b.dataset.cat; kbState.topic=null; $('#kbCats').querySelectorAll('.chip-btn').forEach(x=>x.classList.toggle('on',x===b)); renderKB();});
  $('#mediaTopics').addEventListener('click',e=>{const b=e.target.closest('[data-topic]');if(!b)return; kbState.topic=kbState.topic===b.dataset.topic?null:b.dataset.topic; renderKB();});
  $('#kbSearchClear').onclick=()=>{const el=$('#kbSearch');el.value='';el.dispatchEvent(new Event('input',{bubbles:true}));el.focus();};
  $('#kbSearch').addEventListener('input',e=>{kbState.q=e.target.value; renderKB();});
  $('#kbExp').addEventListener('change',renderKB); $('#kbMat').addEventListener('change',renderKB);
  function quickChips(){const q=$('#kbQuick'); if(!q)return; if(kbState.entry==='problem'){q.innerHTML='<span class="scope-note">常见问题：</span>'+['采访被拒','材料不足','选题被推翻','大量录音','核实转述信息'].map(x=>'<button type="button" class="chip-btn mini" data-quick="'+x+'">'+x+'</button>').join('');} else if(kbState.entry==='people'){q.innerHTML='<span class="scope-note">人物/机构：</span>'+['高洪浩','雪梨王','程亚龙','三联生活周刊','晚点LatePost','新京报','苏有鹏','李彤'].map(x=>'<button type="button" class="chip-btn mini" data-quick="'+x+'">'+x+'</button>').join('');} else {q.innerHTML='';}}
$('#kbEntries').addEventListener('click',e=>{const b=e.target.closest('[data-entry]');if(!b)return; kbState.entry=b.dataset.entry; $('#kbEntries').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); const inp=$('#kbSearch'); if(kbState.entry==='problem'){inp.placeholder='输入问题关键词，如：被拒、材料不足、选题被推翻';} else if(kbState.entry==='people'){inp.placeholder='输入人物或机构，如：高洪浩、三联、新京报';} else {inp.placeholder='输入篇号、人物、机构、问题或关键词';} quickChips(); inp.focus();});
$('#kbQuick').addEventListener('click',e=>{const b=e.target.closest('[data-quick]');if(!b)return; $('#kbSearch').value=b.dataset.quick; kbState.q=b.dataset.quick; renderKB();});
quickChips();
  renderKB();
  { const _kbL=document.getElementById('kbList'); const _kbFirstCard=document.querySelector('#in-kb .card'); if(_kbL&&_kbFirstCard) _kbFirstCard.insertAdjacentElement('afterend',_kbL); const _instL=document.getElementById('inst-list'); const _instFirstCard=document.querySelector('#in-inst .card'); if(_instL&&_instFirstCard) _instFirstCard.insertAdjacentElement('afterend',_instL); }
  // comparisons
  $('#in-compares').innerHTML=(U.caseComparisons||[]).map((c,i)=>'<div class="case-block"><div class="case-num">对读 '+(i+1)+'</div><h3>'+esc(c.title)+'</h3><ul class="cmp-list">'+c.points.map(p=>'<li><b>'+attrLink(p.n)+'</b>：'+esc(p.text)+'</li>').join('')+'</ul><div class="case-find">'+badge('案例分析')+esc(c.conclusion)+'</div></div>').join('');
  document.getElementById('content').insertAdjacentHTML('beforeend','<section id="in-6"><div class="sec-h"><h2>本页结论回顾</h2><span class="tag case">案例分析</span><span class="desc">词表统计 + 人工案例核查</span></div><div class="findings">'+
    [{i:'01',h:'AI 正在改变新闻生产的工作分配',p:'<ul><li>AI 既有作为报道对象的一面，也进入资料整理、录音转写、翻译、框架搭建等具体环节。</li><li>效率提高的同时，人工整理材料本身承担的理解与判断功能不应被忽略。</li><li>敏感调查、公开资料整理与商业检索的证据和保密要求不同，不能使用统一流程。</li></ul>',e:'AI 词表命中率 8.59% → 37.50%；93 篇命中文章经过语境检查。'},
     {i:'02',h:'职业流动具有双向性，新闻训练价值可迁移',p:'<ul><li>存在跨专业进入、离开后回归、转向学术与企业、独立创作与选择留下等多种路径。</li><li>新闻理想在公共价值、专业认同、自我怀疑与价值延续中有不同表达。</li><li>案例为目的性抽样，不推算行业比例。</li></ul>',e:'五种职业路径均来自原文案例，不推算行业离职率或职业去向比例。'},
     {i:'03',h:'深度报道的核心能力是把个体经验连接到公共议题',p:'<ul><li>夏杰艺用动机、结构、历史三个维度剖题；李一鸣从个人处境解释产业劳动分工；雪梨王强调编辑把稿件往公共性上拽。</li><li>采访不仅是收集材料，也会修正最初判断。</li><li>核实工作的关键是判断证据之间的关系与独立性。</li></ul>',e:'从个体故事进入公共议题：人物或事件 → 研究问题 → 微观社会环境 → 制度历史 → 多来源核实 → 回到个体。'},
     {i:'04',h:'编辑的专业作用贯穿报道全过程',p:'<ul><li>编辑帮助发现新的研究问题、判断材料是否充分、检查事实与表达准确性、调整结构、推动公共价值。</li><li>采编案例知识库收录 48 个问题、32 篇来源材料；深度训练营内部编辑实践五组案例见“采编知识”。</li><li>媒体编辑方法论专题按选题判断、采访指导与补采、事实核查、结构与表达、公共价值与伦理、编辑与记者协作组织。</li></ul>',e:'48 个采编问题 / 32 篇来源；六组案例对读。'}].map(c=>'<div class="cc"><div class="idx">发现 '+c.i+'</div><h4>'+c.h+'</h4><div class="cp">'+c.p+'</div><div class="ev">'+c.e+'</div></div>').join('')+'</div></section>');


  const keep=knowledge?['in-inst','in-kb','in-compare','in-6']:['in-1','in-ai','in-career','in-6'];
  const findings=document.querySelectorAll('#in-6 .cc');
  findings.forEach((el,i)=>{if(knowledge?i<2:i>=2)el.remove();});
  document.querySelectorAll('#content > section').forEach(el=>{
    if(!keep.includes(el.id)){el.querySelectorAll('.chart').forEach(c=>{const inst=echarts.getInstanceByDom(c);if(inst)inst.dispose();});el.remove();}
  });
  if(knowledge){
    document.getElementById('in-6').insertAdjacentHTML('beforebegin',sec('ed-6','深度训练营内部采编实践','案例分析','五组「成稿＋作者/编辑手记」对照',
      '<div class="card"><div class="note" style="border-top:none;margin-top:0;padding-top:0">本模块专门研究深度训练营自身如何完成选题、采访、编辑、改稿和事实核查。五组案例共对应 10 篇原文，<b>不纳入媒体采编案例知识库的统计</b>。案例材料根据成稿与作者/编辑手记整理，研究发现为研究者归纳。</div></div>'+
      '<div id="ed-cases"></div>'+
      '<div class="card"><h3>内部采编流程（据现有手记归纳）</h3><div class="flow">'+U.flowSteps.map((s,i)=>'<span class="flow-step"><b>'+(i+1)+'</b>'+s+'</span>'+(i<U.flowSteps.length-1?'<span class="flow-arrow">→</span>':'')).join('')+'</div><div class="note">采访、补充采访、改稿与事实核查之间存在反复；该流程根据现有手记归纳，不代表训练营所有稿件均严格执行相同流程。</div></div>'+
      '<div class="card"><h3>内部采编实践综合结论</h3><div class="note" style="border-top:none;margin-top:0;padding-top:0"><b>深度训练营内部编辑主要承担以下职责：</b><ol style="padding-left:18px;margin:4px 0 8px"><li>确认选题价值与采访方向。</li><li>指导背景资料整理和采访提纲设计。</li><li>发现采访不足并推动补采。</li><li>调整文章结构和语言表达。</li><li>核查专业信息、事实及媒体报道来源。</li><li>帮助新作者理解具体修改背后的原因。</li></ol>这些案例同时体现了深度训练营的稿件生产功能和新闻教育功能。</div></div>'));
  $('#ed-cases').innerHTML=(U.internalCases||[]).map(c=>'<div class="case-block"><div class="case-num">案例 '+c.id+'</div><h3>'+esc(c.question)+'</h3><div class="case-src"><div><b>成稿：</b>'+artRef(c.final.n)+'</div><div><b>复盘：</b>'+artRef(c.review.n)+'</div></div><p>'+esc(c.background)+'</p><div class="case-find">'+badge('案例分析')+'<b>研究发现：</b>'+esc(c.finding)+'</div></div>').join('');
    setHead({eyebrow:'07 / 采编知识',h1:'从真实报道中积累采编知识',sub:'机构档案 ｜ 采编知识库 ｜ 案例对读 ｜ 内部采编实践',lede:'以记者访谈、编辑手记与稿件复盘为基础，整理实际采编经验。媒体采编知识库的 48 个问题与内部采编实践五组案例分别统计。案例为目的性抽样，不用于机构排名或行业比例推断。'},[['in-inst','机构档案'],['in-kb','采编知识库'],['in-compare','案例对读'],['ed-6','内部采编实践'],['in-6','本页结论']]);
  }else{
    setHead({eyebrow:'06 / 行业观察',h1:'深度训练营在看哪些行业议题',sub:'四年议题变化 ｜ AI 与新闻生产 ｜ 职业流动与专业价值',lede:'关键词统计结合原文语境核查，呈现四年历史内容中的行业观察。关键词命中不等于文章主题，也不代表整个新闻行业的变化；定性案例来自目的性抽样。议题趋势使用清理后的 <b>481 篇可统计文本</b>（2023—2026，2026 年截至 12 月 14 日）。'},[['in-1','议题演变'],['in-ai','AI 与新闻生产'],['in-career','职业与理想'],['in-6','本页结论']]);
  }
}

/* ================= 数据与研究方法 ================= */function renderMethod(){
  setHead({eyebrow:'说明 / 数据口径与研究边界',h1:'数字是怎么来的，边界在哪里',sub:'四种统计口径 ｜ 样本关系 ｜ 定性研究分类 ｜ 统计规则',
    lede:'这一页集中说明统计口径、样本关系、定性材料分类与使用边界。定量与定性材料分别计算、分别标注，不混用样本。主题贡献板块已按 78 篇复核清单调整为 470 篇；其余定量图表仍为原始 498 篇采写快照，待逐篇后台指标补齐后统一重算。<br>2026 年数据截至 2026 年 12 月 14 日；历史文章与近期文章的阅读积累时间不同。'},
    [['me-cover','数据覆盖'],['me-1','四种口径'],['me-2','样本关系'],['me-def','指标定义'],['me-3','定性分类'],['me-4','统计规则']]);
  const scopes=['core','orig','nonad','all'].map(k=>{const a=D.agg[k].all.kpi; return {label:SCOPES[k],n:a.n,avg:a.avg,median:a.median,read:a.read,fans:a.fans,comp:a.comp,share:a.share,shareRate:a.shareRate,fanRate:a.fanRate};});
  const html=
    sec('me-1','四种统计口径','研究方法','全期（2023-01-01 至 2026-12-14）',
      '<div class="card"><h3>口径对照</h3><div id="me-scope-table"></div><div class="note">原创内容（采写+运营）= 原创采写 + 原创运营；剔除推广 = 全部推文剔除 29 篇商业推广；全部推文 723 篇累计阅读 1,010,715，适合观察账号整体运营。累计阅读为各篇阅读人数加总，不等于独立读者数量。<br>默认研究口径为原创采写 498 篇：累计阅读 749,937，阅读后关注 7,609，分享 54,955，平均完读率 28.22%。</div></div>')+
    sec('me-2','样本关系','研究方法','不同研究任务使用不同样本',
      '<div class="card"><div id="me-sample-table"></div><div class="note">481 篇和 486 篇采用不同的分析处理规则：481 篇用于正文形式与行业议题关键词统计；486 篇为既有回归模型样本，保留各自计算口径，不把两者混为同一样本。<br>2026 年数据截至 12 月 14 日；跨年度比较优先使用同期数据；筛选联动时跨年趋势图保持完整序列。</div></div>')+
    sec('me-3','定性研究分类','研究方法','四类材料分别归属与计数',
      '<div class="card"><h3>四类定性材料</h3><div class="grid2">'+
        [['深度训练营内部采编实践','五组「最终成稿＋作者/编辑手记」案例，共 10 篇原文，不纳入媒体采编案例知识库统计。'],['媒体记者与编辑的实际工作经验','48 个采编问题、32 篇来源材料，来源为媒体记者与编辑的访谈、手记与稿件复盘。'],['新闻职业经历与专业价值讨论','职业流动、新闻理想、新闻训练迁移等案例，来自目的性抽样，不推算行业比例。'],['课堂教学与方法示范','如苏有鹏县城衰落概念操作化练习，明确标注为假设练习，不计入 48 条媒体采编问题。']].map(x=>'<div class="card" style="margin-top:8px"><h3>'+x[0]+'</h3><div class="note" style="border-top:none;margin-top:4px">'+x[1]+'</div></div>').join('')+
      '</div><div class="note">依据原文中的实际参与者、具体工作场景和决策行为判断案例归属。同一文章可包含多个采编问题，同一采编项目也可能对应成稿、作者手记和编辑手记等多篇材料。案例问题数量、来源文章数量、独立报道项目数量分别统计。</div></div>')+
    sec('me-4','统计规则与使用边界','研究方法','口径说明与限制',
      '<div class="card"><h3>统计规则</h3><ul class="rule-list">'+(U.statRules||[]).map(r=>'<li>'+r+'</li>').join('')+'</ul></div>'+
      '<div class="card"><h3>阅读与因果边界</h3><ul class="rule-list"><li>2026 年所有年度数据注明截至 12 月 14 日；2026 年跨年度比较优先使用同期数据。</li><li>历史文章拥有更长阅读积累时间，近期文章的累计阅读仍可能增长；即使采用同期口径，也不能完全消除阅读积累时间差异。</li><li>主题、标题、正文存在混杂；单因素关系与回归只说明关联，不宣称因果；未控制曝光时长、推送位置、作者差异。</li><li>小样本栏目、机构、停更后首篇与招聘资讯只作为线索，不做过度排名或定论。</li><li>渠道记录人数可能重叠，各渠道加总不等于账号全部人数；用户画像各维度分母可能不同，不进行未经支持的交叉画像分析。</li><li>首享率、放大系数为旧后台字段，覆盖 2023—2025 年 11 月前，不外推到 2026 年；2025 年 11 月前后送达字段名称不同，不拼接跨年度打开率趋势。</li><li>渠道、常读、关注、菜单为账号级固定数据，不随文章筛选变化。</li></ul></div>');

  $('#content').innerHTML=html;
  const coverTable=tableHTML(['项目','数量','说明'],[
    ['全部发表记录','723 篇','后台去重后的发表记录'],['原文档案','719 篇','历史文章正文档案'],['匹配成功','710 篇','709 条精确匹配 + 1 条同日高相似标题匹配'],['后台记录未匹配正文','13 条','匹配失败'],['正文未匹配后台记录','9 篇','—'],['原创采写','498 篇','默认研究口径'],['匹配到档案的原创采写','488 篇','正文长度、相关性分析使用'],['清理后可统计文本','481 篇','清理文末推荐、署名与无有效正文记录后'],['现有回归模型','486 篇','关键变量完整样本，保留为既有计算结果'],['覆盖日期','2023-01-01 至 2026-12-14','48 个自然月，1,444 天'],['内部采编实践','5组、10篇','训练营内部编辑研究'],['媒体采编知识库','48个问题、32篇来源','媒体专业实践研究']]);
  document.getElementById('content').insertAdjacentHTML('afterbegin', sec('me-cover','数据覆盖范围','研究方法','从后台记录到可统计文本','<div class="card"><h3>数据覆盖与匹配结果</h3>'+coverTable+'<div class="note">不同样本承担不同研究任务：498 篇用于发布量、栏目与标题；488 篇用于正文长度与相关；481 篇用于正文形式与关键词；486 篇用于回归模型。2026 年为部分年度，截至 12 月 14 日。</div></div>'));
  const cat=D.agg.all.all.category; const m1=document.querySelector('#me-1 .card'); if(m1) m1.insertAdjacentHTML('beforeend','<h3 style="margin-top:12px">内容类别构成（全部推文 723 篇）</h3>'+tableHTML(['内容类别','篇数','篇均阅读','阅读中位数','完读率'],cat.filter(c=>c.n>0).map(c=>[c.label,c.n,fmt(c.avg),fmt(c.median),pct(c.comp,2)])));
  const m2=document.querySelector('#me-2 .card'); if(m2) m2.insertAdjacentHTML('afterend','<details class="fold"><summary>展开：正文清洗与统计结果</summary><div class="fold-body"><ul><li>统一正文清洗规则后，710 篇记录的正文长度中位数为 5299；数字密度与完读率的相关系数为 0.396（n=488）。</li><li>原文第 422、555、556、677、696、708、711 篇清理后没有可统计正文，不作为正常短文参与正文特征研究。</li><li>可统计文本 481 篇用于正文形式与关键词统计；488 篇用于正文长度与相关分析；486 篇用于回归模型。</li></ul><p><b>完读率零值记录：</b>第 614 篇《我们如何报道新闻中的女性？》为讲座通知；第 626 篇《一键“夯”实快乐｜五一放假通知》为通知及文章合集，两篇完读率均为 0。</p><p>2026 年：94 篇完读率 22.10%；排除两篇零值后 22.58%；同时排除 9 篇播客简介后 21.94%；2025 年同期 30.66%。</p></div></details>');
  const defTable=tableHTML(['指标','定义'],[['篇均阅读','阅读人数合计 ÷ 文章数'],['阅读中位数','文章按阅读人数排序后处于中间位置的数值'],['千读关注','阅读后关注人数合计 ÷ 阅读人数合计 × 1000'],['分享人数比','分享人数合计 ÷ 阅读人数合计'],['完读率','逐篇后台完读率的算术平均，不是按阅读人数加权的整体完读率'],['累计阅读人数加总','各篇阅读人数加总，不是公众号独立读者数'],['首享率 / 放大系数','旧后台字段，仅覆盖 2023—2025 年 11 月前，不外推至 2026 年'],['常读比例','公众号后台聚合指标，不是真实用户留存率'],['数字密度','正文每 1,000 个字符中出现的数字个数'],['低频周','完整自然周内发文 0—1 篇'],['爆文','全部 723 篇中阅读人数最高的 10 篇；不按流量增长筛选']]);
  const me2=document.getElementById('me-2'); if(me2) me2.insertAdjacentHTML('afterend', sec('me-def','指标定义','研究方法','每个数字的分母','<div class="card"><h3>核心指标</h3>'+defTable+'</div>'));
  const me4=document.getElementById('me-4'); if(me4) me4.insertAdjacentHTML('beforeend','<div class="card"><h3>使用边界</h3><ul class="rule-list"><li>篇均阅读受少数爆文影响：同时看中位数、P90、分布与剔除极值结果。</li><li>主题、标题、正文存在混杂：单因素关系与回归只说明关联，不宣称因果；未控制曝光时长、推送位置、作者差异。</li><li>小样本栏目、机构、停更后首篇与招聘资讯只作为线索，不做过度排名或定论。</li><li>渠道人数可能重叠，各渠道加总不等于账号全部人数；搜索来源榜单窗口不同，不合并排名。</li><li>用户画像各维度分母可能不同，不进行未经支持的交叉画像分析。</li><li>词频使用每万字符标准化次数；全文分词词表与候选字符串匹配口径不同，不拼成一条趋势。</li><li>筛选联动：年份与口径切换后，适用图表、样本量与对应结论同步更新；跨年趋势图保持完整序列。</li></ul></div><div class="card"><h3>定性研究边界</h3><ul class="rule-list"><li>关键词命中与语义主题不同：人工智能词表仍包含设计软件、背景音乐等非核心语境，37.50% 不是人工智能主题文章占比。</li><li>文末推荐、署名与无有效正文内容会造成统计污染；议题趋势与正文形式按清理后的 481 篇统计。</li><li>语境检查覆盖人工智能相关 93 篇命中文章、职业相关词表 41 篇命中文章，并结合代表性访谈、编辑手记和稿件复盘做案例比较；未对全部 481 篇完成人工语义编码。</li><li>典型案例为<b>目的性抽样</b>，不能据此计算整个新闻行业的离职率、职业去向比例或机构能力排名。</li><li>受访者个人观点与研究者综合归纳分开表述；新闻理想与职业路径相关结论来自个案，不推断整体。</li></ul></div>');
  table('#me-scope-table',[{key:'label',label:'口径'},{key:'n',label:'篇数',num:true},{key:'avg',label:'篇均阅读',num:true,fmt:v=>fmt(v,1)},{key:'median',label:'阅读中位数',num:true,fmt:v=>fmt(v,1)},{key:'read',label:'累计阅读',num:true,fmt:v=>fmt(v)},{key:'fans',label:'阅读后关注',num:true},{key:'comp',label:'平均完读率',num:true,fmt:v=>pct(v,2)},{key:'share',label:'分享人数',num:true},{key:'shareRate',label:'分享人数比',num:true,fmt:v=>pct(v,2)},{key:'fanRate',label:'千读关注',num:true,fmt:v=>fmt(v,2)}],scopes);
  table('#me-sample-table',[{key:'scope',label:'数据范围'},{key:'n',label:'数量',num:true},{key:'use',label:'使用场景'}],U.methodSamples||[]);
}


/* ================= 启动 ================= */
renderShell();
const rawPage=document.body.dataset.page; const page=rawPage.indexOf('.html')>=0?rawPage:rawPage+'.html';
if(page==='index.html'||page==='index') renderOverview();
else if(page==='01-editorial.html') renderEditorial();
else if(page==='02-distribution.html') renderDistribution();
else if(page==='03-audience.html') renderAudience();
else if(page==='04-operations.html') renderOperations();
else if(page==='05-industry.html') renderIndustry(false);
else if(page==='07-knowledge.html') renderIndustry(true);
else if(page==='06-method.html') renderMethod();


// 局部阅读辅助：仅在表格需要横向滚动时显示提示。
(function(){
  const root=document.getElementById('content');
  if(!root||!window.ResizeObserver||!window.MutationObserver)return;
  const seen=new WeakSet();
  const update=el=>{if(!el.isConnected)return;const hint=el.previousElementSibling;
    const overflow=el.clientWidth>0&&el.scrollWidth>el.clientWidth+1;
    if(hint&&hint.classList.contains('table-scroll-hint'))hint.hidden=!overflow;
    el.classList.toggle('table-scrollable',overflow);
    const first=el.querySelector('th:first-child');
    el.classList.toggle('table-pin-first',!!(overflow&&first&&first.offsetWidth<=el.clientWidth*.46));
  };
  const ro=new ResizeObserver(entries=>entries.forEach(e=>update(e.target)));
  function scan(){root.querySelectorAll('.tbl-wrap').forEach(el=>{
    if(!seen.has(el)){seen.add(el);const hint=document.createElement('div');hint.className='table-scroll-hint';hint.textContent='↔ 横滑查看完整表格';hint.hidden=true;el.before(hint);ro.observe(el);}
    update(el);
  });}
  let pending=false;
  const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;scan();});}};
  new MutationObserver(schedule).observe(root,{childList:true,subtree:true});
  root.addEventListener('toggle',schedule,true);scan();
})();

const initializedSummaryTables=new WeakSet();
function openSummaryTables(){document.querySelectorAll('details.fold').forEach(d=>{
 if(initializedSummaryTables.has(d))return;
 const t=d.querySelector('summary')?.textContent||'';
 if(d.querySelector('table,.chart')&&!/文章清单|文章明细|篇目|原文清单|爆文清单|逐篇|来源文章|文章列表/.test(t)){
  initializedSummaryTables.add(d);d.open=true;
  const h=d.querySelector('summary');if(h&&/^展开/.test(t))h.textContent=t.replace(/^展开(?:明细)?[：:\s]*/,'');
 }
});}
openSummaryTables();
new MutationObserver(()=>openSummaryTables()).observe(document.getElementById('content'),{childList:true,subtree:true});
requestAnimationFrame(()=>chartInstances.forEach(c=>{try{if(!c.isDisposed()&&c.getDom().isConnected)c.resize();}catch(e){}}));