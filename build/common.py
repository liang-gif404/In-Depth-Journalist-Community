# -*- coding: utf-8 -*-
import json, os
ROOT = '/app/.omega-out/deepcamp-analytics'
NAV = [('index.html','总览'),('01-content.html','内容分析'),
       ('02-distribution.html','传播分析'),('03-users.html','用户分析'),
       ('04-strategy.html','运营策略')]

def nav(cur):
    items = ''.join(
        '<a href="%s" class="%s">%s</a>' % (u, 'on' if u==cur else '', t) for u,t in NAV)
    return ('<div class="nav"><div class="nav-in">'
            '<span class="brand">深度训练营 <span>·</span> 内容分析</span>%s'
            '</div></div>') % items

def head(cur, title, eyebrow, h1, sub, lede_html, subnav=None):
    sub_html = ''
    if subnav:
        items = ''.join('<a href="#%s">%s</a>' % (i, t) for i, t in subnav)
        sub_html = '<div class="subnav"><div class="subnav-in"><span class="lab">本页</span>%s</div></div>' % items
    return '''<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>%s</title>
<link rel="stylesheet" href="assets/style.css">
<script src="assets/echarts.min.js"></script>
</head>
<body>
%s
<div class="wrap">
<div class="page-h">
  <div class="eyebrow">%s</div>
  <h1>%s</h1>
  <div class="sub">%s</div>
  <div class="lede">%s</div>
</div>
%s
''' % (title, nav(cur), eyebrow, h1, sub, lede_html, sub_html)

def foot(data_obj, extra_js=''):
    data = json.dumps(data_obj, ensure_ascii=False)
    return '''
<footer>
  <b>深度训练营 · 内容运营分析</b> ｜ 数据区间 2023-01-01 — 2026-12-14 ｜
  样本：723 篇文章（2023-01-01 ~ 2026-12-14，46 个月连续）+ 1,444 天 × 8 渠道流量 ｜
  数据快照，非实时。｜ <a href="index.html">返回总览</a>
  <br>口径说明：传播类字段（首享率、放大系数、回看率）只有在 2023-2025 的部分导出文件中具备（552 篇），相关图表只覆盖该区间。
</footer>
</div>
<script src="assets/charts.js"></script>
<script>window.__DATA__ = %s;</script>
<script>
%s
</script>
</body>
</html>''' % (data, extra_js)

def write(name, html):
    p = os.path.join(ROOT, name)
    open(p,'w',encoding='utf-8').write(html)
    print('written', name, len(html))
