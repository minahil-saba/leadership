'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { questions } from '@/data/questions';
import { useAssessment } from '@/hooks/useAssessment';
import ProgressBar from '@/components/ProgressBar';
import QuestionCard from '@/components/QuestionCard';

export default function AssessmentPage() {
  const router = useRouter();
  const {
    currentQuestion,
    setCurrentQuestion,
    addAnswer,
    getAnswer,
    isLoading
  } = useAssessment();

  const current = currentQuestion || 0;
  const question = questions[current];
  const selectedAnswer = getAnswer(question?.id);

  useEffect(() => {
    if (!isLoading && (current < 0 || current >= questions.length)) {
      setCurrentQuestion(0);
    }
  }, [isLoading, current, setCurrentQuestion]);

  const handleNext = () => {
    if (selectedAnswer === undefined) return;

    if (current < questions.length - 1) {
      setCurrentQuestion(current + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevious = () => {
    if (current > 0) {
      setCurrentQuestion(current - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleFinish = () => {
    if (selectedAnswer === undefined) return;
    router.push('/results');
  };

  const handleSelectAnswer = (value: number) => {
    addAnswer(question.id, value);
  };

  if (isLoading || !question) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full"
        />
      </div>
    );
  }

  const isLastQuestion = current === questions.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 md:py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <motion.h1
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 text-center"
            whileHover={{ scale: 1.02 }}
          >
            Leadership Assessment
          </motion.h1>
          <p className="text-center text-gray-600">Take your time and answer honestly</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <ProgressBar current={current + 1} total={questions.length} />
        </motion.div>

        <motion.div
          key={current}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <QuestionCard
            question={question}
            selectedAnswer={selectedAnswer}
            onSelectAnswer={handleSelectAnswer}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex gap-4 justify-center md:justify-between items-center"
        >
          <button
            onClick={handlePrevious}
            disabled={current === 0}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
              current === 0
                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                : 'bg-gray-500 text-white hover:bg-gray-600 active:scale-95'
            }`}
          >
            ← Previous
          </button>

          <span className="text-sm md:text-base font-semibold text-gray-700 hidden md:block">
            {current + 1} / {questions.length}
          </span>

          {!isLastQuestion ? (
            <button
              onClick={handleNext}
              disabled={selectedAnswer === undefined}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                selectedAnswer === undefined
                  ? 'bg-blue-200 text-blue-600 cursor-not-allowed'
                  : 'bg-blue-500 text-white hover:bg-blue-600 active:scale-95'
              }`}
            >
              Next →
            </button>
          ) : (
            <button
              onClick={handleFinish}
              disabled={selectedAnswer === undefined}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-200 ${
                selectedAnswer === undefined
                  ? 'bg-green-200 text-green-600 cursor-not-allowed'
                  : 'bg-green-500 text-white hover:bg-green-600 active:scale-95'
              }`}
            >
              Finish ✓
            </button>
          )}
        </motion.div>

        <div className="md:hidden text-center mt-6 text-sm text-gray-600">
          Question {current + 1} of {questions.length}
        </div>
      </div>
    </div>
  );
}
