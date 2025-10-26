import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

const IssueDoughnutChart = ({ chartData }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right",
      },
      title: {
        display: true,
        text: "Open vs. Closed Issues Ratio",
      },
    },
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md h-96">
      <Doughnut data={chartData} options={options} />
    </div>
  );
};

export default IssueDoughnutChart;
