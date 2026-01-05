// import React, { useRef } from 'react';


// export default function Answers({ answers, selectedAnswer, answerState, onSelect }) {
//   const shuffledAnswers = useRef();

//   if (!shuffledAnswers.current) {
//     shuffledAnswers.current = [...answers].sort(() => Math.random() - 0.5);
//   }

//   return (
//     <div className="grid gap-3">
//       {shuffledAnswers.current.map((answer) => {
//         const isSelected = selectedAnswer === answer;
//         let btnClass = "w-full p-4 text-left rounded-lg transition-all duration-300 ";
        
//         if (answerState === 'answered' && isSelected) {
//           btnClass += selectedAnswer === answers[0] 
//             ? "bg-green-500 text-white shadow-lg scale-105" 
//             : "bg-red-500 text-white shadow-lg";
//         } else if (isSelected) {
//           btnClass += "bg-purple-600 text-white shadow-lg scale-105";
//         } else {
//           btnClass += "bg-gray-700 text-gray-100 hover:bg-gray-600 hover:scale-102";
//         }

//         return (
//           <button
//             key={answer}
//             onClick={() => onSelect(answer)}
//             disabled={answerState !== ''}
//             className={btnClass}
//           >
//             {answer}
//           </button>
//         );
//       })}
//     </div>
//   );
// }

import React, { useMemo } from 'react';

// Fisher-Yates shuffle algorithm
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function Answers({ answers, selectedAnswer, answerState, onSelect }) {
  // Reshuffle whenever answers changes
  const shuffledAnswers = useMemo(() => shuffleArray(answers), [answers]);

  return (
    <div className="grid gap-3">
      {shuffledAnswers.map((answer, index) => {
        const isSelected = selectedAnswer === answer;
        let btnClass = "w-full p-4 text-left rounded-lg transition-all duration-300 ";
        
        if (answerState === 'answered' && isSelected) {
          btnClass += selectedAnswer === answers[0] 
            ? "bg-green-500 text-white shadow-lg scale-105" 
            : "bg-red-500 text-white shadow-lg";
        } else if (isSelected) {
          btnClass += "bg-purple-600 text-white shadow-lg scale-105";
        } else {
          btnClass += "bg-gray-700 text-gray-100 hover:bg-gray-600 hover:scale-102";
        }

        return (
          <button
            key={index}
            onClick={() => onSelect(answer)}
            disabled={answerState !== ''}
            className={btnClass}
          >
            {answer}
          </button>
        );
      })}
    </div>
  );
}