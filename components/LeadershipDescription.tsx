'use client';

import { motion } from 'framer-motion';
import { LeadershipStyle } from '@/data/leadershipStyles';

interface LeadershipDescriptionProps {
  style: LeadershipStyle;
}

export default function LeadershipDescription({
  style
}: LeadershipDescriptionProps) {
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      <div className="mb-8 pb-8 border-b-2" style={{ borderColor: style.color }}>
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: style.color }}>
          {style.name}
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          {style.description}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-xl font-bold text-gray-900 mb-4">Characteristics</h3>
          <ul className="space-y-3">
            {style.characteristics.map((char, idx) => (
              <li key={idx} className="flex items-start">
                <span
                  className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"
                  style={{ backgroundColor: style.color }}
                />
                <span className="text-gray-700">{char}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-xl font-bold text-gray-900 mb-4">Advantages</h3>
          <ul className="space-y-3">
            {style.advantages.map((adv, idx) => (
              <li key={idx} className="flex items-start">
                <span
                  className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"
                  style={{ backgroundColor: style.color }}
                />
                <span className="text-gray-700">{adv}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div
        className="mt-8 p-6 rounded-xl"
        style={{ backgroundColor: `${style.color}10` }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h3 className="text-xl font-bold text-gray-900 mb-4">Areas for Growth</h3>
        <ul className="space-y-3">
          {style.disadvantages.map((dis, idx) => (
            <li key={idx} className="flex items-start">
              <span
                className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"
                style={{ backgroundColor: style.color }}
              />
              <span className="text-gray-700">{dis}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}
