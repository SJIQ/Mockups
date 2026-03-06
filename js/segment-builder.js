/**
 * Segment Builder - Create custom shopper segments from demographics and transaction rules
 */
(function () {
  'use strict';

  var RULE_TYPES = [
    { id: 'gender', label: 'Gender', options: ['All', 'Male', 'Female'] },
    { id: 'age', label: 'Age band', options: ['18–24', '25–34', '35–44', '45–54', '55+'] },
    { id: 'geography_area', label: 'Metro/Regional', options: ['All', 'Metro', 'Regional'] },
    { id: 'geography_state', label: 'State', options: ['All Australia', 'NSW', 'VIC', 'QLD', 'WA', 'SA'] },
    { id: 'product', label: 'Product purchased', options: [] },
    { id: 'purchase_condition', label: 'Purchase condition', options: ['Any', 'On sale', 'Full price'] },
    { id: 'time_period', label: 'Time period', options: ['Last 4 weeks', 'Last 8 weeks', 'Last 12 weeks', 'Last 3 months', 'Last 26 weeks'] }
  ];

  var savedSegments = [];
  var ruleIdCounter = 0;

  function getProductOptions() {
    var opts = ['Any product'];
    if (typeof window.BRANDS === 'object') {
      Object.keys(window.BRANDS).forEach(function (cat) {
        window.BRANDS[cat].forEach(function (b) {
          opts.push(b + ' (' + cat + ')');
        });
      });
    }
    return opts;
  }

  function initProductOptions() {
    var productRule = RULE_TYPES.find(function (r) { return r.id === 'product'; });
    if (productRule) productRule.options = getProductOptions();
  }

  function createRuleRow(id) {
    var typeSelect = '<select class="rule-type" data-rule-id="' + id + '">';
    RULE_TYPES.forEach(function (rt) {
      typeSelect += '<option value="' + rt.id + '">' + rt.label + '</option>';
    });
    typeSelect += '</select>';

    var valueSelect = '<select class="rule-value" data-rule-id="' + id + '">';
    RULE_TYPES[0].options.forEach(function (o) {
      valueSelect += '<option>' + o + '</option>';
    });
    valueSelect += '</select>';

    return '<div class="segment-rule-row" data-rule-id="' + id + '">' +
      '<span class="rule-and">AND</span>' +
      typeSelect +
      valueSelect +
      '<button type="button" class="rule-remove" data-rule-id="' + id + '" aria-label="Remove condition">&times;</button>' +
      '</div>';
  }

  function updateValueOptions(ruleId, typeId) {
    var row = document.querySelector('.segment-rule-row[data-rule-id="' + ruleId + '"]');
    if (!row) return;
    var typeDef = RULE_TYPES.find(function (r) { return r.id === typeId; });
    var valueSelect = row.querySelector('.rule-value');
    if (!valueSelect || !typeDef) return;
    valueSelect.innerHTML = typeDef.options.map(function (o) {
      return '<option>' + o + '</option>';
    }).join('');
  }

  function addRule() {
    ruleIdCounter++;
    var container = document.getElementById('segment-rules');
    if (!container) return;
    var isFirst = container.children.length === 0;
    var html = createRuleRow(ruleIdCounter);
    if (isFirst) {
      html = html.replace('<span class="rule-and">AND</span>', '<span class="rule-and rule-and-first">Where</span>');
    }
    container.insertAdjacentHTML('beforeend', html);

    var newRow = container.querySelector('.segment-rule-row[data-rule-id="' + ruleIdCounter + '"]');
    newRow.querySelector('.rule-type').addEventListener('change', function () {
      updateValueOptions(ruleIdCounter, this.value);
      updatePreview();
    });
    newRow.querySelector('.rule-value').addEventListener('change', updatePreview);
    newRow.querySelector('.rule-remove').addEventListener('click', function () {
      newRow.remove();
      if (container.children.length > 0) {
        container.querySelector('.segment-rule-row').querySelector('.rule-and').textContent = 'Where';
        container.querySelector('.segment-rule-row').querySelector('.rule-and').classList.add('rule-and-first');
      }
      updatePreview();
    });
    updatePreview();
  }

  function getRules() {
    var rows = document.querySelectorAll('.segment-rule-row');
    var rules = [];
    rows.forEach(function (row) {
      var typeEl = row.querySelector('.rule-type');
      var valueEl = row.querySelector('.rule-value');
      if (typeEl && valueEl) {
        rules.push({ type: typeEl.value, value: valueEl.value });
      }
    });
    return rules;
  }

  function rulesToDefinition(rules) {
    return rules.map(function (r) {
      var label = RULE_TYPES.find(function (t) { return t.id === r.type; });
      return (label ? label.label + ': ' : '') + r.value;
    }).join(' AND ');
  }

  function estimateSize(rules) {
    if (rules.length === 0) return null;
    var base = 7120000;
    var mult = 1;
    rules.forEach(function (r) {
      if (r.type === 'gender' && r.value !== 'All') mult *= 0.5;
      else if (r.type === 'age') mult *= 0.18;
      else if (r.type === 'geography_area' && r.value !== 'All') mult *= (r.value === 'Metro' ? 0.62 : 0.38);
      else if (r.type === 'geography_state' && r.value !== 'All Australia') mult *= 0.22;
      else if (r.type === 'product' && r.value !== 'Any product') mult *= 0.12;
      else if (r.type === 'purchase_condition' && r.value !== 'Any') mult *= (r.value === 'On sale' ? 0.35 : 0.65);
      else if (r.type === 'time_period') mult *= (r.value === 'Last 4 weeks' ? 0.4 : r.value === 'Last 8 weeks' ? 0.65 : r.value === 'Last 12 weeks' ? 0.85 : r.value === 'Last 3 months' ? 0.9 : 1);
    });
    return Math.round(base * mult);
  }

  function updatePreview() {
    var rules = getRules();
    var el = document.getElementById('preview-estimate');
    var container = document.getElementById('segment-preview');
    if (!el || !container) return;
    if (rules.length === 0) {
      el.classList.add('hidden');
      container.querySelector('.text-gray-500')?.classList.remove('hidden');
      return;
    }
    container.querySelector('.text-gray-500')?.classList.add('hidden');
    var est = estimateSize(rules);
    el.textContent = 'Est. ' + (est >= 1000000 ? (est / 1000000).toFixed(2) + 'M' : est.toLocaleString()) + ' shoppers';
    el.classList.remove('hidden');
  }

  function getSegmentName() {
    var input = document.getElementById('segment-name');
    return input ? input.value.trim() : '';
  }

  function saveSegment() {
    var rules = getRules();
    var name = getSegmentName();
    if (rules.length === 0) {
      alert('Add at least one condition.');
      return;
    }
    if (!name) {
      name = rulesToDefinition(rules).slice(0, 60);
      if (rulesToDefinition(rules).length > 60) name += '…';
    }
    var est = estimateSize(rules);
    savedSegments.push({
      id: Date.now(),
      name: name,
      rules: rules,
      definition: rulesToDefinition(rules),
      estimatedShoppers: est
    });
    renderSavedSegments();
    renderOverlapMatrix();
    document.getElementById('segment-name').value = '';
    clearRules();
    updatePreview();
  }

  function clearRules() {
    var container = document.getElementById('segment-rules');
    if (container) container.innerHTML = '';
    updatePreview();
  }

  function deleteSegment(id) {
    savedSegments = savedSegments.filter(function (s) { return s.id !== id; });
    renderSavedSegments();
    renderOverlapMatrix();
  }

  function renderSavedSegments() {
    var tbody = document.getElementById('saved-segments-table');
    var empty = document.getElementById('saved-segments-empty');
    if (!tbody || !empty) return;
    if (savedSegments.length === 0) {
      tbody.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }
    empty.classList.add('hidden');
    tbody.innerHTML = savedSegments.map(function (s) {
      var estStr = s.estimatedShoppers >= 1000000 ? (s.estimatedShoppers / 1000000).toFixed(2) + 'M' : s.estimatedShoppers.toLocaleString();
      return '<tr class="border-b border-gray-100 hover:bg-gray-50">' +
        '<td class="py-3 px-4 font-medium">' + escapeHtml(s.name) + '</td>' +
        '<td class="py-3 px-4 text-gray-600">' + escapeHtml(s.definition) + '</td>' +
        '<td class="py-3 px-4 text-right">' + estStr + '</td>' +
        '<td class="py-3 px-4 text-right"><button type="button" class="text-red-600 hover:text-red-800 text-sm" data-delete="' + s.id + '">Delete</button></td>' +
        '</tr>';
    }).join('');
    tbody.querySelectorAll('[data-delete]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        deleteSegment(parseInt(btn.getAttribute('data-delete'), 10));
      });
    });
  }

  function escapeHtml(s) {
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function overlapRate(i, j) {
    if (i === j) return 100;
    var seed = (i * 7 + j * 11) % 20;
    return Math.max(2, Math.min(25, seed + 5));
  }

  function renderOverlapMatrix() {
    var el = document.getElementById('overlap-matrix');
    if (!el) return;
    if (savedSegments.length < 2) {
      el.innerHTML = '<p class="text-gray-500">Save 2+ segments to see overlap.</p>';
      return;
    }
    var html = '<table class="w-full border-collapse"><thead><tr><th class="text-left py-2 px-3 font-semibold text-gray-700"></th>';
    savedSegments.forEach(function (s) {
      html += '<th class="text-left py-2 px-3 font-semibold text-gray-700">' + escapeHtml(s.name.slice(0, 25)) + (s.name.length > 25 ? '…' : '') + '</th>';
    });
    html += '</tr></thead><tbody>';
    savedSegments.forEach(function (s, i) {
      html += '<tr class="border-b border-gray-100"><td class="py-2 px-3 font-medium text-gray-700">' + escapeHtml(s.name.slice(0, 25)) + (s.name.length > 25 ? '…' : '') + '</td>';
      savedSegments.forEach(function (t, j) {
        var rate = overlapRate(i, j);
        var overlapEst = i === j ? s.estimatedShoppers : Math.round((Math.min(s.estimatedShoppers, t.estimatedShoppers) * rate / 100));
        html += '<td class="py-2 px-3 text-gray-600">' + (i === j ? '—' : rate + '% (' + (overlapEst >= 1000000 ? (overlapEst / 1000000).toFixed(2) + 'M' : overlapEst.toLocaleString()) + ')') + '</td>';
      });
      html += '</tr>';
    });
    html += '</tbody></table>';
    el.innerHTML = html;
  }

  function init() {
    if (typeof initNav === 'function') initNav('segment-builder');
    initProductOptions();
    addRule();
    document.getElementById('btn-add-rule')?.addEventListener('click', addRule);
    document.getElementById('btn-clear')?.addEventListener('click', clearRules);
    document.getElementById('btn-save-segment')?.addEventListener('click', saveSegment);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
