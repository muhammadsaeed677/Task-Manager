import React, { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

const SelectDropdown = ({ options, value, onChange, placeholder }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleSelect = (optionValue) => {
        onChange(optionValue);
        setIsOpen(false);
    };

    return (
        <div className="relative w-full">
            {/* Dropdown Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full text-sm text-black outline-none bg-white border border-gray-300 rounded-lg px-3 py-2 flex items-center justify-between"
            >
                {value ? options.find((opt) => opt.value === value)?.label : placeholder}
                <span className="ml-2">
                    <LuChevronDown className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </span>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute w-full bg-white border border-gray-300 rounded-lg mt-1 shadow-lg z-10 max-h-60 overflow-y-auto">
                    {options.map((option) => (
                        <div
                            key={option.value}
                            onClick={() => handleSelect(option.value)}
                            className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                        >
                            {option.label}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SelectDropdown;