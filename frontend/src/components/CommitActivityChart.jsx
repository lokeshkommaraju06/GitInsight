import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const CommitActivityChart = ({ commits }) => {
  if (!commits || commits.length === 0) {
    return <p style={{ color: '#586069' }}>No commit data available.</p>;
  }

  // Count commits by date
  const commitsPerDay = {};
  commits.forEach(commit => {
    const date = new Date(commit.date).toLocaleDateString();
    commitsPerDay[date] = (commitsPerDay[date] || 0) + 1;
  });

  // Data comes in reverse chronological order from API, so reverse it for chronological chart
  const dates = Object.keys(commitsPerDay).reverse();
  const counts = Object.values(commitsPerDay).reverse();

  const data = {
    labels: dates,
    datasets: [
      {
        label: 'Commits',
        data: counts,
        borderColor: '#0366d6',
        backgroundColor: 'rgba(3, 102, 214, 0.1)',
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Recent Commit Activity' },
    },
    scales: {
      y: { beginAtZero: true, ticks: { stepSize: 1 } }
    }
  };

  return (
    <div style={{ width: '100%', margin: '0 auto' }}>
      <Line data={data} options={options} />
    </div>
  );
};

export default CommitActivityChart;
