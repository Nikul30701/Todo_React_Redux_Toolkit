import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlice'

function AddTodos() {
  const [input, setInput] = useState('')
  const dispatch = useDispatch()

  const addTodoHandler = (e) => {
    e.preventDefault()
    if (input.trim() !== "") { 
      dispatch(addTodo(input))
      setInput('')
    }
  }

  return (
    // कंटेनर: और अधिक स्पष्टता के लिए बॉर्डर और ट्रांजिशन जोड़ें
    <form onSubmit={addTodoHandler} 
          className="flex space-x-3 mt-8 p-4 bg-gray-900/60 rounded-xl shadow-2xl 
                     border border-gray-700/50 transition duration-300"
    > 
      <input
        type="text"
        className='
          bg-gray-700/50 text-white 
          px-5 py-2.5 rounded-xl flex-1  /* बढ़ी हुई पैडिंग और ज़्यादा गोल किनारे */
          border border-gray-600 
          focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50 /* ज़्यादा प्रभावी फोकस रिंग */
          placeholder-gray-400 transition-all duration-300
        '
        placeholder='Enter a Todo...'
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      
      <button
        type="submit"
        className='
          text-white font-bold text-lg 
          bg-indigo-600 px-6 py-2.5 rounded-xl /* ज़्यादा गोल किनारे और पैडिंग */
          shadow-lg hover:bg-indigo-500 active:bg-indigo-700 /* active state जोड़ें */
          hover:shadow-xl transition-all duration-300 transform hover:scale-[1.03] /* hover पर हल्का सा उठाव */
        '
      >
        ➕ Add
      </button>
    </form>
  )
}

export default AddTodos

