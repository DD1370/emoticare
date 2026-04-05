import { useState } from 'react';
import { QuestionResponse } from '../types';
import { stressQuestions } from '../data/questions';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface StressQuestionnaireProps {
  onComplete: (responses: QuestionResponse[]) => void;
}

export default function StressQuestionnaire({ onComplete }: StressQuestionnaireProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<QuestionResponse[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const question = stressQuestions[currentQuestion];
  if (!question) return null;
  const progress = ((currentQuestion + 1) / stressQuestions.length) * 100;

  const handleAnswer = (answer: number) => {
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;

    const newResponse: QuestionResponse = {
      questionId: question.id,
      question: question.question,
      answer: selectedAnswer,
    };

    const updatedResponses = [
      ...responses.filter(r => r.questionId !== question.id),
      newResponse,
    ];

    setResponses(updatedResponses);

    if (currentQuestion < stressQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      const nextQuestionResponse = updatedResponses.find(
        r => r.questionId === stressQuestions[currentQuestion + 1].id
      );
      setSelectedAnswer(nextQuestionResponse?.answer ?? null);
    } else {
      onComplete(updatedResponses);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      const previousResponse = responses.find(
        r => r.questionId === stressQuestions[currentQuestion - 1].id
      );
      setSelectedAnswer(previousResponse?.answer ?? null);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-600">
            Question {currentQuestion + 1} of {stressQuestions.length}
          </span>
          <span className="text-sm font-medium text-gray-600">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-8">{question.question}</h2>

        <div className="space-y-3">
          {question.options.map((label, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              className={`w-full p-4 rounded-xl text-left transition-all duration-200 border-2 ${
                selectedAnswer === index
                  ? 'border-blue-600 bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center">
                <div
                  className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                    selectedAnswer === index
                      ? 'border-blue-600 bg-blue-600'
                      : 'border-gray-300'
                  }`}
                >
                  {selectedAnswer === index && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </div>
                <span className="text-gray-700 font-medium">{label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className={`flex items-center px-6 py-3 rounded-xl font-medium transition-all ${
            currentQuestion === 0
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Previous
        </button>

        <button
          onClick={handleNext}
          disabled={selectedAnswer === null}
          className={`flex items-center px-6 py-3 rounded-xl font-medium transition-all ${
            selectedAnswer === null
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg'
          }`}
        >
          {currentQuestion === stressQuestions.length - 1 ? 'Complete' : 'Next'}
          <ChevronRight className="w-5 h-5 ml-1" />
        </button>
      </div>
    </div>
  );
}
