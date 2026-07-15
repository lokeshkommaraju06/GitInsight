import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const LanguagePieChart = ({ languages }) => {
  if (!languages || Object.keys(languages).length === 0) {
    return <p style={{ color: '#586069' }}>No language data available.</p>;
  }

  const data = {
    labels: Object.keys(languages),
    datasets: [
      {
        data: Object.values(languages),
        backgroundColor: [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#E7E9ED'
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div style={{ width: '100%', maxWidth: '300px', margin: '0 auto' }}>
      <h4 style={{ textAlign: 'center', marginBottom: '1rem', color: '#24292e' }}>Languages</h4>
      <Pie data={data} />
    </div>
  );
};

export default LanguagePieChart;
