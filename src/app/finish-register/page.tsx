'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import Header from '@/components/Header';
import FormContainer from '@/components/FormContainer';
import TeamCard from '@/components/TeamCard';
import LogoutButton from '@/components/LogoutButton';

type TeamData = {
    team_name: string;
    captain: {
        nama_lengkap: string;
        nama_pengguna: string;
        nomor_telepon: string;
        jenis_kelamin: string;
    };
    member: {
        nama_lengkap: string;
        nomor_telepon: string;
        jenis_kelamin: string;
    };
};

export default function FinishRegisterPage() {
    const [teamData, setTeamData] = useState<TeamData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const fetchTeamData = async () => {
            try {
                const response = await api.get('/tournament/teams');
                setTeamData(response.data.data.team);
            } catch (err: any) {
                if (err.response && err.response.status === 404) {
                    router.push('/tournament');
                } else {
                    localStorage.removeItem('token');
                    router.push('/login');
                }
            } finally {
                setIsLoading(false);
            }
        };

        fetchTeamData();
    }, [router]);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-100">
                <p className="text-gray-600">Loading...</p>
            </div>
        );
    }

    if (!teamData) {
        return null;
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100 p-8">
            <FormContainer>
                <div className="flex justify-end mb-4">
                    <LogoutButton />
                </div>
                <Header
                    title="Pendaftaran Berhasil!"
                    subtitle="Selamat, tim Anda telah berhasil terdaftar untuk turnamen ini."
                />
                <div className="text-center text-gray-700 mb-8">
                    <p>Cek email Anda untuk detail lebih lanjut dan informasi jadwal.</p>
                </div>
                <TeamCard team={teamData} />
            </FormContainer>
        </div>
    );
}