import { StressLevel, QuestionResponse } from '../types';
import { stressQuestions } from '../data/questions';

export interface StressPrediction {
  stressScore: number;
  stressLevel: StressLevel;
  severity: {
    physical: number;
    emotional: number;
    cognitive: number;
  };
}

const reversedQuestions = ['sleep', 'energy', 'enjoyment'];

export function predictStressLevel(responses: QuestionResponse[], moodScore: number = 2): StressPrediction {
  let totalWeightedScore = 0;
  let totalWeight = 0;

  const physicalQuestions = ['sleep', 'energy', 'appetite', 'physical'];
  const emotionalQuestions = ['worry', 'irritability', 'enjoyment', 'social'];
  const cognitiveQuestions = ['overwhelm', 'concentration'];

  let physicalScore = 0;
  let emotionalScore = 0;
  let cognitiveScore = 0;
  let physicalCount = 0;
  let emotionalCount = 0;
  let cognitiveCount = 0;
  const moodFactor = (4 - moodScore) / 4 * 15;

  responses.forEach(response => {
    const question = stressQuestions.find(q => q.id === response.questionId);
    if (question) {
      let normalizedAnswer = response.answer / 4;

      if (reversedQuestions.includes(response.questionId)) {
        normalizedAnswer = 1 - normalizedAnswer;
      }

      if (response.questionId === 'appetite') {
        normalizedAnswer = Math.abs(normalizedAnswer - 0.5) * 2;
      }

      const weightedScore = normalizedAnswer * question.weight;
      totalWeightedScore += weightedScore;
      totalWeight += question.weight;

      if (physicalQuestions.includes(response.questionId)) {
        physicalScore += normalizedAnswer;
        physicalCount++;
      }
      if (emotionalQuestions.includes(response.questionId)) {
        emotionalScore += normalizedAnswer;
        emotionalCount++;
      }
      if (cognitiveQuestions.includes(response.questionId)) {
        cognitiveScore += normalizedAnswer;
        cognitiveCount++;
      }
    }
  });

  const normalizedScore = ((totalWeightedScore / totalWeight) * 100 * 0.85)+ moodFactor;
  const stressScore = Math.round(normalizedScore);

  let stressLevel: StressLevel;
  if (stressScore < 25) {
    stressLevel = 'low';
  } else if (stressScore < 50) {
    stressLevel = 'moderate';
  } else if (stressScore < 75) {
    stressLevel = 'high';
  } else {
    stressLevel = 'severe';
  }

  return {
    stressScore,
    stressLevel,
    severity: {
      physical: physicalCount > 0 ? Math.round((physicalScore / physicalCount) * 100) : 0,
      emotional: emotionalCount > 0 ? Math.round((emotionalScore / emotionalCount) * 100) : 0,
      cognitive: cognitiveCount > 0 ? Math.round((cognitiveScore / cognitiveCount) * 100) : 0,
    },
  };
}