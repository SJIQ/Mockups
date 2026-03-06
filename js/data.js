/**
 * IQVIA Shopper Intelligence - Chemist Warehouse Shopper Analytics
 * Mock data from IQVIA Consumer Connect Panel (7M+ Chemist Warehouse shoppers)
 * Categories: OTC, vitamins, skincare, allergy, digestive health
 * Geography: Metro/Regional and State (NSW, VIC, QLD, WA, SA) for benchmarking
 */
(function () {
  'use strict';

  const CATEGORIES = ['Pain Relief', 'Cold and Flu', 'Vitamins', 'Skincare', 'Allergy', 'Digestive Health'];
  const BRANDS = {
    'Pain Relief': ['Nurofen', 'Panadol', 'Voltaren', 'Advil', 'Herron'],
    'Cold and Flu': ['Codral', 'Lemsip', 'Sudafed', 'Dimetapp', 'Demazin'],
    'Vitamins': ['Blackmores', 'Swisse', "Nature's Own", 'Cenovis', 'Berocca'],
    'Skincare': ['Cetaphil', 'La Roche-Posay', 'CeraVe', 'Neutrogena', 'QV'],
    'Allergy': ['Telfast', 'Zyrtec', 'Claratyne', 'Phenergan'],
    'Digestive Health': ['Metamucil', 'Gastro-Stop', 'Nexium', 'Mylanta']
  };
  const GEOGRAPHY_STATES = ['NSW', 'VIC', 'QLD', 'WA', 'SA'];
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONTHS_24 = ['Jan 24', 'Feb 24', 'Mar 24', 'Apr 24', 'May 24', 'Jun 24', 'Jul 24', 'Aug 24', 'Sep 24', 'Oct 24', 'Nov 24', 'Dec 24', 'Jan 25', 'Feb 25', 'Mar 25', 'Apr 25', 'May 25', 'Jun 25', 'Jul 25', 'Aug 25', 'Sep 25', 'Oct 25', 'Nov 25', 'Dec 25'];

  /**
   * Cohorts: Define custom segments by demographics or purchasing behaviour
   * Used across all modules for cohort-specific analysis
   */
  const COHORTS = {
    demographic: [
      { id: 'age_25_34', label: 'Ages 25–34', desc: 'Young professionals, early health adoption', size: 18 },
      { id: 'age_35_54', label: 'Ages 35–54', desc: 'Family lifestage, highest category spend', size: 32 },
      { id: 'age_55_plus', label: 'Ages 55+', desc: 'Mature shoppers, loyalty-driven', size: 28 },
      { id: 'metro', label: 'Metro', desc: 'Urban, high store density', size: 62 },
      { id: 'regional', label: 'Regional', desc: 'Fewer store options, higher basket', size: 38 },
      { id: 'high_income', label: 'High income', desc: 'Premium brand affinity', size: 24 }
    ],
    behavioural: [
      { id: 'heavy_buyers', label: 'Heavy buyers (4+ trips/quarter)', desc: 'Core category users, 45% of value', size: 22 },
      { id: 'light_buyers', label: 'Light buyers (1–2 trips/quarter)', desc: 'Occasional, trial-prone', size: 41 },
      { id: 'switchers', label: 'Brand switchers', desc: 'Switched primary brand in last 12w', size: 12 },
      { id: 'loyalists', label: 'Brand loyalists', desc: '80%+ spend on single brand', size: 18 },
      { id: 'trialists', label: 'Recent trialists', desc: 'First purchase in category last 4w', size: 8 },
      { id: 'cross_category', label: 'Cross-category shoppers', desc: '3+ categories per trip', size: 34 }
    ]
  };

  const MOCK_DATA = {
    dashboard: {
      totalShoppers: 7120000,
      avgBasketValue: 42.50,
      categoryPenetration: 68,
      switchingRate: 12.4,
      crossShopRate: 34.2,
      repeatRate: 28.5,
      crossShopIndex: 2.4,
      shopperTrend: [6.4, 6.45, 6.5, 6.55, 6.5, 6.55, 6.6, 6.65, 6.7, 6.72, 6.75, 6.78, 6.8, 6.9, 7.0, 6.95, 7.05, 7.1, 7.08, 7.12, 7.15, 7.18, 7.2, 7.12],
      basketTrend: [37, 37.5, 38, 38.2, 38, 38.5, 39, 39.2, 39.5, 39.8, 39.5, 39.8, 40, 41, 42, 41.5, 42, 43, 42.5, 43, 42.8, 43.2, 42.5, 42.5],
      benchmarks: {
        shoppers: { vsPY: 8.3, label: 'vs PY' },
        basket: { vsPY: 3.1, label: 'vs PY' },
        penetration: { vsPY: -1.2, label: 'vs PY' },
        switching: { vsPY: 0.4, label: 'vs PY' },
        repeatRate: { vsPY: 5.6, label: 'vs PY' },
        crossShopIndex: { vsPY: 0.3, label: 'vs PY' }
      },
      cohortComparison: [
        { cohort: 'Heavy buyers', shoppers: 1.56, basket: 68, penetration: 92 },
        { cohort: 'Light buyers', shoppers: 2.92, basket: 28, penetration: 48 },
        { cohort: 'Ages 35–54', shoppers: 2.28, basket: 52, penetration: 78 },
        { cohort: 'Brand loyalists', shoppers: 1.28, basket: 58, penetration: 85 }
      ],
      geographyPerformance: [
        { state: 'NSW', areaType: 'metro', geography: 'NSW Metro', shoppers: 1.57, basket: 40, share: 22 },
        { state: 'NSW', areaType: 'regional', geography: 'NSW Regional', shoppers: 0.85, basket: 43, share: 12 },
        { state: 'VIC', areaType: 'metro', geography: 'VIC Metro', shoppers: 1.70, basket: 39, share: 24 },
        { state: 'VIC', areaType: 'regional', geography: 'VIC Regional', shoppers: 0.48, basket: 42, share: 7 },
        { state: 'QLD', areaType: 'metro', geography: 'QLD Metro', shoppers: 0.94, basket: 38, share: 13 },
        { state: 'QLD', areaType: 'regional', geography: 'QLD Regional', shoppers: 0.62, basket: 39, share: 9 },
        { state: 'WA', areaType: 'metro', geography: 'WA Metro', shoppers: 0.48, basket: 44, share: 7 },
        { state: 'WA', areaType: 'regional', geography: 'WA Regional', shoppers: 0.16, basket: 45, share: 2 },
        { state: 'SA', areaType: 'metro', geography: 'SA Metro', shoppers: 0.37, basket: 39, share: 5 },
        { state: 'SA', areaType: 'regional', geography: 'SA Regional', shoppers: 0.13, basket: 40, share: 2 }
      ],
      categoryByGeography: [
        { category: 'Pain Relief', all: 72, metro: 74, regional: 68, NSW_Metro: 76, NSW_Regional: 72, VIC_Metro: 73, VIC_Regional: 69, QLD_Metro: 74, QLD_Regional: 71, WA_Metro: 70, WA_Regional: 67, SA_Metro: 71, SA_Regional: 68 },
        { category: 'Vitamins', all: 58, metro: 60, regional: 54, NSW_Metro: 63, NSW_Regional: 59, VIC_Metro: 59, VIC_Regional: 53, QLD_Metro: 58, QLD_Regional: 53, WA_Metro: 56, WA_Regional: 52, SA_Metro: 54, SA_Regional: 48 },
        { category: 'Cold and Flu', all: 45, metro: 47, regional: 41, NSW_Metro: 49, NSW_Regional: 45, VIC_Metro: 46, VIC_Regional: 40, QLD_Metro: 45, QLD_Regional: 40, WA_Metro: 44, WA_Regional: 38, SA_Metro: 43, SA_Regional: 37 },
        { category: 'Skincare', all: 38, metro: 40, regional: 34, NSW_Metro: 36, NSW_Regional: 33, VIC_Metro: 42, VIC_Regional: 38, QLD_Metro: 37, QLD_Regional: 34, WA_Metro: 40, WA_Regional: 36, SA_Metro: 39, SA_Regional: 34 },
        { category: 'Allergy', all: 32, metro: 34, regional: 28, NSW_Metro: 35, NSW_Regional: 31, VIC_Metro: 32, VIC_Regional: 28, QLD_Metro: 31, QLD_Regional: 27, WA_Metro: 30, WA_Regional: 26, SA_Metro: 29, SA_Regional: 25 },
        { category: 'Digestive Health', all: 28, metro: 30, regional: 24, NSW_Metro: 31, NSW_Regional: 27, VIC_Metro: 28, VIC_Regional: 24, QLD_Metro: 27, QLD_Regional: 23, WA_Metro: 26, WA_Regional: 22, SA_Metro: 25, SA_Regional: 21 }
      ],
      narrative: 'Chemist Warehouse gained +8.3% active shoppers vs PY. Avg basket +3.1% and repeat rate +5.6%—strong retention. Category penetration -1.2% vs PY: focus on trial. Heavy buyers (22% of base) drive 45% of value. NSW and VIC lead by volume; WA has highest basket.'
    },

    gainsLoss: {
      waterfall: [
        { x: 'Opening base', y: 125000 },
        { x: 'Panadol', y: 18500 },
        { x: 'Nurofen', y: -12000 },
        { x: 'Voltaren', y: 8200 },
        { x: 'Advil', y: -4500 },
        { x: 'Other gains', y: 11200 },
        { x: 'Other losses', y: -9800 },
        { x: 'Closing', y: 136500 }
      ],
      switchingFlows: [
        { from: 'Panadol', to: 'Nurofen', value: 4200 },
        { from: 'Panadol', to: 'Voltaren', value: 2100 },
        { from: 'Nurofen', to: 'Panadol', value: 5800 },
        { from: 'Nurofen', to: 'Advil', value: 1900 },
        { from: 'Voltaren', to: 'Panadol', value: 1500 },
        { from: 'Voltaren', to: 'Nurofen', value: 800 },
        { from: 'Advil', to: 'Nurofen', value: 2400 },
        { from: 'Advil', to: 'Panadol', value: 1100 }
      ],
      kpis: { totalGain: 58900, totalLoss: 36300, netChange: 22600, switchingRate: 12.4 },
      byCohort: [
        { cohort: 'Heavy buyers', netChange: 8200, switchingRate: 8.2 },
        { cohort: 'Light buyers', netChange: -3400, switchingRate: 18.5 },
        { cohort: 'Ages 35–54', netChange: 12400, switchingRate: 10.1 },
        { cohort: 'Brand switchers', netChange: -2100, switchingRate: 42 }
      ],
      narrative: 'Panadol and Voltaren are net gainers; Nurofen and Advil are losing share. 5,800 shoppers switched from Nurofen to Panadol—likely price or availability driven. Light buyers show 18.5% switching vs 8.2% for heavy buyers: focus acquisition on light buyers who are more volatile.'
    },

    crossShop: {
      heatmap: (function () {
        const brands = ['Panadol', 'Nurofen', 'Blackmores', 'Swisse', 'Cetaphil', 'Telfast'];
        const data = [];
        const affinities = [
          [0, 18, 12, 8, 6, 5],
          [22, 0, 10, 14, 4, 6],
          [9, 11, 0, 28, 15, 8],
          [7, 15, 32, 0, 12, 9],
          [5, 4, 14, 11, 0, 7],
          [6, 8, 9, 10, 8, 0]
        ];
        brands.forEach((b, i) => {
          brands.forEach((c, j) => {
            if (i !== j) data.push({ x: c, y: b, z: affinities[i][j] });
          });
        });
        return data;
      })(),
      topCrossShop: [
        { brand: 'Swisse', pct: 32 },
        { brand: "Nature's Own", pct: 18 },
        { brand: 'Cenovis', pct: 14 },
        { brand: 'Blackmores', pct: 12 },
        { brand: 'Berocca', pct: 8 }
      ],
      kpis: { crossShopRate: 34.2, exclusiveBuyers: 42, sharedBuyers: 58 },
      byCohort: [
        { cohort: 'Cross-category shoppers', crossShopRate: 52, exclusiveBuyers: 28 },
        { cohort: 'Heavy buyers', crossShopRate: 41, exclusiveBuyers: 38 },
        { cohort: 'Light buyers', crossShopRate: 28, exclusiveBuyers: 55 }
      ],
      categoryOverlap: [
        { cat: 'Vitamins→Pain Relief', pct: 24 },
        { cat: 'Pain Relief→Vitamins', pct: 18 },
        { cat: 'Skincare→Vitamins', pct: 22 },
        { cat: 'Allergy→Cold/Flu', pct: 15 },
        { cat: 'Digestive→Allergy', pct: 12 }
      ],
      narrative: '34% of Chemist Warehouse shoppers buy across multiple brands. Swisse buyers show 32% overlap with Blackmores—strong vitamin cross-shop. Cross-category shoppers have 52% cross-shop rate vs 28% for light buyers.'
    },

    segmentProfiling: {
      segments: ['Value Seekers', 'Health Focused', 'Convenience Buyers', 'Premium Shoppers', 'Loyalists'],
      radar: [
        { segment: 'Value Seekers', spend: 65, frequency: 45, basketSize: 55, loyalty: 40, categoryBreadth: 70 },
        { segment: 'Health Focused', spend: 85, frequency: 75, basketSize: 80, loyalty: 70, categoryBreadth: 90 },
        { segment: 'Convenience Buyers', spend: 50, frequency: 60, basketSize: 45, loyalty: 35, categoryBreadth: 40 },
        { segment: 'Premium Shoppers', spend: 95, frequency: 55, basketSize: 95, loyalty: 65, categoryBreadth: 60 },
        { segment: 'Loyalists', spend: 80, frequency: 90, basketSize: 70, loyalty: 95, categoryBreadth: 75 }
      ],
      stackedBar: [
        { segment: 'Value Seekers', size: 28, value: 22 },
        { segment: 'Health Focused', size: 24, value: 28 },
        { segment: 'Convenience Buyers', size: 22, value: 18 },
        { segment: 'Premium Shoppers', size: 14, value: 20 },
        { segment: 'Loyalists', size: 12, value: 12 }
      ],
      profileTable: [
        { segment: 'Value Seekers', avgSpend: 32, topCategory: 'Pain Relief', age: '35-54', region: 'Regional', topGeography: 'Regional', tripsPerQuarter: 2.1 },
        { segment: 'Health Focused', avgSpend: 68, topCategory: 'Vitamins', age: '45-64', region: 'Metro', topGeography: 'VIC', tripsPerQuarter: 4.8 },
        { segment: 'Convenience Buyers', avgSpend: 28, topCategory: 'Cold and Flu', age: '25-44', region: 'Metro', topGeography: 'NSW', tripsPerQuarter: 3.2 },
        { segment: 'Premium Shoppers', avgSpend: 95, topCategory: 'Skincare', age: '35-54', region: 'Metro', topGeography: 'VIC', tripsPerQuarter: 3.5 },
        { segment: 'Loyalists', avgSpend: 58, topCategory: 'Vitamins', age: '55+', region: 'Mixed', topGeography: 'QLD', tripsPerQuarter: 5.2 }
      ],
      narrative: 'Health Focused and Premium Shoppers deliver 48% of value from 38% of shoppers. Value Seekers are 28% of base but only 22% of value—target with value packs to grow basket. Loyalists have highest trip frequency (5.2/quarter): protect with loyalty programs.'
    },

    trialRepeat: {
      funnel: [
        { stage: 'Awareness', value: 100 },
        { stage: 'Trial', value: 42 },
        { stage: 'Repeat', value: 18 },
        { stage: 'Loyal', value: 8 }
      ],
      repeatRateOverTime: MONTHS_24.map((m, i) => ({ x: m, y: 20 + Math.sin(i / 3) * 3 + (i * 0.25) })),
      kpis: { trialRate: 42, repeatRate: 28.5, timeToRepeat: 18, retention3m: 65, retention6m: 48, retention12m: 32 },
      byCohort: [
        { cohort: 'Heavy buyers', trialRate: 18, repeatRate: 52 },
        { cohort: 'Light buyers', trialRate: 58, repeatRate: 22 },
        { cohort: 'Ages 25–34', trialRate: 48, repeatRate: 24 },
        { cohort: 'Cross-category', trialRate: 55, repeatRate: 31 }
      ],
      narrative: '42% trial but only 18% convert to repeat. Time to repeat is 18 days. Heavy Chemist Warehouse buyers show 52% repeat vs 22% for light—invest trial among heavy-buyer lookalikes.'
    },

    repertoire: {
      treemap: [
        { x: 'Panadol', y: 28 },
        { x: 'Nurofen', y: 22 },
        { x: 'Voltaren', y: 18 },
        { x: 'Advil', y: 12 },
        { x: 'Other', y: 20 }
      ],
      roleDonut: [
        { label: 'Primary (60%+ share)', value: 35 },
        { label: 'Secondary (20–60%)', value: 42 },
        { label: 'Occasional (<20%)', value: 23 }
      ],
      repertoireByCategory: [
        { category: 'Pain Relief', avgSize: 2.4 },
        { category: 'Vitamins', avgSize: 2.8 },
        { category: 'Skincare', avgSize: 2.1 },
        { category: 'Cold and Flu', avgSize: 1.8 },
        { category: 'Allergy', avgSize: 1.5 },
        { category: 'Digestive', avgSize: 1.4 }
      ],
      byCohort: [
        { cohort: 'Loyalists', avgRepertoire: 1.4, primaryShare: 72 },
        { cohort: 'Switchers', avgRepertoire: 3.2, primaryShare: 28 },
        { cohort: 'Heavy buyers', avgRepertoire: 2.8, primaryShare: 45 }
      ],
      narrative: '42% of shoppers use your brand as secondary—biggest opportunity for share gain. Pain Relief repertoire is 2.4 brands; Vitamins 2.8. Loyalists hold 1.4 brands vs 3.2 for switchers: secondary users are the conversion target.'
    },

    loyalty: {
      cohortMatrix: (function () {
        const cohorts = ['Jan 24', 'Feb 24', 'Mar 24', 'Apr 24', 'May 24', 'Jun 24', 'Jul 24', 'Aug 24', 'Sep 24', 'Oct 24', 'Nov 24', 'Dec 24'];
        const data = [];
        cohorts.forEach((c, i) => {
          cohorts.slice(i).forEach((m, j) => {
            const retention = Math.max(20, 85 - j * 8 - i * 1.5 + (Math.random() * 10 - 5));
            data.push({ x: m, y: c + ' cohort', z: Math.round(retention) });
          });
        });
        return data;
      })(),
      loyaltyMigration: MONTHS_24.map((m, i) => ({
        x: m,
        loyal: 16 + i * 0.4,
        repeat: 36 - i * 0.15,
        trial: 26 - i * 0.2,
        lapsed: 22 + i * 0.08
      })),
      kpis: { retentionRate: 72, churnRate: 8.2, avgFrequency: 4.2, sow: 34 },
      byCohort: [
        { cohort: 'Heavy buyers', retention: 84, churn: 4.1 },
        { cohort: 'Light buyers', retention: 58, churn: 14.2 },
        { cohort: 'Ages 55+', retention: 78, churn: 6.5 }
      ],
      narrative: '72% retention with 8.2% churn. Heavy buyers retain at 84% vs 58% for light—churn is concentrated in light buyers. Lapsed tier grew from 18% to 23% over 12 months: re-activation campaigns should target lapsed with personalised offers.'
    },

    substitutability: {
      heatmap: (function () {
        const products = ['Panadol 500mg', 'Nurofen 200mg', 'Panadol Osteo', 'Nurofen Plus', 'Voltaren Gel'];
        const data = [];
        const scores = [
          [0, 72, 45, 68, 25],
          [75, 0, 52, 78, 22],
          [48, 55, 0, 42, 18],
          [70, 80, 45, 0, 20],
          [28, 25, 20, 22, 0]
        ];
        products.forEach((p, i) => {
          products.forEach((q, j) => {
            if (i !== j) data.push({ x: q, y: p, z: scores[i][j] });
          });
        });
        return data;
      })(),
      topSubstitutes: [
        { product: 'Nurofen 200mg', score: 75 },
        { product: 'Panadol Osteo', score: 68 },
        { product: 'Nurofen Plus', score: 52 },
        { product: 'Advil 200mg', score: 48 },
        { product: 'Generic Ibuprofen', score: 42 }
      ],
      kpis: { substitutabilityIndex: 58, exclusiveProduct: 22, delistRisk: 34 },
      byCohort: [
        { cohort: 'Value Seekers', substitutability: 72, exclusiveProduct: 12 },
        { cohort: 'Premium Shoppers', substitutability: 42, exclusiveProduct: 38 }
      ],
      delistRisk: [
        { product: 'Panadol 500mg', risk: 34 },
        { product: 'Nurofen 200mg', risk: 42 },
        { product: 'Voltaren Gel', risk: 18 },
        { product: 'Panadol Osteo', risk: 28 },
        { product: 'Generic Ibuprofen', risk: 55 }
      ],
      narrative: 'Panadol and Nurofen are highly substitutable—price and promotion drive switching. Voltaren Gel has low substitutability (format differentiation). 22% of Chemist Warehouse products are exclusive: safe for range rationalisation.'
    }
  };

  /**
   * Get data adjusted for current filters (cohort, time, category, geography).
   * Returns a copy of module data with values scaled/overridden based on filters.
   */
  function getFilteredData(moduleKey, filters) {
    filters = filters || {};
    var base = MOCK_DATA[moduleKey];
    if (!base) return null;

    var cohort = filters.cohort || '';
    var time = filters.time || '12w';
    var category = filters.category || 'All Categories';
    var geographyArea = filters.geographyArea || '';
    var geographyState = filters.geographyState || '';

    var timeMult = { '4w': 0.82, '12w': 1, '26w': 1.06, '52w': 1.15 }[time] || 1;
    var geographyMult = (geographyArea || geographyState) ? 0.92 : 1;
    var categoryMult = (category && category !== 'All Categories') ? 0.88 : 1;
    var baseMult = timeMult * geographyMult * categoryMult;

    var cohortMap = {
      heavy_buyers: { label: 'Heavy buyers', shoppers: 0.22, basket: 1.6, penetration: 1.35, switchingRate: 0.66, crossShopRate: 1.2, repeatRate: 1.82, retention: 1.17, churn: 0.5 },
      light_buyers: { label: 'Light buyers', shoppers: 0.41, basket: 0.66, penetration: 0.71, switchingRate: 1.49, crossShopRate: 0.82, repeatRate: 0.77, retention: 0.81, churn: 1.73 },
      switchers: { label: 'Brand switchers', shoppers: 0.12, basket: 0.95, penetration: 0.9, switchingRate: 3.39, crossShopRate: 1.4, repeatRate: 0.7, retention: 0.75, churn: 1.4 },
      loyalists: { label: 'Brand loyalists', shoppers: 0.18, basket: 1.36, penetration: 1.25, switchingRate: 0.5, crossShopRate: 0.9, repeatRate: 1.5, retention: 1.15, churn: 0.6 },
      trialists: { label: 'Recent trialists', shoppers: 0.08, basket: 0.8, penetration: 0.5, switchingRate: 2, crossShopRate: 1.3, repeatRate: 0.5, retention: 0.6, churn: 2 },
      cross_category: { label: 'Cross-category shoppers', shoppers: 0.34, basket: 1.15, penetration: 1.2, switchingRate: 1.1, crossShopRate: 1.52, repeatRate: 1.1, retention: 1.05, churn: 0.9 },
      age_25_34: { label: 'Ages 25–34', shoppers: 0.18, basket: 0.9, penetration: 0.85, switchingRate: 1.2, crossShopRate: 1.1, repeatRate: 0.84, retention: 0.92, churn: 1.15 },
      age_35_54: { label: 'Ages 35–54', shoppers: 0.32, basket: 1.22, penetration: 1.15, switchingRate: 0.81, crossShopRate: 1.05, repeatRate: 1.1, retention: 1.05, churn: 0.9 },
      age_55_plus: { label: 'Ages 55+', shoppers: 0.28, basket: 1.15, penetration: 1.25, switchingRate: 0.7, crossShopRate: 0.95, repeatRate: 1.2, retention: 1.08, churn: 0.79 },
      metro: { label: 'Metro', shoppers: 0.62, basket: 0.95, penetration: 1.05, switchingRate: 1.1, crossShopRate: 1.1, repeatRate: 0.98, retention: 0.98, churn: 1.05 },
      regional: { label: 'Regional', shoppers: 0.38, basket: 1.12, penetration: 0.92, switchingRate: 0.9, crossShopRate: 0.9, repeatRate: 1.05, retention: 1.03, churn: 0.95 },
      high_income: { label: 'High income', shoppers: 0.24, basket: 1.45, penetration: 1.1, switchingRate: 0.85, crossShopRate: 1.15, repeatRate: 1.15, retention: 1.1, churn: 0.85 }
    };
    var c = cohort ? cohortMap[cohort] : null;

    function scaleArr(arr, mult) {
      return arr.map(function (v) { return Math.round(v * mult * 100) / 100; });
    }

    var out = JSON.parse(JSON.stringify(base));

    if (moduleKey === 'dashboard') {
      out.totalShoppers = Math.round(7120000 * baseMult * (c ? c.shoppers : 1));
      out.avgBasketValue = Math.round(42.5 * (c ? c.basket : 1) * (geographyMult * categoryMult) * 100) / 100;
      out.categoryPenetration = Math.round(68 * (c ? c.penetration : 1) * categoryMult);
      out.switchingRate = Math.round(12.4 * (c ? c.switchingRate : 1) * 10) / 10;
      out.crossShopRate = Math.round(34.2 * (c ? c.crossShopRate : 1) * 10) / 10;
      out.repeatRate = Math.round(28.5 * (c ? c.repeatRate : 1) * 10) / 10;
      out.crossShopIndex = (base.crossShopIndex != null ? base.crossShopIndex : 2.4) * (c ? (c.crossShopRate || 1) : 1);
      out.shopperTrend = scaleArr(base.shopperTrend, baseMult * (c ? c.shoppers : 1));
      out.basketTrend = scaleArr(base.basketTrend, (c ? c.basket : 1) * geographyMult);
      if (base.geographyPerformance) {
        var gp = base.geographyPerformance;
        if (geographyArea) gp = gp.filter(function (g) { return g.areaType === geographyArea; });
        if (geographyState) gp = gp.filter(function (g) { return g.state === geographyState; });
        if (gp.length === 0) gp = base.geographyPerformance;
        out.geographyPerformance = gp.map(function (g) {
          return { geography: g.geography, state: g.state, areaType: g.areaType, shoppers: Math.round(g.shoppers * baseMult * (c ? c.shoppers : 1) * 100) / 100, basket: g.basket, share: g.share };
        });
      }
      if (base.categoryByGeography) {
        out.categoryByGeography = base.categoryByGeography.map(function (row) {
          var catMult = (category !== 'All Categories' && row.category === category) ? 1.1 : (category !== 'All Categories' ? 0.85 : 1);
          var r = { category: row.category, all: Math.round(row.all * catMult), metro: Math.round(row.metro * catMult), regional: Math.round(row.regional * catMult) };
          ['NSW_Metro', 'NSW_Regional', 'VIC_Metro', 'VIC_Regional', 'QLD_Metro', 'QLD_Regional', 'WA_Metro', 'WA_Regional', 'SA_Metro', 'SA_Regional'].forEach(function (k) {
            r[k] = row[k] != null ? Math.round(row[k] * catMult) : null;
          });
          return r;
        });
      }
      out.narrative = c ? 'Filtered to ' + c.label + ': ' + (out.totalShoppers / 1000000).toFixed(2) + 'M shoppers, $' + out.avgBasketValue + ' avg basket. Penetration ' + out.categoryPenetration + '%, switching ' + out.switchingRate + '%.' : base.narrative;
    }

    if (moduleKey === 'gainsLoss') {
      var bc = base.byCohort.find(function (x) { return cohort && x.cohort.toLowerCase().indexOf(cohort.replace(/_/g, ' ')) >= 0; });
      if (c || bc) {
        var sr = bc ? bc.switchingRate : (12.4 * (c ? c.switchingRate : 1));
        var nc = bc ? bc.netChange : (22600 * (c ? c.switchingRate : 1));
        out.kpis.switchingRate = Math.round(sr * 10) / 10;
        out.kpis.netChange = Math.round(nc * baseMult);
        out.kpis.totalGain = Math.round(58900 * baseMult * (c ? 1.1 : 1));
        out.kpis.totalLoss = Math.round(36300 * baseMult * (c ? 0.95 : 1));
        out.waterfall = out.waterfall.map(function (w) {
          if (w.x === 'Opening' || w.x === 'Closing') return w;
          return { x: w.x, y: Math.round(w.y * baseMult * (w.y > 0 ? 1.05 : 0.95)) };
        });
        out.switchingFlows = out.switchingFlows.map(function (f) {
          return { from: f.from, to: f.to, value: Math.round(f.value * baseMult * (c ? c.switchingRate : 1)) };
        });
      } else {
        out.kpis.totalGain = Math.round(out.kpis.totalGain * baseMult);
        out.kpis.totalLoss = Math.round(out.kpis.totalLoss * baseMult);
        out.kpis.netChange = Math.round(out.kpis.netChange * baseMult);
        out.waterfall = out.waterfall.map(function (w) {
          if (w.x === 'Opening' || w.x === 'Closing') return { x: w.x, y: w.y };
          return { x: w.x, y: Math.round(w.y * baseMult) };
        });
        out.switchingFlows = out.switchingFlows.map(function (f) {
          return { from: f.from, to: f.to, value: Math.round(f.value * baseMult) };
        });
      }
      out.narrative = c ? 'Cohort ' + c.label + ': switching rate ' + out.kpis.switchingRate + '%, net change ' + out.kpis.netChange.toLocaleString() + '.' : base.narrative;
    }

    if (moduleKey === 'crossShop') {
      out.kpis.crossShopRate = Math.round(34.2 * (c ? c.crossShopRate : 1) * baseMult * 10) / 10;
      out.kpis.exclusiveBuyers = Math.round(42 * (c ? (2 - c.crossShopRate) : 1) * 10) / 10;
      out.kpis.sharedBuyers = 100 - out.kpis.exclusiveBuyers;
      out.heatmap = out.heatmap.map(function (h) {
        return { x: h.x, y: h.y, z: Math.min(35, Math.round(h.z * (c ? c.crossShopRate : 1))) };
      });
      out.topCrossShop = out.topCrossShop.map(function (t) {
        return { brand: t.brand, pct: Math.round(t.pct * (c ? c.crossShopRate : 1)) };
      });
      out.narrative = c ? 'Cohort ' + c.label + ': cross-shop rate ' + out.kpis.crossShopRate + '%, exclusive buyers ' + out.kpis.exclusiveBuyers + '%.' : base.narrative;
    }

    if (moduleKey === 'segmentProfiling') {
      out.radar = out.radar.map(function (r) {
        return {
          segment: r.segment,
          spend: Math.round(r.spend * (c ? c.basket : 1)),
          frequency: Math.round(r.frequency * (c ? (c.retention || 1) : 1)),
          basketSize: Math.round(r.basketSize * (c ? c.basket : 1)),
          loyalty: Math.round(r.loyalty * (c ? (c.retention || 1) : 1)),
          categoryBreadth: Math.round(r.categoryBreadth * categoryMult)
        };
      });
      out.stackedBar = out.stackedBar.map(function (s) {
        return {
          segment: s.segment,
          size: Math.round(s.size * baseMult * 10) / 10,
          value: Math.round(s.value * (c ? c.basket : 1) * 10) / 10
        };
      });
      out.profileTable = out.profileTable.map(function (p) {
        return {
          segment: p.segment,
          avgSpend: Math.round(p.avgSpend * (c ? c.basket : 1) * geographyMult),
          topCategory: p.topCategory,
          age: p.age,
          region: p.region,
          topGeography: (geographyState || geographyArea) ? [geographyState, geographyArea].filter(Boolean).join(' ') : p.topGeography,
          tripsPerQuarter: Math.round((p.tripsPerQuarter || 3) * (c ? (c.retention || 1) : 1) * 10) / 10
        };
      });
      out.narrative = c ? 'Filtered view for ' + c.label + '. Segment values adjusted for cohort behaviour.' : base.narrative;
    }

    if (moduleKey === 'trialRepeat') {
      var trCohort = base.byCohort.find(function (x) { return cohort && x.cohort.toLowerCase().indexOf(cohort.replace(/_/g, ' ')) >= 0; });
      if (trCohort || c) {
        out.kpis.trialRate = trCohort ? trCohort.trialRate : Math.round(42 * (c ? 0.9 : 1));
        out.kpis.repeatRate = trCohort ? trCohort.repeatRate : Math.round(28.5 * (c ? c.repeatRate : 1) * 10) / 10;
      }
      out.funnel = [
        { stage: 'Awareness', value: 100 },
        { stage: 'Trial', value: out.kpis.trialRate },
        { stage: 'Repeat', value: Math.round(out.kpis.trialRate * out.kpis.repeatRate / 100) },
        { stage: 'Loyal', value: Math.round(out.kpis.trialRate * out.kpis.repeatRate * 0.3 / 100) }
      ];
      out.repeatRateOverTime = base.repeatRateOverTime.map(function (r, i) {
        return { x: r.x, y: Math.round((r.y + (c ? (c.repeatRate - 1) * 5 : 0)) * 10) / 10 };
      });
      out.kpis.timeToRepeat = Math.round(18 * (c ? 1 / (c.repeatRate || 1) : 1));
      out.kpis.retention3m = Math.round(65 * (c ? (c.retention || 1) : 1));
      out.kpis.retention6m = Math.round(48 * (c ? (c.retention || 1) : 1));
      out.kpis.retention12m = Math.round(32 * (c ? (c.retention || 1) : 1));
      out.narrative = c ? 'Cohort ' + c.label + ': trial ' + out.kpis.trialRate + '%, repeat ' + out.kpis.repeatRate + '%.' : base.narrative;
    }

    if (moduleKey === 'repertoire') {
      var repCohort = base.byCohort.find(function (x) { return cohort && x.cohort.toLowerCase().indexOf(cohort.replace(/_/g, ' ')) >= 0; });
      if (repCohort || c) {
        if (repCohort) {
          var sec = Math.max(0, 100 - repCohort.primaryShare - 15);
          out.roleDonut = [
            { label: 'Primary (60%+ share)', value: repCohort.primaryShare },
            { label: 'Secondary (20–60%)', value: sec },
            { label: 'Occasional (<20%)', value: 100 - repCohort.primaryShare - sec }
          ];
        } else {
          out.roleDonut = out.roleDonut.map(function (r) {
            return { label: r.label, value: Math.round(r.value * (c.retention || 1)) };
          });
          var tot = out.roleDonut.reduce(function (s, r) { return s + r.value; }, 0);
          if (tot !== 100) out.roleDonut[0].value += (100 - tot);
        }
        var avgRep = repCohort ? repCohort.avgRepertoire : (2.4 * (c ? 1 / (c.retention || 1) : 1));
        out.repertoireByCategory = out.repertoireByCategory.map(function (r) {
          return { category: r.category, avgSize: Math.round(avgRep * (r.avgSize / 2.4) * 10) / 10 };
        });
      } else {
        out.repertoireByCategory = out.repertoireByCategory.map(function (r) {
          return { category: r.category, avgSize: Math.round(r.avgSize * categoryMult * 10) / 10 };
        });
      }
      out.treemap = out.treemap.map(function (t) {
        return { x: t.x, y: Math.round(t.y * baseMult * 10) / 10 };
      });
      out.narrative = c ? 'Cohort ' + c.label + ': repertoire and brand role adjusted.' : base.narrative;
    }

    if (moduleKey === 'loyalty') {
      out.kpis.retentionRate = Math.round(72 * (c ? c.retention : 1) * 10) / 10;
      out.kpis.churnRate = Math.round(8.2 * (c ? c.churn : 1) * 10) / 10;
      out.kpis.avgFrequency = Math.round(4.2 * (c ? (c.retention || 1) : 1) * 10) / 10;
      out.kpis.sow = Math.round(34 * (c ? (c.retention || 1) : 1));
      out.loyaltyMigration = out.loyaltyMigration.map(function (m) {
        return {
          x: m.x,
          loyal: Math.round(m.loyal * (c ? c.retention : 1) * 10) / 10,
          repeat: Math.round(m.repeat * (c ? c.retention : 1) * 10) / 10,
          trial: Math.round(m.trial * 10) / 10,
          lapsed: Math.round(m.lapsed * (c ? c.churn : 1) * 10) / 10
        };
      });
      out.cohortMatrix = out.cohortMatrix.map(function (cell) {
        return { x: cell.x, y: cell.y, z: Math.min(100, Math.round(cell.z * (c ? c.retention : 1))) };
      });
      out.narrative = c ? 'Cohort ' + c.label + ': retention ' + out.kpis.retentionRate + '%, churn ' + out.kpis.churnRate + '%.' : base.narrative;
    }

    if (moduleKey === 'substitutability') {
      var subCohort = base.byCohort.find(function (x) { return cohort && x.cohort.toLowerCase().indexOf(cohort.replace(/_/g, ' ')) >= 0; });
      if (subCohort || c) {
        out.kpis.substitutabilityIndex = subCohort ? subCohort.substitutability : Math.round(58 * (c ? 1.2 : 1));
        out.kpis.exclusiveProduct = subCohort ? subCohort.exclusiveProduct : Math.round(22 * (c ? 0.8 : 1));
      } else {
        out.kpis.substitutabilityIndex = Math.round(58 * categoryMult);
        out.kpis.exclusiveProduct = Math.round(22 * categoryMult);
      }
      out.heatmap = out.heatmap.map(function (h) {
        return { x: h.x, y: h.y, z: Math.round(h.z * (c ? (c.basket > 1 ? 0.9 : 1.1) : 1)) };
      });
      out.topSubstitutes = out.topSubstitutes.map(function (t) {
        return { product: t.product, score: Math.round(t.score * baseMult) };
      });
      out.narrative = c ? 'Cohort ' + c.label + ': substitutability index ' + out.kpis.substitutabilityIndex + '.' : base.narrative;
    }

    return out;
  }

  window.MOCK_DATA = MOCK_DATA;
  window.CATEGORIES = CATEGORIES;
  window.BRANDS = BRANDS;
  window.GEOGRAPHY_STATES = GEOGRAPHY_STATES;
  window.MONTHS = MONTHS;
  window.COHORTS = COHORTS;
  window.getFilteredData = getFilteredData;
})();
