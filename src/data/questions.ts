import { Question } from '../types';

export const stressQuestions: Question[] = [
  {
    id: 'sleep',
    question: 'How well have you been sleeping lately?',
    weight: 1.2,
    options: ['Very Poor', 'Poor', 'Average', 'Good', 'Very Good'],
  },
  {
    id: 'worry',
    question: 'How often do you feel worried or anxious?',
    weight: 1.3,
    options: ['Not at all', 'Rarely', 'Sometimes', 'Often', 'Very Often'],
  },
  {
    id: 'overwhelm',
    question: 'How overwhelmed do you feel by daily responsibilities?',
    weight: 1.4,
    options: ['Not at all', 'A little', 'Moderately', 'Quite a bit', 'Extremely'],
  },
  {
    id: 'concentration',
    question: 'How difficult is it to concentrate on tasks?',
    weight: 1.1,
    options: ['Very Easy', 'Easy', 'Neutral', 'Difficult', 'Very Difficult'],
  },
  {
    id: 'irritability',
    question: 'How irritable or short-tempered have you been?',
    weight: 1.2,
    options: ['Not at all', 'A little', 'Sometimes', 'Often', 'Very Often'],
  },
  {
    id: 'energy',
    question: 'How would you rate your energy levels?',
    weight: 1.0,
    options: ['Very Low', 'Low', 'Moderate', 'High', 'Very High'],
  },
  {
    id: 'appetite',
    question: 'Have you noticed changes in your appetite?',
    weight: 0.9,
    options: ['Much Less', 'Slightly Less', 'No Change', 'Slightly More', 'Much More'],
  },
  {
    id: 'enjoyment',
    question: 'How much are you enjoying activities you usually like?',
    weight: 1.3,
    options: ['Not at all', 'A little', 'Moderately', 'Quite a bit', 'Very Much'],
  },
  {
    id: 'physical',
    question: 'How often do you experience physical symptoms (headaches, muscle tension)?',
    weight: 1.1,
    options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Very Often'],
  },
  {
    id: 'social',
    question: 'How much have you been avoiding social interactions?',
    weight: 1.0,
    options: ['Not at all', 'A little', 'Moderately', 'Quite a bit', 'Very Much'],
  },
];