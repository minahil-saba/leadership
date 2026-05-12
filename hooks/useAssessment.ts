'use client';

import { useState, useEffect } from 'react';
import { Answer } from '@/lib/scoring';

export function useAssessment() {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('assessment-answers');
    const savedQuestion = localStorage.getItem('assessment-current-question');
    
    if (saved) {
      setAnswers(JSON.parse(saved));
    }
    if (savedQuestion) {
      setCurrentQuestion(parseInt(savedQuestion));
    }
    setIsLoading(false);
  }, []);

  // Save to localStorage whenever answers change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('assessment-answers', JSON.stringify(answers));
    }
  }, [answers, isLoading]);

  // Save current question to localStorage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('assessment-current-question', currentQuestion.toString());
    }
  }, [currentQuestion, isLoading]);

  const addAnswer = (questionId: number, value: number) => {
    setAnswers(prev => {
      const existing = prev.find(a => a.questionId === questionId);
      if (existing) {
        return prev.map(a => a.questionId === questionId ? { ...a, value } : a);
      }
      return [...prev, { questionId, value }];
    });
  };

  const getAnswer = (questionId: number): number | undefined => {
    return answers.find(a => a.questionId === questionId)?.value;
  };

  const resetAssessment = () => {
    setAnswers([]);
    setCurrentQuestion(0);
    localStorage.removeItem('assessment-answers');
    localStorage.removeItem('assessment-current-question');
  };

  return {
    answers,
    currentQuestion,
    setCurrentQuestion,
    addAnswer,
    getAnswer,
    resetAssessment,
    isLoading
  };
}
