const productFilter = document.getElementById("productFilter");
const yearFilter = document.getElementById("yearFilter");
const months = ["January", "February", "March"];

function populateFilters() {
  const products = [...new Set(salesData.map(item => item.product))];
  const years = [...new Set(salesData.map(item => item.year))];

  products.forEach(p => {
    const option = document.createElement("option");
    option.value = option.textContent = p;
    productFilter.appendChild(option);
  });

  years.forEach(y => {
    const option = document.createElement("option");
    option.value = option.textContent = y;
    yearFilter.appendChild(option);
  });
}

function formatData(data, product, year) {
  return months.map(m => {
    const entry = data.find(d => d.product === product && d.year == year && d.month === m);
    return entry ? entry.sales : 0;
  });
}

let barChart, lineChart;

function updateDashboard() {
  const product = productFilter.value;
  const year = parseInt(yearFilter.value);

  const currentData = formatData(salesData, product, year);

  if (barChart) barChart.destroy();
  const barCtx = document.getElementById("barChart").getContext("2d");
  barChart = new Chart(barCtx, {
    type: "bar",
    data: {
      labels: months,
      datasets: [{
        label: `${product} ${year}`,
        data: currentData,
        backgroundColor: "rgba(75, 192, 192, 0.5)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
      }]
    },
    options: {
      scales: { y: { beginAtZero: true } }
    }
  });

  const allYears = [...new Set(salesData.map(d => d.year))];
  const lineDatasets = allYears.map(y => ({
    label: y,
    data: formatData(salesData, product, y),
    fill: false,
    borderColor: y === year ? "rgba(255,99,132,1)" : "rgba(153,102,255,1)"
  }));

  if (lineChart) lineChart.destroy();
  const lineCtx = document.getElementById("lineChart").getContext("2d");
  lineChart = new Chart(lineCtx, {
    type: "line",
    data: {
      labels: months,
      datasets: lineDatasets
    },
    options: {
      scales: { y: { beginAtZero: true } }
    }
  });
}

productFilter.addEventListener("change", updateDashboard);
yearFilter.addEventListener("change", updateDashboard);

populateFilters();
setTimeout(updateDashboard, 100);
