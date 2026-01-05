import React from 'react';
import QUESTIONS from '../questions.js';

export default function Summary({ userAnswers }) {
  const skippedAnswers = userAnswers.filter(answer => answer === null).length;
  const correctAnswers = userAnswers.filter(
    (answer, index) => answer === QUESTIONS[index].answers[0]
  ).length;
  const wrongAnswers = userAnswers.length - skippedAnswers - correctAnswers;

  const skippedPercentage = Math.round((skippedAnswers / userAnswers.length) * 100);
  const correctPercentage = Math.round((correctAnswers / userAnswers.length) * 100);
  const wrongPercentage = Math.round((wrongAnswers / userAnswers.length) * 100);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">Quiz Terminé!</h2>
        <div className="text-6xl font-bold bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-8">
          {correctPercentage}%
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-12">
        <div className="bg-gray-700 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-yellow-400 mb-2">{skippedPercentage}%</div>
          <div className="text-gray-300">Sautées</div>
        </div>
        <div className="bg-gray-700 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-green-400 mb-2">{correctPercentage}%</div>
          <div className="text-gray-300">Correctes</div>
        </div>
        <div className="bg-gray-700 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-red-400 mb-2">{wrongPercentage}%</div>
          <div className="text-gray-300">Incorrectes</div>
        </div>
      </div>

      <div className="space-y-4">
        {userAnswers.map((answer, index) => {
          const question = QUESTIONS[index];
          let status = 'skipped';
          let statusColor = 'bg-yellow-500';
          let statusText = 'Sautée';

          if (answer !== null) {
            if (answer === question.answers[0]) {
              status = 'correct';
              statusColor = 'bg-green-500';
              statusText = 'Correcte';
            } else {
              status = 'wrong';
              statusColor = 'bg-red-500';
              statusText = 'Incorrecte';
            }
          }

          return (
            <div key={question.id} className="bg-gray-700 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className={`${statusColor} text-white px-4 py-2 rounded-lg font-bold text-sm whitespace-nowrap`}>
                  {statusText}
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold mb-3">{question.text}</h3>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <span className="text-gray-400">Votre réponse: </span>
                      <span className="text-white">{answer || 'Non répondu'}</span>
                    </div>
                    {status === 'wrong' && (
                      <div className="text-sm">
                        <span className="text-gray-400">Réponse correcte: </span>
                        <span className="text-green-400">{question.answers[0]}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}