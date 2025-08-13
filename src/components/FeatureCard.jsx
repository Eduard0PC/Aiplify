'use client';

export default function FeatureCard({ title, description }) {
  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-10 text-center shadow-xl transition-all duration-300 hover:scale-[1.03] hover:border-white">
      <h3 className="text-2xl font-semibold text-green-400">{title}</h3>
      <p className="text-gray-300 mt-4 text-lg">{description}</p>
    </div>
  );
}
