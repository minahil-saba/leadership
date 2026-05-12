'use client';

import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ResponsiveContainer } from 'recharts';
import { Scores } from '@/lib/scoring';

interface RadarChartComponentProps {
  scores: Scores;
}

export default function RadarChartComponent({ scores }: RadarChartComponentProps) {
  const data = [
    {
      category: 'Autocratic',
      value: scores.autocratic,
      fullMark: 25
    },
    {
      category: 'Democratic',
      value: scores.democratic,
      fullMark: 25
    },
    {
      category: 'Transformational',
      value: scores.transformational,
      fullMark: 25
    },
    {
      category: 'Transactional',
      value: scores.transactional,
      fullMark: 25
    },
    {
      category: 'Laissez-Faire',
      value: scores.laissez_faire,
      fullMark: 25
    },
    {
      category: 'Servant',
      value: scores.servant,
      fullMark: 25
    },
    {
      category: 'Charismatic',
      value: scores.charismatic,
      fullMark: 25
    },
    {
      category: 'Situational',
      value: scores.situational,
      fullMark: 25
    }
  ];

  return (
    <div className="w-full h-96">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} margin={{ top: 20, right: 80, bottom: 20, left: 80 }}>
          <PolarGrid stroke="#e5e7eb" />
          <PolarAngleAxis 
            dataKey="category" 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <PolarRadiusAxis 
            angle={90} 
            domain={[0, 25]}
            stroke="#d1d5db"
          />
          <Radar 
            name="Score" 
            dataKey="value" 
            stroke="#8b5cf6" 
            fill="#8b5cf6" 
            fillOpacity={0.6}
          />
          <Legend />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
