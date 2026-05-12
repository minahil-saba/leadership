'use client';

import { motion } from 'framer-motion';
import { Question } from '@/data/questions';
import AnswerButton from './AnswerButton';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: number | undefined;
  onSelectAnswer: (value: number) => void;
}

export default function QuestionCard({
  question,
  selectedAnswer,
  onSelectAnswer
}: QuestionCardProps) {
  const answers = [
    { value: 1, label: 'Strongly Disagree' },
    { value: 2, label: 'Disagree' },
    { value: 3, label: 'Neutral' },
    { value: 4, label: 'Agree' },
    { value: 5, label: 'Strongly Agree' }
  ];

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <motion.h2
        className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {question.text}
      </motion.h2>

      <motion.div
        className="flex flex-col gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {answers.map((answer) => (
          <AnswerButton
            key={answer.value}
            value={answer.value}
            label={answer.label}
            selected={selectedAnswer === answer.value}
            onClick={() => onSelectAnswer(answer.value)}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}
