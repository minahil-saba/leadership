'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { Scores } from '@/lib/scoring';

interface BarChartComponentProps {
  scores: Scores;
}

export default function BarChartComponent({ scores }: BarChartComponentProps) {
  const colors = {
    autocratic: '#EF4444',
    democratic: '#3B82F6',
    transformational: '#8B5CF6',
    transactional: '#F97316',
    laissez_faire: '#06B6D4',
    servant: '#10B981',
    charismatic: '#EC4899',
    situational: '#06B6D4'
  };

  const data = [
    { name: 'Autocratic', score: scores.autocratic, color: colors.autocratic },
    { name: 'Democratic', score: scores.democratic, color: colors.democratic },
    { name: 'Transformational', score: scores.transformational, color: colors.transformational },
    { name: 'Transactional', score: scores.transactional, color: colors.transactional },
    { name: 'Laissez-Faire', score: scores.laissez_faire, color: colors.laissez_faire },
    { name: 'Servant', score: scores.servant, color: colors.servant },
    { name: 'Charismatic', score: scores.charismatic, color: colors.charismatic },
    { name: 'Situational', score: scores.situational, color: colors.situational }
  ];

  return (
    <div className="w-full h-96">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="name" 
            angle={-45} 
            textAnchor="end" 
            height={100}
            interval={0}
            tick={{ fontSize: 12 }}
          />
          <YAxis domain={[0, 25]} stroke="#6b7280" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            formatter={(value) => [`${value}`, 'Score']}
          />
          <Bar dataKey="score" radius={[8, 8, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
