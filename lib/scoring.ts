export interface Scores {
  autocratic: number;
  democratic: number;
  transformational: number;
  transactional: number;
  laissez_faire: number;
  servant: number;
  charismatic: number;
  situational: number;
}

export interface Answer {
  questionId: number;
  value: number;
}

const categoryQuestions: Record<string, number[]> = {
  autocratic: [1, 9, 17, 25, 33],
  democratic: [2, 10, 18, 26, 34],
  transformational: [3, 11, 19, 27, 35],
  transactional: [4, 12, 20, 28, 36],
  laissez_faire: [5, 13, 21, 29, 37],
  servant: [6, 14, 22, 30, 38],
  charismatic: [7, 15, 23, 31, 39],
  situational: [8, 16, 24, 32, 40]
};

export function calculateScores(answers: Answer[]): Scores {
  const scores: Scores = {
    autocratic: 0,
    democratic: 0,
    transformational: 0,
    transactional: 0,
    laissez_faire: 0,
    servant: 0,
    charismatic: 0,
    situational: 0
  };

  const answerMap = new Map(answers.map(a => [a.questionId, a.value]));

  Object.entries(categoryQuestions).forEach(([category, questionIds]) => {
    const total = questionIds.reduce((sum, id) => sum + (answerMap.get(id) || 0), 0);
    scores[category as keyof Scores] = total;
  });

  return scores;
}

export function getDominantStyle(scores: Scores): string {
  let maxScore = 0;
  let dominantStyle = '';

  Object.entries(scores).forEach(([style, score]) => {
    if (score > maxScore) {
      maxScore = score;
      dominantStyle = style;
    }
  });

  return dominantStyle;
}

export function getPercentage(score: number): number {
  return Math.round((score / 25) * 100);
}
