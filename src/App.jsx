import React from 'react'
import './App.css'
import AddTodos from './components/AddTodos'
import Todos from './components/Todos'

function App() {
  // Removed unused 'count' state for a cleaner component
  
  return (
    // 1. Full Screen Layout: Dark background, centered content, and padding
    <div className="min-h-screen bg-gray-900 flex flex-col items-center pt-16 pb-16"> 
      
      {/* 2. Main Todo Card Container: Fixed width, prominent background, and deep shadow */}
      <div className="w-full max-w-xl bg-gray-800 p-8 rounded-3xl shadow-2xl shadow-indigo-900/50">
        
        {/* 3. Polished Heading */}
        <h1 className="text-4xl font-extrabold text-indigo-400 text-center mb-10 tracking-wider">
            Redux Todo List 🚀
        </h1>
        
        {/* Input Component */}
        <AddTodos />
        
        {/* List Component (Added substantial top margin for separation) */}
        <div className='mt-10'>
            <Todos />
        </div>

      </div>
      
    </div>
  )
}

export default App
