/**
 * TrustScoreRing Component
 * Circular progress ring that visually represents a trust score (0-100).
 */

import React, { useEffect, useState } from "react";

export default function TrustScoreRing({
  score = 94,
  size = 180,
  strokeWidth = 12,
  animated = true,
  label = "Trust Score",
}) {
  const [animatedScore, setAnimatedScore] = useState(animated ? 0 : score);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  // Determine color based on score
  const getColor = (s) => {
    if (s >= 80) return { stroke: "#0d9488", text: "#0d9488", bg: "#f0fdfa" };
    if (s >= 60) return { stroke: "#f59e0b", text: "#d97706", bg: "#fffbeb" };
    if (s >= 40) return { stroke: "#f97316", text: "#ea580c", bg: "#fff7ed" };
    return { stroke: "#ef4444", text: "#dc2626", bg: "#fef2f2" };
  };

  const colors = getColor(score);

  useEffect(() => {
    if (!animated) {
      setAnimatedScore(score);
      return;
    }
    let current = 0;
    const step = score / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.round(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [score, animated]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={strokeWidth}
          />
          {/* Score circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={colors.stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              transition: animated ? "stroke-dashoffset 1s ease-out" : "none",
            }}
          />
        </svg>
        {/* Score text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="text-4xl font-bold"
            style={{ color: colors.text }}
          >
            {animatedScore}
          </span>
          <span className="text-xs text-gray-500 font-medium mt-1">
            out of 100
          </span>
        </div>
      </div>
      <span className="text-sm font-medium text-gray-600">{label}</span>
    </div>
  );
}
