'use client';

import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import React from 'react';

export default function LogoutButton() {
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await api.post('/auth/logout');
        } catch (err) {
            console.error('Logout failed on the server, but token will be removed locally.');
        } finally {
            localStorage.removeItem('token');
            router.push('/login');
        }
    };

    return (
        <button
            onClick={handleLogout}
            className="text-white bg-red-500 hover:bg-red-600 font-bold py-2 px-4 rounded transition-colors"
        >
            Logout
        </button>
    );
}