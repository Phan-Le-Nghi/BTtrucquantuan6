// assets/js/utils.js
window.utils = window.utils || {};

// Hàm tạo svg chuẩn margin convention
window.utils.initSVG = function (sel, {margin={top:24,right:16,bottom:40,left:60}, height=420}={}) {
  const el = document.querySelector(sel);
  const width = el?.clientWidth || 960;
  const svg = d3.select(sel)
    .append("svg")
    .attr("width", width)
    .attr("height", height);
  const g = svg.append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;
  return {svg, inner:g, innerW, innerH};
};

// Label tháng 01, 02...
window.utils.monthLabel = m => String(m).padStart(2, "0");

// Legend dùng chung
window.utils.createLegend = function (svg, color, x, y) {
  const legend = svg.append("g")
    .attr("class", "legend")
    .attr("transform", `translate(${x},${y})`);

  color.domain().forEach((group, i) => {
    const g = legend.append("g").attr("transform", `translate(0,${i*25})`);
    g.append("rect").attr("width", 18).attr("height", 18).attr("fill", color(group));
    g.append("text")
      .attr("x", 25)
      .attr("y", 9)
      .attr("dy", "0.35em")
      .attr("fill", "var(--text)")
      .text(group);
  });
};

// Tooltip
window.utils.showTooltip = function (html, ev, offset=14) {
  const tip = d3.select("#tip");
  if (tip.empty()) return;
  const { clientX, clientY } = ev;
  tip.style("display","block")
     .style("left", (clientX + offset) + "px")
     .style("top",  (clientY + offset) + "px")
     .html(html);
};
window.utils.hideTooltip = function () {
  const tip = d3.select("#tip");
  if (tip.empty()) return;
  tip.style("display","none");
};
