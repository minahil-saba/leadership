'use client';

import { motion } from 'framer-motion';

interface AnswerButtonProps {
  value: number;
  label: string;
  selected: boolean;
  onClick: () => void;
}

// Static color tokens — avoids dynamic Tailwind class names that get purged
const colorConfig: Record<number, {
  hex: string;
  hoverBg: string;
  hoverBorder: string;
}> = {
  1: { hex: '#EF4444', hoverBg: '#FEF2F2', hoverBorder: '#FCA5A5' },
  2: { hex: '#F97316', hoverBg: '#FFF7ED', hoverBorder: '#FDBA74' },
  3: { hex: '#9CA3AF', hoverBg: '#F9FAFB', hoverBorder: '#D1D5DB' },
  4: { hex: '#4ADE80', hoverBg: '#F0FDF4', hoverBorder: '#86EFAC' },
  5: { hex: '#10B981', hoverBg: '#ECFDF5', hoverBorder: '#6EE7B7' },
};

export default function AnswerButton({ value, label, selected, onClick }: AnswerButtonProps) {
  const cfg = colorConfig[value] ?? colorConfig[3];

  const selectedStyle = {
    borderColor: cfg.hex,
    backgroundColor: `${cfg.hex}18`,
    boxShadow: `0 0 0 3px ${cfg.hex}55`,
    color: cfg.hex,
  };

  const defaultStyle = {
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
    color: '#374151',
  };

  return (
    <motion.button
      onClick={onClick}
      className="w-full p-4 rounded-xl border-2 font-semibold text-base transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
      style={selected ? selectedStyle : defaultStyle}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: (value - 1) * 0.05, duration: 0.25 }}
    >
      <div className="flex items-center justify-center gap-3">
        <span
          className="inline-flex items-center justify-center w-8 h-8 rounded-full border-2 font-bold text-sm flex-shrink-0"
          style={{ borderColor: selected ? cfg.hex : '#9CA3AF', color: selected ? cfg.hex : '#6B7280' }}
        >
          {value}
        </span>
        <span>{label}</span>
      </div>
    </motion.button>
  );
}
