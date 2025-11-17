import React, { useState } from 'react'
import { HiMiniPlus, HiOutlineTrash } from "react-icons/hi2";
import { LuPaperclip } from "react-icons/lu"; // ✅ Correct import

const AddAttachmentsInput = ({ attachments, setAttachments }) => {
    const [option, setOption] = useState("");

    const handleAddOption = () => {
        if (option.trim()) {
            setAttachments([...attachments, option.trim()]);
            setOption("");
        }
    };

    const handleDeleteOption = (index) => {
        const updatedArr = attachments.filter((_, idx) => idx !== index);
        setAttachments(updatedArr);
    };

    return (
        <div className="space-y-3">
            {/* Attachments List */}
            <div className="space-y-2">
                {attachments.map((item, index) => (
                    <div
                        key={index}
                        className="flex justify-between items-center bg-gray-50 border border-gray-100 px-3 py-2 rounded-lg"
                    >
                        <div className="flex-1 flex items-center gap-3">
                            <LuPaperclip className="text-gray-400" /> {/* ✅ Use LuPaperclip here */}
                            <p className="text-xs text-black truncate">{item}</p>
                        </div>
                        <button
                            className="cursor-pointer hover:bg-gray-200 p-1 rounded"
                            onClick={() => handleDeleteOption(index)}
                        >
                            <HiOutlineTrash className="text-lg text-red-500" />
                        </button>
                    </div>
                ))}
            </div>

            {/* Add New Attachment Input */}
            <div className="flex items-center gap-2">
                <input
                    type="text"
                    placeholder="Enter attachment URL or file path"
                    value={option}
                    onChange={({ target }) => setOption(target.value)}
                    className="w-full text-[13px] text-black outline-none bg-white border border-gray-300 rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    onKeyPress={(e) => {
                        if (e.key === 'Enter') handleAddOption();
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

export default AddAttachmentsInput;