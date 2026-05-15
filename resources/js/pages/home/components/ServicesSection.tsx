import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { Service } from '@/types';
import {
    ActivityIcon,
    ArrowUpRightIcon,
    HeartIcon,
    MessageSquareIcon,
    StethoscopeIcon,
} from './HomeIcons';
import { homeMedia } from './homeMedia';

type ServicesSectionProps = {
    services: Service[];
};

const getServiceIcon = (name: string) => {
    if (/konsultasi|tanya|advok/i.test(name))
        return <MessageSquareIcon className="h-5 w-5" />;
    if (/periksa|umum|check|kesehatan|dasar|medical/i.test(name))
        return <StethoscopeIcon className="h-5 w-5" />;
    if (/jantung|kardiolog|penyakit dalam|kronik|diabetes|hipertensi/i.test(name))
        return <HeartIcon className="h-5 w-5" />;
    return <ActivityIcon className="h-5 w-5" />;
};

export function ServicesSection({ services }: ServicesSectionProps) {
    const [selectedService, setSelectedService] = useState<Service | null>(null);

    useEffect(() => {
        if (selectedService === null) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setSelectedService(null);
        };

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedService]);

    return (
        <section id="services" className="py-12 md:py-16">
            <div className="premium-container">
                <div className="mb-8 grid gap-5 rounded-[2rem] border border-[#dbe8e4] bg-white/90 p-5 shadow-[0_16px_42px_-30px_rgba(17,64,70,0.35)] backdrop-blur md:p-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                    <div className="max-w-2xl">
                        <p className="section-eyebrow text-xs font-semibold text-[var(--brand-1)]">
                            Layanan Klinik
                        </p>
                        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink-1)]">
                            Layanan medis yang jelas dan terstruktur
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-2)] md:text-base">
                            Tambahan visual di area layanan membantu pasien
                            memahami alur kunjungan, dari registrasi,
                            konsultasi, sampai tindak lanjut dengan kesan yang
                            lebih modern dan profesional.
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                            <span className="rounded-full bg-[var(--surface-2)] px-4 py-2 text-xs font-semibold text-[var(--brand-1)]">
                                Registrasi tertata
                            </span>
                            <span className="rounded-full bg-[var(--surface-2)] px-4 py-2 text-xs font-semibold text-[var(--brand-1)]">
                                Konsultasi privat
                            </span>
                            <span className="rounded-full bg-[var(--surface-2)] px-4 py-2 text-xs font-semibold text-[var(--brand-1)]">
                                Tindak lanjut jelas
                            </span>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-[1.75rem] border border-[#e2ece8] bg-[linear-gradient(135deg,#f5fbf9_0%,#ebf6f3_60%,#f6ede0_100%)] p-3">
                        <img
                            src={homeMedia.services}
                            alt="Konsultasi dokter dengan pasien di ruang klinik"
                            className="h-full min-h-[220px] w-full rounded-[1.25rem] object-cover"
                            loading="lazy"
                            decoding="async"
                        />
                    </div>
                </div>

                {services.length === 0 ? (
                    <article className="rounded-3xl border border-dashed border-[#d0dfdb] bg-white px-6 py-12 text-center shadow-[0_12px_30px_-28px_rgba(17,64,70,0.35)]">
                        <p className="text-base font-semibold text-[var(--ink-1)]">
                            Belum ada layanan tersedia
                        </p>
                        <p className="mt-2 text-sm text-[var(--ink-2)]">
                            Informasi layanan klinik akan segera ditambahkan.
                        </p>
                    </article>
                ) : (
                    <motion.div layout className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        <AnimatePresence>
                            {services.map((service, index) => (
                                <motion.article
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    key={service.id}
                                    className="group rounded-3xl border border-[#dbe8e4] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_36px_-28px_rgba(13,58,70,0.45)]"
                                >
                                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-2)] text-[var(--brand-1)]">
                                        {getServiceIcon(service.name)}
                                    </span>
                                    <h3 className="font-heading mt-4 text-lg font-semibold text-[var(--ink-1)]">
                                        {service.name}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)] line-clamp-3">
                                        {service.description}
                                    </p>
                                    <button
                                        onClick={() => setSelectedService(service)}
                                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-1)] hover:text-[var(--brand-2)]"
                                    >
                                        Detail layanan
                                        <ArrowUpRightIcon className="h-4 w-4" />
                                    </button>
                                </motion.article>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>

            <AnimatePresence>
                {selectedService && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedService(null)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-lg overflow-hidden rounded-[2rem] bg-white shadow-2xl"
                        >
                            <div className="flex items-center justify-between border-b border-[#e2ece8] px-6 py-4">
                                <h3 className="font-heading text-xl font-bold text-[var(--ink-1)]">
                                    Detail Layanan
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => setSelectedService(null)}
                                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--ink-2)] hover:bg-[#e2ece8] hover:text-[var(--ink-1)]"
                                >
                                    <span className="sr-only">Tutup</span>
                                    <svg
                                        className="h-4 w-4"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth="2.5"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>
                            <div className="max-h-[75vh] overflow-y-auto p-6 sm:p-8">
                                <div className="mb-4 flex items-center gap-4">
                                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-2)] text-[var(--brand-1)]">
                                        {getServiceIcon(selectedService.name)}
                                    </span>
                                    <h4 className="font-heading text-2xl font-bold text-[var(--ink-1)]">
                                        {selectedService.name}
                                    </h4>
                                </div>
                                <div className="mt-4">
                                    <h5 className="mb-2 text-sm font-semibold text-[var(--ink-1)]">
                                        Deskripsi Layanan
                                    </h5>
                                    <p className="text-base leading-relaxed text-[var(--ink-2)] whitespace-pre-wrap">
                                        {selectedService.description}
                                    </p>
                                </div>
                                <div className="mt-8 flex justify-end">
                                    <button
                                        className="rounded-full bg-[var(--brand-1)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0f766e33] transition hover:scale-105"
                                        onClick={() => setSelectedService(null)}
                                    >
                                        Tutup
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
