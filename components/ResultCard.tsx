'use client';

import { motion } from 'framer-motion';
import { getPercentage } from '@/lib/scoring';

interface ResultCardProps {
  name: string;
  score: number;
  color: string;
  isDominant: boolean;
}

export default function ResultCard({
  name,
  score,
  color,
  isDominant
}: ResultCardProps) {
  const percentage = getPercentage(score);

  return (
    <motion.div
      className={`rounded-xl p-6 ${isDominant ? 'ring-2 shadow-xl' : 'shadow-md'}`}
      style={{
        backgroundColor: isDominant ? `${color}15` : '#f9fafb',
        borderColor: isDominant ? color : 'transparent'
      }}
      whileHover={{ scale: isDominant ? 1.05 : 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-gray-900">{name}</h3>
        {isDominant && (
          <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ backgroundColor: color }}>
            Your Style
          </span>
        )}
      </div>

      <div className="mb-3">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-600">{score}/25</span>
          <span className="text-sm font-semibold text-gray-600">{percentage}%</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full"
            style={{ backgroundColor: color }}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
}
