import React, { useState } from 'react'
import { useSelector, useDispatch } from "react-redux"
import { removeTodo, updateTodo } from '../features/todo/todoSlice' 
// Assuming you have 'toggleCompleted' in your slice (optional but good practice for Todos)

function Todos() {
    const todos = useSelector(state => state.todo.todos) 
    const dispatch = useDispatch()

    const [editId, setEditId] = useState(null);
    const [editText, setEditText] = useState("");

    const handleEdit = (todo) => {
        setEditId(todo.id);
        setEditText(todo.text)
    }

    const saveEdit = (id) => {
        if (editText.trim() !== '') {
            dispatch(updateTodo({ id, newText: editText })); 
            setEditId(null)
            setEditText("");
        }
    }
    
    const cancelEdit = () => {
        setEditId(null);
        setEditText("");
    }

    const handleKeyDown = (e, id) => {
        if (e.key === 'Enter') {
            saveEdit(id);
        } else if (e.key === 'Escape') { // ⭐ Added: Escape key to cancel
            cancelEdit();
        }
    }
    
    return (
        <div className='p-4'>
            
            <h2 className='text-3xl font-extrabold text-indigo-400 mb-6 border-b border-gray-700 pb-2'>
                Your Tasks 📝
            </h2>
            
            <ul className='list-none space-y-4'> {/* Increased vertical space */}
                {todos.map((todo) => (
                    
                    <li 
                        key={todo.id} 
                        className={`
                            flex flex-col sm:flex-row items-start sm:items-center justify-between 
                            bg-gray-800/70 p-4 rounded-xl shadow-xl 
                            transition-all duration-300 transform hover:scale-[1.01] 
                            ${todo.completed ? 'opacity-70 border-l-4 border-green-500' : 'border-l-4 border-indigo-500'}
                        `}
                    >
                        
                        {editId === todo.id ? (
                            // ⭐ EDITING MODE UI
                            <div className="flex w-full space-x-2 items-center">
                                <input
                                    type="text"
                                    className='
                                        bg-gray-900 text-white px-3 py-2 rounded-lg flex-1 
                                        focus:outline-none focus:ring-2 focus:ring-green-400 border border-transparent
                                    '
                                    value={editText}
                                    onChange={(e) => setEditText(e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(e, todo.id)}
                                    autoFocus
                                />
                                <button
                                    className='
                                        text-white bg-green-600 hover:bg-green-500 font-semibold text-sm
                                        rounded-lg px-3 py-2 shadow-md transition-colors duration-200
                                    '
                                    onClick={() => saveEdit(todo.id)}
                                >
                                    💾 Save
                                </button>
                                <button
                                    className='
                                        text-white bg-gray-600 hover:bg-gray-500 font-semibold text-sm
                                        rounded-lg px-3 py-2 shadow-md transition-colors duration-200
                                    '
                                    onClick={cancelEdit}
                                >
                                    ❌ Cancel
                                </button>
                            </div>
                        ) : (
                            // ⭐ DISPLAY MODE UI
                            <>
                                {/* Text area with completion style */}
                                <div 
                                    className='flex items-center flex-1 mr-4 mb-2 sm:mb-0 cursor-pointer'
                                    // onClick={() => dispatch(toggleCompleted(todo.id))} // Optional: toggle completion on text click
                                >
                                    {/* Optional: Checkmark/Completion Indicator */}
                                    {/* <span className={`mr-3 h-5 w-5 rounded-full border-2 transition-all duration-300 ${todo.completed ? 'bg-green-500 border-green-500' : 'border-gray-500'}`}></span> */}
                                    
                                    <span 
                                        className={`text-white text-lg font-medium tracking-wide 
                                            ${todo.completed ? 'line-through text-gray-500' : 'text-gray-100'}
                                        `}
                                    >
                                        {todo.text}
                                    </span>
                                </div>
                                
                                {/* Action Buttons */}
                                <div className='flex space-x-2'>
                                    <button
                                        className='
                                            bg-indigo-600 hover:bg-indigo-500 text-white font-bold 
                                            rounded-full p-2 h-10 w-10 shadow-md transition-all duration-200
                                        '
                                        onClick={() => handleEdit(todo)}
                                    >
                                        ✏️
                                    </button>
                                    
                                    <button
                                        className='
                                            bg-red-600 hover:bg-red-500 text-white font-bold 
                                            rounded-full p-2 h-10 w-10 shadow-md transition-all duration-200
                                        '
                                        onClick={() => dispatch(removeTodo(todo.id))}
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </>
                        )}
                    </li>
                ))}
            </ul>
            
            {todos.length === 0 && (
                <p className="text-gray-500 mt-8 text-center text-lg">
                    No tasks yet! Add one above. 🎉
                </p>
            )}
        </div>
    );
}

export default Todos;
