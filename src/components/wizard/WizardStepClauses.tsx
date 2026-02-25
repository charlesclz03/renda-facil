"use client";

import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import CLAUSE_QUESTIONS, { ClauseQuestion, ClauseAnswer } from '@/lib/legal/clauseQuestions';

interface WizardStepClausesProps {
  onSave: (clauses: Record<string, any>) => void;
  onBack: () => void;
  defaultValues?: Record<string, any>;
}

export default function WizardStepClauses({ onSave, onBack, defaultValues }: WizardStepClausesProps) {
  const { t } = useApp();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, ClauseAnswer>>(defaultValues || {});
  const [showHint, setShowHint] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const [inventory, setInventory] = useState<string>(defaultValues?.inventory || '');

  const currentQuestion = CLAUSE_QUESTIONS[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === CLAUSE_QUESTIONS.length - 1;
  const progress = ((currentQuestionIndex + 1) / CLAUSE_QUESTIONS.length) * 100;

  // Safety check
  if (!currentQuestion) {
    return null;
  }

  const handleAnswerSelect = (answer: ClauseAnswer) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: answer
    }));
  };

  const handleNext = () => {
    if (isLastQuestion) {
      // Convert selected answers to contract_terms format
      const clausesData: Record<string, any> = {};
      Object.entries(selectedAnswers).forEach(([questionId, answer]) => {
        clausesData[questionId] = answer.value;
      });
      clausesData.inventory = inventory; // Add inventory to clauses data
      onSave(clausesData);
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
      setShowHint(false);
      setShowExample(false);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex === 0) {
      onBack();
    } else {
      setCurrentQuestionIndex(prev => prev - 1);
      setShowHint(false);
      setShowExample(false);
    }
  };

  const currentAnswer = selectedAnswers[currentQuestion.id];
  const canProceed = !!currentAnswer;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-text-primary dark:text-white mb-2">
          {t('contracts.wizard.steps.clauses.title')}
        </h2>
        <p className="text-text-secondary dark:text-gray-400">
          {t('contracts.wizard.steps.clauses.subtitle')}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-text-secondary dark:text-gray-400">
            {t('contracts.wizard.steps.clauses.question')} {currentQuestionIndex + 1} {t('contracts.wizard.steps.clauses.of')} {CLAUSE_QUESTIONS.length}
          </span>
          <span className="text-sm font-medium text-primary-brand">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
          <div
            className="bg-primary-brand h-2.5 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
        {/* Question Text */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-text-primary dark:text-white mb-2">
            {t(currentQuestion.questionText)}
          </h3>
          
          {/* Legal Context - Always visible */}
          {currentQuestion.legalContext && (
            <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                💡 {t(currentQuestion.legalContext)}
              </p>
            </div>
          )}
        </div>

        {/* Answer Options */}
        <div className="space-y-3">
          {currentQuestion.answers.map((answer) => {
            const isSelected = currentAnswer?.id === answer.id;
            const isMostCommon = currentQuestion.mostCommon === answer.id;

            return (
              <button
                key={answer.id}
                onClick={() => handleAnswerSelect(answer)}
                className={`
                  relative w-full p-4 rounded-lg text-left transition-all
                  ${isSelected
                    ? 'bg-primary-brand text-white shadow-md border-2 border-primary-brand'
                    : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border-2 border-gray-200 dark:border-gray-600 text-text-primary dark:text-white'
                  }
                `}
              >
                {/* Most Common Badge */}
                {isMostCommon  && !isSelected && (
                  <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">
                    ⭐ {t('contracts.wizard.steps.clauses.mostCommon')}
                  </div>
                )}

                <div className="font-medium text-base">{t(answer.text)}</div>
                
                {/* Show hint for selected answer */}
                {isSelected && answer.hint && (
                  <div className="mt-2 pt-2 border-t border-white/20">
                    <p className="text-sm opacity-90">
                      {t(answer.hint)}
                    </p>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Example Clause Preview */}
        {showExample && currentAnswer && currentQuestion.clauseTemplate && (
          <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-medium text-text-primary dark:text-white">
                📖 {t('contracts.wizard.steps.clauses.exampleClause')}:
              </span>
            </div>
            <p className="text-sm text-text-secondary dark:text-gray-300 italic">
              "{currentQuestion.clauseTemplate(currentAnswer)}"
            </p>
          </div>
        )}

        {/* Inventory (Auto de Vistoria) - Only show on last question */}
        {isLastQuestion && (
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <label htmlFor="inventory" className="block text-lg font-semibold text-text-primary dark:text-white mb-2">
              {t('contracts.wizard.steps.clauses.inventory.title')}
            </label>
            <p className="text-sm text-text-secondary dark:text-gray-400 mb-3">
              {t('contracts.wizard.steps.clauses.inventory.subtitle')}
            </p>
            <textarea
              id="inventory"
              value={inventory}
              onChange={(e) => setInventory(e.target.value)}
              placeholder={t('contracts.wizard.steps.clauses.inventory.placeholder')}
              className="w-full min-h-[150px] p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-text-primary dark:text-white resize-y focus:ring-2 focus:ring-primary-brand focus:border-transparent"
            />
          </div>
        )}
      </div>

      {/* Helper Buttons */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setShowExample(!showExample)}
          disabled={!currentAnswer}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all
            ${showExample
              ? 'bg-green-600 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-green-900 disabled:opacity-50 disabled:cursor-not-allowed'
            }
          `}
        >
          <span>📖</span>
          <span>{t('contracts.wizard.steps.clauses.seeExample')}</span>
        </button>
      </div>

      {/* Navigation */}
      <div className="flex gap-4 mt-8">
        <button
          onClick={handlePrevious}
          className="flex-1 bg-white dark:bg-gray-800 border-2 border-teal-600 dark:border-teal-500 text-teal-600 dark:text-teal-500 font-medium py-3 px-6 rounded-lg hover:bg-teal-50 dark:hover:bg-gray-700 transition-colors"
        >
          {t('contracts.wizard.actions.back')}
        </button>

        <button
          onClick={handleNext}
          disabled={!canProceed}
          className="flex-1 bg-primary-brand text-white font-medium py-3 px-6 rounded-lg hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          {isLastQuestion ? t('contracts.wizard.actions.continue') : t('contracts.wizard.steps.clauses.nextQuestion')}
        </button>
      </div>
    </div>
  );
}

export type { WizardStepClausesProps };
