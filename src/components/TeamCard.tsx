import React from 'react';

type MemberData = {
    nama_lengkap: string;
    nomor_telepon: string;
    jenis_kelamin: string;
};

type CaptainData = MemberData & {
    nama_pengguna: string;
};

type TeamData = {
    team_name: string;
    captain: CaptainData;
    member: MemberData;
};

type TeamCardProps = {
    team: TeamData;
};

export default function TeamCard({ team }: TeamCardProps) {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                {team.team_name}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Card untuk Kapten */}
                <div className="border-b md:border-b-0 md:border-r border-gray-300 pr-6 pb-6 md:pr-4 md:pb-0">
                    <h4 className="text-lg font-semibold text-purple-600 mb-2">Kapten Tim</h4>
                    <p className="text-sm text-gray-600">
                        <span className="font-medium text-gray-700">Nama Lengkap:</span> {team.captain.nama_lengkap}
                    </p>
                    <p className="text-sm text-gray-600">
                        <span className="font-medium text-gray-700">Nama Pengguna:</span> {team.captain.nama_pengguna}
                    </p>
                    <p className="text-sm text-gray-600">
                        <span className="font-medium text-gray-700">Nomor Telepon:</span> {team.captain.nomor_telepon}
                    </p>
                    <p className="text-sm text-gray-600">
                        <span className="font-medium text-gray-700">Jenis Kelamin:</span> {team.captain.jenis_kelamin}
                    </p>
                </div>

                {/* Card untuk Anggota */}
                <div className="pt-6 md:pt-0 pl-0 md:pl-4">
                    <h4 className="text-lg font-semibold text-purple-600 mb-2">Anggota Tim</h4>
                    <p className="text-sm text-gray-600">
                        <span className="font-medium text-gray-700">Nama Lengkap:</span> {team.member.nama_lengkap}
                    </p>
                    <p className="text-sm text-gray-600">
                        <span className="font-medium text-gray-700">Nomor Telepon:</span> {team.member.nomor_telepon}
                    </p>
                    <p className="text-sm text-gray-600">
                        <span className="font-medium text-gray-700">Jenis Kelamin:</span> {team.member.jenis_kelamin}
                    </p>
                </div>
            </div>
        </div>
    );
}