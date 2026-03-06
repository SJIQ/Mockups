/**
 * Pure HTML/CSS chart renderer - works without ApexCharts or any CDN
 */
(function () {
  'use strict';

  function escapeHtml(s) {
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function getColorForValue(val, ranges) {
    for (var i = 0; i < ranges.length; i++) {
      if (val >= ranges[i].from && val <= ranges[i].to) return ranges[i].color;
    }
    return '#E2E8F0';
  }

  function subtitleHtml(options) {
    return (options && options.subtitle) ? '<p class="chart-subtitle">' + escapeHtml(options.subtitle) + '</p>' : '';
  }

  function renderBarChart(containerId, data, options) {
    var container = document.getElementById(containerId);
    if (!container) return;
    options = options || {};
    var maxVal = Math.max.apply(null, data.values.map(function (v) { return Math.abs(Number(v)); }));
    if (maxVal === 0) maxVal = 1;
    var isHorizontal = options.horizontal !== false;
    var colors = options.colors || ['#00857C'];

    var html = subtitleHtml(options) + '<div class="chart-bars ' + (isHorizontal ? 'chart-horizontal' : 'chart-vertical') + '">';
    data.labels.forEach(function (label, i) {
      var val = data.values[i];
      var pct = (Math.abs(val) / maxVal) * 100;
      var color = Array.isArray(colors) && colors[i] ? colors[i] : (colors[0] || '#00857C');
      if (isHorizontal) {
        html += '<div class="chart-row"><span class="chart-label">' + escapeHtml(label) + '</span>' +
          '<div class="chart-bar-wrap"><div class="chart-bar" style="width:' + pct + '%;background:' + color + '"></div>' +
          '<span class="chart-value">' + (typeof val === 'number' ? val.toLocaleString() : val) + '</span></div></div>';
      } else {
        html += '<div class="chart-col"><div class="chart-bar-wrap" style="height:200px"><div class="chart-bar" style="height:' + pct + '%;background:' + color + '"></div></div>' +
          '<span class="chart-label">' + escapeHtml(label) + '</span><span class="chart-value">' + (typeof val === 'number' ? val.toLocaleString() : val) + '</span></div>';
      }
    });
    html += '</div>';
    container.innerHTML = html;
  }

  function renderStackedBarChart(containerId, data, options) {
    var container = document.getElementById(containerId);
    if (!container) return;
    options = options || {};
    var colors = options.colors || ['#00857C', '#003B5C'];
    var labels = data.labels || [];
    var series = data.series || [{ name: 'A', values: [] }, { name: 'B', values: [] }];
    var maxVal = 0;
    labels.forEach(function (_, i) {
      var tot = (series[0].values[i] || 0) + (series[1].values[i] || 0);
      if (tot > maxVal) maxVal = tot;
    });
    if (maxVal === 0) maxVal = 1;
    var html = subtitleHtml(options) + '<div class="chart-bars chart-horizontal chart-stacked">';
    labels.forEach(function (label, i) {
      var v1 = series[0].values[i] || 0;
      var v2 = series[1].values[i] || 0;
      var tot = v1 + v2;
      var barPct = (tot / maxVal) * 100;
      var s1Pct = tot > 0 ? (v1 / tot) * 100 : 0;
      var s2Pct = tot > 0 ? (v2 / tot) * 100 : 0;
      html += '<div class="chart-row"><span class="chart-label">' + escapeHtml(label) + '</span>' +
        '<div class="chart-bar-wrap"><div class="chart-stack" style="width:' + barPct + '%">' +
        '<div class="chart-bar chart-stack-1" style="width:' + s1Pct + '%;background:' + colors[0] + '" title="' + escapeHtml(series[0].name) + ': ' + v1 + '"></div>' +
        '<div class="chart-bar chart-stack-2" style="width:' + s2Pct + '%;background:' + colors[1] + '" title="' + escapeHtml(series[1].name) + ': ' + v2 + '"></div></div>' +
        '<span class="chart-value">' + (typeof tot === 'number' ? tot.toLocaleString() : tot) + '</span></div></div>';
    });
    html += '</div><div class="chart-legend"><span class="legend-swatch" style="background:' + colors[0] + '"></span>' + escapeHtml(series[0].name) + ' <span class="legend-swatch" style="background:' + colors[1] + '"></span>' + escapeHtml(series[1].name) + '</div>';
    container.innerHTML = html;
  }

  function renderGroupedBarChart(containerId, data, options) {
    var container = document.getElementById(containerId);
    if (!container) return;
    options = options || {};
    var colors = options.colors || ['#00857C', '#E87722'];
    var html = subtitleHtml(options) + '<div class="chart-bars chart-horizontal chart-grouped">';
    data.labels.forEach(function (label, i) {
      var s1 = data.series[0].values[i];
      var s2 = data.series[1].values[i];
      html += '<div class="chart-row"><span class="chart-label">' + escapeHtml(label) + '</span><div class="chart-bar-wrap chart-grouped-wrap">' +
        '<div class="chart-bar chart-bar-1" style="width:' + s1 + '%;background:' + colors[0] + '" title="' + data.series[0].name + ': ' + s1 + '"></div>' +
        '<div class="chart-bar chart-bar-2" style="width:' + s2 + '%;background:' + colors[1] + '" title="' + data.series[1].name + ': ' + s2 + '"></div></div>' +
        '<span class="chart-value">' + s1 + '/' + s2 + '</span></div>';
    });
    html += '</div><div class="chart-legend"><span class="legend-swatch" style="background:' + colors[0] + '"></span>' + escapeHtml(data.series[0].name) + ' <span class="legend-swatch" style="background:' + colors[1] + '"></span>' + escapeHtml(data.series[1].name) + '</div>';
    container.innerHTML = html;
  }

  function renderHeatmap(containerId, data, options) {
    var container = document.getElementById(containerId);
    if (!container) return;
    options = options || {};
    var rows, cols, matrix;
    if (data.data) {
      var rowKey = data.rowKey || 'y', colKey = data.colKey || 'x', valKey = data.valKey || 'z';
      var rowSet = {}, colSet = {};
      data.data.forEach(function (d) {
        rowSet[d[rowKey]] = 1;
        colSet[d[colKey]] = 1;
      });
      rows = Object.keys(rowSet);
      cols = Object.keys(colSet);
      matrix = rows.map(function () { return cols.map(function () { return null; }); });
      data.data.forEach(function (d) {
        var ri = rows.indexOf(d[rowKey]);
        var ci = cols.indexOf(d[colKey]);
        if (ri >= 0 && ci >= 0) matrix[ri][ci] = d[valKey];
      });
    } else {
      rows = data.rows || [];
      cols = data.cols || [];
      matrix = data.matrix || [];
    }
    var ranges = options.ranges || [{ from: 0, to: 10, color: '#E0F2F1' }, { from: 11, to: 20, color: '#80CBC4' }, { from: 21, to: 35, color: '#00857C' }];
    var html = subtitleHtml(options) + '<div class="chart-heatmap"><table class="heatmap-table"><thead><tr><th></th>';
    cols.forEach(function (c) { html += '<th>' + escapeHtml(c) + '</th>'; });
    html += '</tr></thead><tbody>';
    rows.forEach(function (row, ri) {
      html += '<tr><th>' + escapeHtml(row) + '</th>';
      cols.forEach(function (col, ci) {
        var val = matrix[ri] && matrix[ri][ci] !== undefined ? matrix[ri][ci] : '-';
        var color = typeof val === 'number' ? getColorForValue(val, ranges) : '#f8fafc';
        html += '<td style="background:' + color + '">' + (typeof val === 'number' ? val : '-') + '</td>';
      });
      html += '</tr>';
    });
    html += '</tbody></table></div>';
    container.innerHTML = html;
  }

  function renderFunnel(containerId, data, options) {
    var opts = options || {};
    opts.horizontal = true;
    opts.colors = opts.colors || ['#00857C'];
    opts.subtitle = opts.subtitle;
    renderBarChart(containerId, { labels: data.labels, values: data.values }, opts);
  }

  function renderLineChart(containerId, data, options) {
    var container = document.getElementById(containerId);
    if (!container) return;
    options = options || {};
    var series = data.series || [{ name: 'Value', values: data.values }];
    var labels = data.labels || [];
    var colors = options.colors || ['#00857C', '#003B5C', '#43B02A', '#E87722'];
    var maxVal = 0;
    series.forEach(function (s) {
      s.values.forEach(function (v) { if (v > maxVal) maxVal = v; });
    });
    if (maxVal === 0) maxVal = 1;
    var h = 200;
    var html = subtitleHtml(options) + '<div class="chart-line"><svg viewBox="0 0 400 ' + (h + 40) + '" class="chart-line-svg">';
    var xScale = labels.length > 1 ? 340 / (labels.length - 1) : 0;
    series.forEach(function (s, si) {
      var pts = s.values.map(function (v, i) {
        var x = 30 + (xScale * i);
        var y = h + 20 - (v / maxVal) * h;
        return x + ',' + y;
      }).join(' ');
      html += '<polyline fill="none" stroke="' + (colors[si] || colors[0]) + '" stroke-width="2" points="' + pts + '"/>';
    });
    html += '</svg><div class="chart-line-labels">';
    labels.forEach(function (l) { html += '<span>' + escapeHtml(l) + '</span>'; });
    html += '</div><div class="chart-line-legend">';
    series.forEach(function (s, i) { html += '<span style="color:' + (colors[i] || colors[0]) + '">' + escapeHtml(s.name) + '</span>'; });
    html += '</div></div>';
    container.innerHTML = html;
  }

  function renderDonut(containerId, data, options) {
    var container = document.getElementById(containerId);
    if (!container) return;
    options = options || {};
    var total = data.values.reduce(function (a, b) { return a + b; }, 0);
    if (total === 0) total = 1;
    var colors = options.colors || ['#00857C', '#003B5C', '#E87722'];
    var deg = 0;
    var html = subtitleHtml(options) + '<div class="chart-donut"><div class="donut-wrap"><div class="donut-ring" style="background:conic-gradient(';
    data.values.forEach(function (v, i) {
      var pct = (v / total) * 100;
      html += (i > 0 ? ',' : '') + (colors[i] || colors[0]) + ' ' + deg + 'deg ' + (deg + pct * 3.6) + 'deg';
      deg += pct * 3.6;
    });
    html += ')"></div><div class="donut-center"><span class="donut-total">100%</span></div></div><div class="donut-legend">';
    data.labels.forEach(function (l, i) {
      html += '<span><i style="background:' + (colors[i] || colors[0]) + '"></i>' + escapeHtml(l) + ' ' + Math.round((data.values[i] / total) * 100) + '%</span>';
    });
    html += '</div></div>';
    container.innerHTML = html;
  }

  function renderTreemap(containerId, data, options) {
    var container = document.getElementById(containerId);
    if (!container) return;
    options = options || {};
    var items = data.items || data;
    var total = items.reduce(function (a, b) { return a + (b.value !== undefined ? b.value : b.y); }, 0);
    if (total === 0) total = 1;
    var colors = options.colors || ['#00857C', '#003B5C', '#43B02A', '#E87722', '#64748B'];
    var html = subtitleHtml(options) + '<div class="chart-treemap">';
    items.forEach(function (item, i) {
      var val = item.value !== undefined ? item.value : item.y;
      var pct = (val / total) * 100;
      html += '<div class="treemap-cell" style="width:' + pct + '%;background:' + (colors[i] || colors[0]) + '">' + escapeHtml(item.label || item.x) + ' ' + val + '%</div>';
    });
    html += '</div>';
    container.innerHTML = html;
  }

  function renderSparkline(containerId, data, options) {
    var container = document.getElementById(containerId);
    if (!container) return;
    var vals = Array.isArray(data) ? data : (data && Array.isArray(data.values)) ? data.values : [];
    if (vals.length === 0) return;
    var maxVal = Math.max.apply(null, vals);
    if (maxVal === 0) maxVal = 1;
    var color = (options && options.color) || '#00857C';
    var html = '<div class="chart-sparkline">';
    vals.forEach(function (v) {
      html += '<div class="spark-bar" style="height:' + (v / maxVal) * 100 + '%;background:' + color + '"></div>';
    });
    html += '</div>';
    container.innerHTML = html;
  }

  window.renderChartFallback = {
    bar: renderBarChart,
    stackedBar: renderStackedBarChart,
    groupedBar: renderGroupedBarChart,
    heatmap: renderHeatmap,
    funnel: renderFunnel,
    line: renderLineChart,
    donut: renderDonut,
    treemap: renderTreemap,
    sparkline: renderSparkline
  };
})();
