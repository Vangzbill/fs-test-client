'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import FormContainer from '@/components/FormContainer';
import InputField from '@/components/InputField';
import Button from '@/components/Button';
import Header from '@/components/Header';
import Link from 'next/link';

type LoginData = {
    email: string;
    password: string;
};

export default function LoginPage() {
    const [formData, setFormData] = useState<LoginData>({ email: '', password: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();
    const [errors, setErrors] = useState<Partial<LoginData>>({});
    const [apiError, setApiError] = useState('');

    const validate = (): boolean => {
        const newErrors: Partial<LoginData> = {};
        if (!formData.email) {
            newErrors.email = 'Email wajib diisi.';
        }
        if (!formData.password) {
            newErrors.password = 'Kata sandi wajib diisi.';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: '' });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setApiError('');

        if (!validate()) {
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await api.post('/auth/login', formData);
            const token = response.data.data.access_token;
            localStorage.setItem('token', token);

            try {
                await api.get('/tournament/teams');
                router.push('/finish-register');
            } catch (checkErr: any) {
                if (checkErr.response && checkErr.response.status === 404) {
                    router.push('/tournament');
                } else {
                    router.push('/tournament');
                }
            }

        } catch (err: any) {
            if (err.response && err.response.data && err.response.data.message) {
                setApiError(err.response.data.message);
            } else {
                setApiError('Email atau kata sandi salah.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <FormContainer>
                <Header title="Selamat Datang Kembali" subtitle="Masuk ke akun Anda" />
                <form onSubmit={handleSubmit} className="space-y-4">
                    <InputField
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    <InputField
                        label="Kata Sandi"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                    />
                    {apiError && <p className="text-red-500 text-sm text-center">{apiError}</p>}
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Memproses...' : 'Masuk'}
                    </Button>
                    <p className="text-center text-sm mt-4">
                        <span className='text-gray-600'>Belum punya akun?{' '}</span>
                        <Link href="/register" className="text-blue-600 hover:underline">
                            Daftar di sini
                        </Link>
                    </p>
                </form>
            </FormContainer>
        </div>
    );
}