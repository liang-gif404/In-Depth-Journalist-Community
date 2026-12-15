/* 共享图表工具 */
(function(global){
  const C = {olive:'#66702f',oliveL:'#8f9954',clay:'#b4653f',wheat:'#d6c690',
             sage:'#9aa07a',brown:'#3d3b2e',muted:'#75735f',line:'#d9d5c3'};
  const charts = [];
  const AX = () => ({
    axisLine:{lineStyle:{color:C.line}},
    axisLabel:{color:C.muted,fontSize:11,hideOverlap:true},
    splitLine:{lineStyle:{color:'#e6e2d3'}}
  });
  const TT = () => ({backgroundColor:'#fbfaf5',borderColor:C.line,
    textStyle:{color:C.brown,fontSize:12},
    extraCssText:'box-shadow:0 2px 10px rgba(0,0,0,.08);border-radius:4px'});
  const fmt = n => (n==null||isNaN(n)) ? '—' : Math.round(n).toLocaleString('en-US');
  const pct = (n,d=1) => (n==null||isNaN(n)) ? '—' : (n*100).toFixed(d)+'%';

  function mk(id, opt){
    const el = document.getElementById(id);
    if(!el || !global.echarts) return null;
    const ch = global.echarts.init(el, null, {renderer:'svg'});
    ch.setOption(opt);
    charts.push(ch);
    return ch;
  }
  global.addEventListener('resize', ()=>charts.forEach(c=>c.resize()));

  // 通用柱+线组合
  function combo(id, cfg){
    return mk(id, {
      tooltip:{trigger:'axis', ...TT()},
      legend:{data:cfg.series.map(s=>s.name), top:0, type:'scroll', itemGap:8, textStyle:{color:C.muted,fontSize:10.5}},
      grid:{left:cfg.left||50, right:cfg.right||54, top:32, bottom:28},
      xAxis:{type:'category', data:cfg.x, ...AX(), splitLine:{show:false}},
      yAxis:[{type:'value', name:cfg.yName||'', nameTextStyle:{color:C.muted,fontSize:10}, ...AX()},
             {type:'value', name:cfg.y2Name||'', nameTextStyle:{color:C.muted,fontSize:10}, ...AX(), splitLine:{show:false},
              axisLabel:{formatter:cfg.y2Fmt||'{value}', color:C.muted, fontSize:10}}],
      series: cfg.series
    });
  }

  // 横向条形
  function hbar(id, cfg){
    return mk(id, {
      tooltip:{trigger:'axis', axisPointer:{type:'shadow'}, ...TT(),
        formatter: cfg.tip},
      grid:{left:cfg.left||90, right:cfg.right||60, top:cfg.top||16, bottom:22},
      xAxis:{type:'value', ...AX()},
      yAxis:{type:'category', data:cfg.y, ...AX(), splitLine:{show:false},
        axisLabel:Object.assign({color:C.brown, fontSize:11.5, interval:0}, cfg.axisLabel||{})},
      series: cfg.series
    });
  }

  // 表格渲染
  function table(sel, cols, rows, opt={}){
    const t = document.querySelector(sel);
    if(!t) return;
    t.querySelector('thead').innerHTML = '<tr>' + cols.map(c=>
      '<th class="'+(c.num?'num':'')+'">'+c.label+'</th>').join('') + '</tr>';
    t.querySelector('tbody').innerHTML = rows.map(r=>'<tr>' + cols.map(c=>{
      let v = r[c.key];
      if(c.fmt) v = c.fmt(v, r);
      return '<td class="'+(c.num?'num':'')+'">'+v+'</td>';
    }).join('') + '</tr>').join('');
  }

  global.CT = {C, AX, TT, fmt, pct, mk, combo, hbar, table, charts};
})(window);
