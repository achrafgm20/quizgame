import React from 'react'
import Header from './components/Header.jsx'
import Quiz from './components/Quiz.jsx'

export default function App() {
  return (
    <div className="h-screen w-auto flex justify-center bg-linear-to-br from-gray-900 via-purple-900 to-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Header />
        <div className="bg-gray-800 rounded-2xl shadow-2xl p-8">
          <Quiz />
        </div>
      </div>
    </div>
  );
}