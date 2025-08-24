import React from 'react';

type InputFieldProps = {
    label: string;
    name: string;
    type?: string;
    value: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    disabled?: boolean;
    error?: string;
};

export default function InputField({ label, name, type = 'text', value, onChange, disabled = false, error }: InputFieldProps) {
    return (
        <div className="flex flex-col">
            <label htmlFor={name} className="text-gray-600 mb-1">{label}</label>
            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                disabled={disabled}
                className={`px-4 py-2 border rounded-md focus:outline-none focus:ring-2 text-gray-700 ${error ? 'border-red-500' : 'focus:ring-blue-500'} disabled:bg-gray-200 disabled:text-gray-600`}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
    );
}