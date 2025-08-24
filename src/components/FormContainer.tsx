import React from 'react';

export default function FormContainer({ children }: { children: React.ReactNode }) {
    return (
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            {children}
        </div>
    );
}