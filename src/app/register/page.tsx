// src/app/register/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import FormContainer from '@/components/FormContainer';
import InputField from '@/components/InputField';
import Button from '@/components/Button';
import Header from '@/components/Header';
import Link from 'next/link';
import { AxiosError } from 'axios';

type RegisterData = {
    nama_lengkap: string;
    nama_pengguna: string;
    email: string;
    password: string;
    nomor_telepon: string;
    jenis_kelamin: string;
};

type RegisterErrors = Partial<RegisterData> & { api?: string };

export default function RegisterPage() {
    const [formData, setFormData] = useState<RegisterData>({
        nama_lengkap: '',
        nama_pengguna: '',
        email: '',
        password: '',
        nomor_telepon: '',
        jenis_kelamin: '',
    });
    const [errors, setErrors] = useState<RegisterErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();

    const validate = (): boolean => {
        const newErrors: RegisterErrors = {};
        if (!formData.nama_lengkap) newErrors.nama_lengkap = 'Nama lengkap wajib diisi.';
        if (!formData.nama_pengguna || formData.nama_pengguna.length < 6 || formData.nama_pengguna.length > 15 || !/^[a-zA-Z0-9]+$/.test(formData.nama_pengguna)) {
            newErrors.nama_pengguna = 'Nama pengguna harus 6-15 karakter dan hanya huruf/angka.';
        }
        if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Format email tidak valid.';
        }
        if (!formData.password || formData.password.length < 8 || formData.password.length > 16) {
            newErrors.password = 'Kata sandi harus 8-16 karakter.';
        }
        if (!formData.nomor_telepon || !/^[0-9]+$/.test(formData.nomor_telepon)) {
            newErrors.nomor_telepon = 'Nomor telepon harus angka.';
        }
        if (!formData.jenis_kelamin) newErrors.jenis_kelamin = 'Jenis kelamin wajib dipilih.';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: '' });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrors({});

        if (!validate()) {
            return;
        }

        setIsSubmitting(true);
        try {
            await api.post('/auth/register', formData);
            router.push('/login');
        } catch (err: any) {
            if (err.response && err.response.data && err.response.data.message) {
                setErrors({ api: err.response.data.message });
            } else {
                setErrors({ api: 'Pendaftaran gagal. Periksa kembali data Anda.' });
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <FormContainer>
                <Header title="Buat Akun Baru" subtitle="Daftar sekarang untuk bergabung" />
                <form onSubmit={handleSubmit} className="space-y-4">
                    <InputField label="Nama Lengkap" name="nama_lengkap" value={formData.nama_lengkap} onChange={handleChange} error={errors.nama_lengkap} />
                    <InputField label="Nama Pengguna" name="nama_pengguna" value={formData.nama_pengguna} onChange={handleChange} error={errors.nama_pengguna} />
                    <InputField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} error={errors.email} />
                    <InputField label="Kata Sandi" name="password" type="password" value={formData.password} onChange={handleChange} error={errors.password} />
                    <InputField label="Nomor Telepon" name="nomor_telepon" value={formData.nomor_telepon} onChange={handleChange} error={errors.nomor_telepon} />
                    <div className="flex flex-col">
                        <label htmlFor="jenis_kelamin" className="text-gray-600 mb-1">Jenis Kelamin</label>
                        <select
                            id="jenis_kelamin"
                            name="jenis_kelamin"
                            value={formData.jenis_kelamin}
                            onChange={handleChange}
                            className={`px-4 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 ${errors.jenis_kelamin ? 'border-red-500' : 'focus:ring-blue-500'}`}
                        >
                            <option value="">Pilih Jenis Kelamin</option>
                            <option value="L">Laki-laki</option>
                            <option value="P">Perempuan</option>
                        </select>
                        {errors.jenis_kelamin && <p className="text-red-500 text-sm mt-1">{errors.jenis_kelamin}</p>}
                    </div>
                    {errors.api && <p className="text-red-500 text-sm text-center">{errors.api}</p>}
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Mendaftar...' : 'Daftar'}
                    </Button>
                    <p className="text-center text-sm mt-4">
                        <span className='text-gray-700'>Sudah punya akun?{' '}</span>
                        <Link href="/login" className="text-blue-600 hover:underline">
                            Masuk di sini
                        </Link>
                    </p>
                </form>
            </FormContainer>
        </div>
    );
}