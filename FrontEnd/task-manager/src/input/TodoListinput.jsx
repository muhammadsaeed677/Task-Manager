import React, { useState } from 'react'
import { HiMiniPlus, HiOutlineTrash } from "react-icons/hi2";

const TodoListinput = ({todoList,setTodoList}) => {
  const [option, setOption] = useState("");
    
    // Function to handle adding an option
    const handleAddOption = () => {
        if (option.trim()) {
            setTodoList([...todoList, option.trim()]);
            setOption("");
        }
    };

    // Function to handle deleting an option
    const handleDeleteOption = (index) => {
        const updatedArr = todoList.filter((_, idx) => idx !== index);
        setTodoList(updatedArr);
    };
  return (
    <div className="space-y-3">
        {/* Todo List Items */}
        <div className="space-y-2">
            {todoList.map((item, index) => (
                <div
                    key={index}
                    className="flex justify-between items-center bg-gray-50 border border-gray-100 px-3 py-2 rounded-lg"
                >
                    <p className="text-xs text-black flex items-center">
                        <span className="text-xs text-gray-400 font-semibold mr-2">
                            {index < 9 ? `0${index + 1}` : index + 1}
                        </span>
                        {item}
                    </p>
                    <button
                        className="cursor-pointer hover:bg-gray-200 p-1 rounded"
                        onClick={() => {
                            handleDeleteOption(index);
                        }}
                    >
                        <HiOutlineTrash className="text-lg text-red-500" />
                    </button>
                </div>
            ))}
        </div>

        {/* Add New Todo Input */}
        <div className="flex items-center gap-2 mt-4">
            <input
                type="text"
                placeholder="Enter task"
                value={option}
                onChange={({ target }) => setOption(target.value)}
                className="w-full text-[13px] text-black outline-none bg-white border border-gray-300 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                        handleAddOption();
                    }
                }}
            />
            <button
                onClick={handleAddOption}
                className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
                <HiMiniPlus className="text-lg" />
            </button>

            
        </div>
    </div>
);
}

export default TodoListinput