import { useState } from "react";
import QuestionTimer from "./QuestionTimer.jsx";
import Answers from "./Answer.jsx";

export default function Question({ question, onSelectAnswer, onSkipAnswer }) {
  const [answer, setAnswer] = useState({
    selectedAnswer: '',
    isCorrect: null
  });

  let timer = 10000;
  if (answer.selectedAnswer) {
    timer = 1000;
  }

  function handleSelectAnswer(selectedAnswer) {
    setAnswer({
      selectedAnswer,
      isCorrect: null
    });

    setTimeout(() => {
      setAnswer({
        selectedAnswer,
        isCorrect: question.answers[0] === selectedAnswer
      });

      setTimeout(() => {
        onSelectAnswer(selectedAnswer);
      }, 1500);
    }, 1000);
  }

  let answerState = '';
  if (answer.selectedAnswer && answer.isCorrect !== null) {
    answerState = answer.isCorrect ? 'correct' : 'wrong';
  } else if (answer.selectedAnswer) {
    answerState = 'answered';
  }

  return (
    <div className="max-w-2xl mx-auto">
      <QuestionTimer
        key={question.id}
        timeout={timer}
        onTimeout={answer.selectedAnswer === '' ? onSkipAnswer : null}
        mode={answerState}
      />
      <h2 className="text-2xl font-bold text-white mb-8 text-center">
        {question.text}
      </h2>
      <Answers
        answers={question.answers}
        selectedAnswer={answer.selectedAnswer}
        answerState={answerState}
        onSelect={handleSelectAnswer}
      />
    </div>
  );
}