/**
 * Shared ApexCharts theme and helper functions for IQVIA Shopper Intelligence
 */
(function () {
  'use strict';

  const IQVIA_COLORS = {
    primary: '#003B5C',
    teal: '#00857C',
    green: '#43B02A',
    orange: '#E87722',
    palette: ['#00857C', '#003B5C', '#43B02A', '#E87722', '#64748B', '#94A3B8']
  };

  const defaultChartOptions = {
    chart: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      toolbar: { show: false },
      zoom: { enabled: false }
    },
    colors: IQVIA_COLORS.palette,
    dataLabels: { enabled: false },
    stroke: { curve: 'smooth', width: 2 },
    grid: {
      borderColor: '#E2E8F0',
      strokeDashArray: 4,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } }
    },
    xaxis: {
      labels: {
        style: { colors: '#64748B', fontSize: '12px' }
      },
      axisBorder: { show: false },
      axisTicks: { show: false }
    },
    yaxis: {
      labels: {
        style: { colors: '#64748B', fontSize: '12px' }
      }
    },
    legend: {
      fontSize: '12px',
      labels: { colors: '#475569' },
      itemMargin: { horizontal: 12 }
    },
    tooltip: {
      theme: 'light',
      x: { format: 'dd MMM' }
    }
  };

  function createSparklineOptions(series, color) {
    return {
      chart: {
        type: 'area',
        sparkline: { enabled: true },
        height: 40
      },
      stroke: { curve: 'smooth', width: 2 },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 0.3,
          opacityFrom: 0.5,
          opacityTo: 0.1
        }
      },
      colors: [color || IQVIA_COLORS.teal],
      series: [{ data: series }],
      tooltip: { enabled: false },
      xaxis: { labels: { show: false } },
      yaxis: { labels: { show: false } },
      grid: {
        padding: { top: 0, right: 0, bottom: 0, left: 0 }
      }
    };
  }

  window.IQVIA_CHARTS = {
    colors: IQVIA_COLORS,
    defaultOptions: defaultChartOptions,
    createSparklineOptions
  };
})();
