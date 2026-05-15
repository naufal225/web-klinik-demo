import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useDeferredValue, useState } from 'react';
import { resolveMediaUrl } from '@/lib/utils';
import type { Doctor } from '@/types';
import { ArrowUpRightIcon } from './HomeIcons';
import { homeMedia } from './homeMedia';

type DoctorsSectionProps = {
    doctors: Doctor[];
};

export function DoctorsSection({ doctors }: DoctorsSectionProps) {
    const doctorFallbackImage = homeMedia.doctorFallback;
    const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
    const [nameFilter, setNameFilter] = useState('');
    const [specializationFilter, setSpecializationFilter] = useState('all');
    const deferredNameFilter = useDeferredValue(nameFilter);

    useEffect(() => {
        if (selectedDoctor === null) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setSelectedDoctor(null);
        };

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedDoctor]);

    const specializationOptions = Array.from(
        new Set(
            doctors
                .map((doctor) => doctor.specialization)
                .filter((specialization) => specialization.length > 0),
        ),
    ).sort((left, right) => left.localeCompare(right, 'id'));

    const normalizedNameFilter = deferredNameFilter.trim().toLowerCase();
    const filteredDoctors = doctors.filter((doctor) => {
        const matchesName =
            normalizedNameFilter.length === 0 ||
            doctor.name.toLowerCase().includes(normalizedNameFilter);
        const matchesSpecialization =
            specializationFilter === 'all' ||
            doctor.specialization === specializationFilter;

        return matchesName && matchesSpecialization;
    });

    return (
        <section id="doctors" className="py-12 md:py-16">
            <div className="premium-container">
                <div className="mb-6 grid gap-4 rounded-[2rem] border border-[#dbe8e4] bg-white p-5 shadow-[0_16px_42px_-30px_rgba(17,64,70,0.35)] md:p-6 lg:grid-cols-[1.1fr_0.75fr_0.55fr] lg:items-end">
                    <div className="max-w-2xl">
                        <p className="section-eyebrow text-xs font-semibold text-[var(--brand-1)]">
                            Tim Dokter
                        </p>
                        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink-1)]">
                            Profesional medis berpengalaman
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-2)] md:text-base">
                            Calon pasien dapat mencari dokter berdasarkan nama
                            maupun jenis spesialisasi dengan lebih cepat.
                        </p>
                    </div>

                    <label className="block">
                        <span className="text-sm font-semibold text-[var(--ink-1)]">
                            Cari nama dokter
                        </span>
                        <input
                            type="search"
                            value={nameFilter}
                            onChange={(event) =>
                                setNameFilter(event.currentTarget.value)
                            }
                            placeholder="Contoh: dr. Intan"
                            className="mt-2 h-12 w-full rounded-2xl border border-[#d5e3df] bg-[var(--surface-0)] px-4 text-sm text-[var(--ink-1)] transition outline-none focus:border-[var(--brand-1)] focus:ring-2 focus:ring-[#0f766e1a]"
                        />
                    </label>

                    <label className="block">
                        <span className="text-sm font-semibold text-[var(--ink-1)]">
                            Spesialisasi
                        </span>
                        <select
                            value={specializationFilter}
                            onChange={(event) =>
                                setSpecializationFilter(
                                    event.currentTarget.value,
                                )
                            }
                            className="mt-2 h-12 w-full rounded-2xl border border-[#d5e3df] bg-[var(--surface-0)] px-4 text-sm text-[var(--ink-1)] transition outline-none focus:border-[var(--brand-1)] focus:ring-2 focus:ring-[#0f766e1a]"
                        >
                            <option value="all">Semua spesialisasi</option>
                            {specializationOptions.map((specialization) => (
                                <option
                                    key={specialization}
                                    value={specialization}
                                >
                                    {specialization}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>

                <div className="mb-5 flex flex-col gap-2 text-sm text-[var(--ink-2)] md:flex-row md:items-center md:justify-between">
                    <p>
                        Menampilkan {filteredDoctors.length} dari{' '}
                        {doctors.length} dokter.
                    </p>
                    {nameFilter || specializationFilter !== 'all' ? (
                        <button
                            type="button"
                            className="inline-flex items-center justify-center rounded-full border border-[#d5e3df] px-4 py-2 font-semibold text-[var(--ink-1)] transition hover:border-[var(--brand-1)] hover:text-[var(--brand-1)]"
                            onClick={() => {
                                setNameFilter('');
                                setSpecializationFilter('all');
                            }}
                        >
                            Reset filter
                        </button>
                    ) : (
                        <p>
                            Gunakan filter untuk mempercepat pencarian dokter.
                        </p>
                    )}
                </div>

                {filteredDoctors.length > 0 ? (
                    <motion.div layout className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        <AnimatePresence>
                            {filteredDoctors.map((doctor) => (
                                <motion.article
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.3 }}
                                    key={doctor.id}
                                    className="rounded-3xl border border-[#dbe8e4] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                                >
                                    <div className="overflow-hidden rounded-2xl border border-[#e2ece8] bg-[linear-gradient(135deg,#eef7f5_0%,#f8f1e7_100%)]">
                                        <img
                                            src={resolveMediaUrl(
                                                doctor.photo,
                                                doctorFallbackImage,
                                            )}
                                            alt={`Foto ${doctor.name}`}
                                            className="h-56 w-full object-cover"
                                            loading="lazy"
                                            decoding="async"
                                            onError={(event) => {
                                                event.currentTarget.onerror = null;
                                                event.currentTarget.src =
                                                    doctorFallbackImage;
                                            }}
                                        />
                                    </div>
                                    <div className="mt-5 flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="font-heading text-lg font-bold text-[var(--ink-1)]">
                                                {doctor.name}
                                            </h3>
                                            <p className="mt-1 text-sm font-medium text-[var(--brand-1)]">
                                                {doctor.specialization}
                                            </p>
                                        </div>
                                        <span className="rounded-full bg-[var(--surface-2)] px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-[var(--brand-1)] uppercase">
                                            {doctor.experience_years} tahun
                                        </span>
                                    </div>
                                    <p className="mt-3 text-sm text-[var(--ink-2)]">
                                        {doctor.education}
                                    </p>
                                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-2)]">
                                        {doctor.bio.length > 120
                                            ? `${doctor.bio.slice(0, 120)}...`
                                            : doctor.bio}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedDoctor(doctor)}
                                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-1)] hover:text-[var(--brand-2)]"
                                    >
                                        Lihat Profil
                                        <ArrowUpRightIcon className="h-4 w-4" />
                                    </button>
                                </motion.article>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    <article className="rounded-3xl border border-dashed border-[#d0dfdb] bg-white px-6 py-12 text-center shadow-[0_12px_30px_-28px_rgba(17,64,70,0.35)]">
                        <h3 className="text-lg font-semibold text-[var(--ink-1)]">
                            Tidak ada dokter yang sesuai dengan filter
                        </h3>
                        <p className="mt-2 text-sm text-[var(--ink-2)]">
                            Coba ubah nama pencarian atau pilih spesialisasi
                            yang berbeda.
                        </p>
                    </article>
                )}
            </div>

            <AnimatePresence>
                {selectedDoctor && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedDoctor(null)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] bg-white shadow-2xl"
                        >
                            <div className="flex items-center justify-between border-b border-[#e2ece8] px-6 py-4">
                                <h3 className="font-heading text-xl font-bold text-[var(--ink-1)]">
                                    Profil Dokter
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => setSelectedDoctor(null)}
                                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--ink-2)] hover:bg-[#e2ece8] hover:text-[var(--ink-1)]"
                                >
                                    <span className="sr-only">Tutup</span>
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                            <div className="p-6 sm:p-8 overflow-y-auto max-h-[75vh]">
                                <div className="flex flex-col sm:flex-row gap-6">
                                    <img
                                        src={resolveMediaUrl(selectedDoctor.photo, doctorFallbackImage)}
                                        alt={selectedDoctor.name}
                                        className="h-48 w-48 object-cover rounded-2xl shadow-sm mx-auto sm:mx-0"
                                        onError={(e) => {
                                            e.currentTarget.onerror = null;
                                            e.currentTarget.src = doctorFallbackImage;
                                        }}
                                    />
                                    <div>
                                        <h4 className="font-heading text-2xl font-bold text-[var(--ink-1)]">{selectedDoctor.name}</h4>
                                        <p className="text-lg font-medium text-[var(--brand-1)] mt-1">{selectedDoctor.specialization}</p>
                                        <p className="mt-3 text-sm text-[var(--ink-2)] bg-[var(--surface-2)] inline-block px-3 py-1 rounded-full"><span className="font-semibold">{selectedDoctor.experience_years} Tahun</span> Pengalaman</p>
                                        <div className="mt-4">
                                            <h5 className="text-sm font-semibold text-[var(--ink-1)]">Pendidikan</h5>
                                            <p className="text-sm text-[var(--ink-2)] mt-1">{selectedDoctor.education}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-6">
                                    <h5 className="text-sm font-semibold text-[var(--ink-1)] mb-2">Tentang Dokter</h5>
                                    <p className="text-base leading-relaxed text-[var(--ink-2)] whitespace-pre-wrap">{selectedDoctor.bio}</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
