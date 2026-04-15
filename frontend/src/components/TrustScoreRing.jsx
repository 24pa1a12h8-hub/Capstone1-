/**
 * TrustScoreRing Component
 * Circular progress ring to display a trust score (0-100)
 */
import { useEffect, useState } from 'react';

export default function TrustScoreRing({ score = 94, size = 180, strokeWidth = 12, animated = true }) {
  const [animatedScore, setAnimatedScore] = useState(animated ? 0 : score);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  // Determine color based on score
  const getColor = (s) => {
    if (s >= 80) return { stroke: '#0d9488', text: 'text-teal-600', bg: 'text-teal-100', label: 'Trusted' };
    if (s >= 60) return { stroke: '#f59e0b', text: 'text-amber-500', bg: 'text-amber-100', label: 'Moderate' };
    if (s >= 40) return { stroke: '#f97316', text: 'text-orange-500', bg: 'text-orange-100', label: 'Suspicious' };
    return { stroke: '#ef4444', text: 'text-red-500', bg: 'text-red-100', label: 'Untrusted' };
  };

  const colorInfo = getColor(score);

  useEffect(() => {
    if (!animated) return;
    let current = 0;
    const step = score / 60; // ~60 frames for the animation
    const interval = setInterval(() => {
      current += step;
      if (current >= score) {
        current = score;
        clearInterval(interval);
      }
      setAnimatedScore(Math.round(current));
    }, 16);
    return () => clearInterval(interval);
  }, [score, animated]);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colorInfo.stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: animated ? 'stroke-dashoffset 0.5s ease-out' : 'none' }}
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-4xl font-bold ${colorInfo.text}`}>
          {animatedScore}
        </span>
        <span className="text-sm text-gray-500 font-medium mt-1">{colorInfo.label}</span>
      </div>
    </div>
  );
}
