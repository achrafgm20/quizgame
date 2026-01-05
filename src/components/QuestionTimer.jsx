
import React, { useState, useEffect } from 'react';


 export default function QuestionTimer({ timeout, onTimeout, mode }) {
  const [remainingTime, setRemainingTime] = useState(timeout);

  useEffect(() => {
    const timer = setTimeout(onTimeout, timeout);
    return () => clearTimeout(timer);
  }, [timeout, onTimeout]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime(prev => prev - 100);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const percentage = (remainingTime / timeout) * 100;

  return (
    <div className="w-full mb-6">
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <div 
          className={`h-full transition-all duration-100 ${
            mode === 'answered' ? 'bg-green-500' : 'bg-linear-to-r from-purple-500 to-blue-500'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}