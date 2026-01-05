import {useState} from 'react'
import Question from './Question.jsx'
import Summary from './Summary.jsx'
import QUESTIONS from '../questions.js'

export default function Quiz() {
  const [userAnswers, setUserAnswers] = useState([]);
  const activeQuestionIndex = userAnswers.length;
  const quizIsComplete = activeQuestionIndex === QUESTIONS.length;

  function handleSelectAnswer(selectedAnswer) {
    setUserAnswers(prev => [...prev, selectedAnswer]);
  }

  function handleSkipAnswer() {
    setUserAnswers(prev => [...prev, null]);
  }

  if (quizIsComplete) {
    return <Summary userAnswers={userAnswers} />;
  }

  return (
    <div>
      <div className="text-center mb-8">
        <span className="text-purple-400 font-semibold text-lg">
          Question {activeQuestionIndex + 1} / {QUESTIONS.length}
        </span>
      </div>
      <Question
        key={activeQuestionIndex}
        question={QUESTIONS[activeQuestionIndex]}
        onSelectAnswer={handleSelectAnswer}
        onSkipAnswer={handleSkipAnswer}
      />
    </div>
  );
}