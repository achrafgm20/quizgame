import React from 'react'
import logo from '../assets/quiz-logo.png'

export default function Header() {
  return (
    <header className="text-center py-8 mb-12">
      <div className="flex items-center justify-center gap-4 mb-4">
        <div className="w-16 h-16 bg-linear-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-3xl">
          <img src={logo} alt='logo' className='w-auto'/>
        </div>
      </div>
      <h1 className="text-5xl font-bold bg-linear-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
        React Quiz
      </h1>
      <p className="text-gray-400 mt-2">REACTQUIZ</p>
    </header>
  );
}