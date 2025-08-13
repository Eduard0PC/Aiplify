'use client';

import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function MainstreamChard({ mainstream }) {
  const originalidad = 100 - mainstream;

  const data = {
    labels: ['Tu gustos mainstream', 'Tu originalidad'],
    datasets: [
      {
        data: [mainstream, originalidad],
        backgroundColor: ['#1DB954', '#facc15'],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: {
          color: '#fff',
        },
      },
    },
  };

  return (
    <div className="flex flex-col items-center gap-2 mb-12">
      <h2 className="text-white text-lg text-center">
        Tu gusto coincide en un <span className="text-green-300">{mainstream}%</span> con lo que escucha la sociedad
      </h2>
      <div className="size-80">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
}
