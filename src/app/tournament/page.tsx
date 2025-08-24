'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import Header from '@/components/Header';
import FormContainer from '@/components/FormContainer';
import InputField from '@/components/InputField';
import Button from '@/components/Button';
import LogoutButton from '@/components/LogoutButton';

type UserData = {
    id: number;
    nama_lengkap: string;
    nama_pengguna: string;
    nomor_telepon: string;
    jenis_kelamin: string;
};

type FormData = {
    nama_tim: string;
    anggota_nama_lengkap: string;
    anggota_nomor_telepon: string;
    anggota_jenis_kelamin: string;
    kapten_jenis_kelamin: string;
};

type FormErrors = Partial<FormData> & { api?: string };

export default function TournamentRegistrationPage() {
    const [userData, setUserData] = useState<UserData | null>(null);
    const [formData, setFormData] = useState<FormData>({
        nama_tim: '',
        anggota_nama_lengkap: '',
        anggota_nomor_telepon: '',
        anggota_jenis_kelamin: '',
        kapten_jenis_kelamin: '',
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const response = await api.get('/auth/me');
                setUserData(response.data.user);
            } catch (err) {
                localStorage.removeItem('token');
                router.push('/login');
            }
        };
        fetchUserData();
    }, [router]);

    const validate = (): boolean => {
        const newErrors: FormErrors = {};
        if (!formData.nama_tim || formData.nama_tim.length < 4 || formData.nama_tim.length > 15 || !/^[a-zA-Z0-9_]+$/.test(formData.nama_tim)) {
            newErrors.nama_tim = 'Nama tim harus 4-15 karakter dan hanya huruf/angka/underscore.';
        }
        if (!formData.anggota_nama_lengkap || !/^[a-zA-Z\s]+$/.test(formData.anggota_nama_lengkap)) {
            newErrors.anggota_nama_lengkap = 'Nama anggota hanya boleh huruf dan spasi.';
        }
        if (!formData.anggota_nomor_telepon || formData.anggota_nomor_telepon.length < 7 || formData.anggota_nomor_telepon.length > 14 || !/^[0-9]+$/.test(formData.anggota_nomor_telepon)) {
            newErrors.anggota_nomor_telepon = 'Nomor telepon anggota harus 7-14 digit angka.';
        }
        if (!formData.anggota_jenis_kelamin) {
            newErrors.anggota_jenis_kelamin = 'Jenis kelamin anggota wajib dipilih.';
        }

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
            await api.post('/tournament/register', formData);
            router.push('/finish-register');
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

    if (!userData) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-100">
                <p className="text-gray-600">Memuat data...</p>
            </div>
        );
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100 p-8">
            <FormContainer>
                <div className="flex justify-end mb-4">
                    <LogoutButton />
                </div>
                <Header title="Pendaftaran Turnamen Tim" subtitle="Isi data tim Anda untuk mendaftar." />
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                        <h3 className="font-bold text-lg text-gray-800">Data Tim</h3>
                        <InputField
                            label="Nama Tim"
                            name="nama_tim"
                            value={formData.nama_tim}
                            onChange={handleChange}
                            error={errors.nama_tim}
                        />
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-bold text-lg text-gray-800">Kapten Tim</h3>
                        <InputField
                            label="Nama Lengkap"
                            name="kapten_nama_lengkap"
                            value={userData.nama_lengkap}
                            disabled
                        />
                        <InputField
                            label="Nama Pengguna"
                            name="kapten_nama_pengguna"
                            value={userData.nama_pengguna}
                            disabled
                        />
                        <InputField
                            label="Nomor Telepon"
                            name="kapten_nomor_telepon"
                            value={userData.nomor_telepon}
                            disabled
                        />
                        <div className="flex flex-col">
                            <label htmlFor="kapten_jenis_kelamin" className="text-gray-700 mb-1">
                                Jenis Kelamin
                            </label>
                            <select
                                id="kapten_jenis_kelamin"
                                name="kapten_jenis_kelamin"
                                value={formData.kapten_jenis_kelamin}
                                onChange={handleChange}
                                className={`text-gray-700 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${errors.kapten_jenis_kelamin ? 'border-red-500' : 'focus:ring-blue-500'}`}
                            >
                                <option value="">Pilih Jenis Kelamin</option>
                                <option value="L">Laki-laki</option>
                                <option value="P">Perempuan</option>
                            </select>
                            {errors.kapten_jenis_kelamin && <p className="text-red-500 text-sm mt-1">{errors.kapten_jenis_kelamin}</p>}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-bold text-lg text-gray-800">Anggota Tim</h3>
                        <InputField
                            label="Nama Lengkap"
                            name="anggota_nama_lengkap"
                            value={formData.anggota_nama_lengkap}
                            onChange={handleChange}
                            error={errors.anggota_nama_lengkap}
                        />
                        <InputField
                            label="Nomor Telepon"
                            name="anggota_nomor_telepon"
                            value={formData.anggota_nomor_telepon}
                            onChange={handleChange}
                            error={errors.anggota_nomor_telepon}
                        />
                        <div className="flex flex-col">
                            <label htmlFor="anggota_jenis_kelamin" className="text-gray-700 mb-1">
                                Jenis Kelamin
                            </label>
                            <select
                                id="anggota_jenis_kelamin"
                                name="anggota_jenis_kelamin"
                                value={formData.anggota_jenis_kelamin}
                                onChange={handleChange}
                                className={`text-gray-700 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${errors.anggota_jenis_kelamin ? 'border-red-500' : 'focus:ring-blue-500'}`}
                            >
                                <option value="">Pilih Jenis Kelamin</option>
                                <option value="L">Laki-laki</option>
                                <option value="P">Perempuan</option>
                            </select>
                            {errors.anggota_jenis_kelamin && <p className="text-red-500 text-sm mt-1">{errors.anggota_jenis_kelamin}</p>}
                        </div>
                    </div>

                    <p className="text-center text-sm mt-4">
                        <a href="#" className="text-blue-600 hover:underline">
                            Baca Aturan & Regulasi Turnamen
                        </a>
                    </p>

                    {errors.api && <p className="text-red-500 text-sm text-center">{errors.api}</p>}
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Mendaftar...' : 'Daftarkan Tim'}
                    </Button>
                </form>
            </FormContainer>
        </div>
    );
}