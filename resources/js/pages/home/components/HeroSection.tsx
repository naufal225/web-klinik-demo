import { motion } from 'framer-motion';
import { ArrowUpRightIcon, ShieldCheckIcon } from './HomeIcons';
import { homeMedia } from './homeMedia';

const metrics = [
    { label: 'Tahun Pengalaman', value: '10+' },
    { label: 'Pasien Terlayani', value: '5000+' },
    { label: 'Alur Kunjungan', value: 'Cepat & jelas' },
];

const highlights = [
    'Dokter umum untuk kebutuhan harian keluarga',
    'Area tindakan dan konsultasi yang tertata bersih',
    'Informasi layanan dan jadwal lebih mudah dipahami pasien',
];

const containerVariants = {
    hidden: { opacity: 0, y: 24 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.55,
            ease: [0.19, 1, 0.22, 1] as const,
            staggerChildren: 0.12,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: [0.19, 1, 0.22, 1] as const },
    },
};

export function HeroSection() {
    return (
        <section id="home" className="relative isolate overflow-hidden pt-8">
            <img
                src={homeMedia.hero}
                alt="Dokter berkonsultasi dengan pasien di ruang klinik yang tertata"
                className="absolute inset-0 h-full w-full object-cover"
                loading="eager"
                decoding="async"
            />
            <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(5,16,22,0.88)_0%,rgba(9,23,30,0.78)_36%,rgba(15,118,110,0.48)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_28%)]" />
            <div className="absolute inset-x-0 bottom-0 h-36 bg-[linear-gradient(180deg,rgba(8,16,22,0)_0%,rgba(8,16,22,0.45)_100%)]" />

            <motion.div
                className="premium-container relative grid min-h-185 gap-10 py-14 pt-28 md:pt-36 lg:grid-cols-[1.08fr_0.92fr] lg:items-end lg:py-20"
                variants={containerVariants}
                initial="hidden"
                animate="show"
            >
                <motion.div
                    className="space-y-6 lg:pb-6"
                    variants={itemVariants}
                >
                    <motion.p
                        className="section-eyebrow inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white/85 backdrop-blur"
                        variants={itemVariants}
                    >
                        Klinik Umum Swasta
                    </motion.p>

                    <motion.h1
                        className="font-heading max-w-3xl text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-white md:text-5xl lg:text-6xl"
                        variants={itemVariants}
                    >
                        Perawatan medis hangat, bersih, dan profesional untuk
                        seluruh keluarga.
                    </motion.h1>

                    <motion.p
                        className="max-w-2xl text-sm leading-relaxed text-white/80 md:text-base"
                        variants={itemVariants}
                    >
                        Dapatkan informasi layanan, fasilitas klinik, dan jadwal
                        praktik dokter dengan pengalaman yang nyaman sejak
                        pertama kali berkunjung.
                    </motion.p>

                    <motion.ul
                        className="grid gap-3 text-sm text-white/80"
                        variants={itemVariants}
                    >
                        {highlights.map((highlight) => (
                            <li
                                key={highlight}
                                className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 shadow-[0_18px_42px_-34px_rgba(0,0,0,0.45)] backdrop-blur"
                            >
                                <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-[11px] font-bold text-white">
                                    +
                                </span>
                                <span>{highlight}</span>
                            </li>
                        ))}
                    </motion.ul>

                    <motion.div
                        className="flex flex-wrap gap-3"
                        variants={itemVariants}
                    >
                        <a
                            href="#services"
                            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-(--ink-1) transition hover:bg-[#f2f7f6]"
                        >
                            Lihat Layanan
                            <ArrowUpRightIcon className="h-4 w-4" />
                        </a>
                        <a
                            href="#facilities"
                            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                        >
                            Lihat Fasilitas
                            <ArrowUpRightIcon className="h-4 w-4" />
                        </a>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-3 gap-3 lg:hidden"
                        variants={itemVariants}
                    >
                        {metrics.map((metric) => (
                            <div
                                key={metric.label}
                                className="rounded-2xl border border-white/15 bg-white/10 px-3 py-3 text-center backdrop-blur"
                            >
                                <p className="text-base font-bold text-white sm:text-xl">
                                    {metric.value}
                                </p>
                                <p className="mt-0.5 text-[10px] leading-tight text-white/70 sm:text-[11px]">
                                    {metric.label}
                                </p>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                <motion.aside
                    className="hidden rounded-4xl border border-white/15 bg-white/10 p-6 text-white shadow-[0_20px_50px_-34px_rgba(0,0,0,0.5)] backdrop-blur-xl lg:block"
                    variants={itemVariants}
                >
                    <div className="grid gap-3 pt-2 sm:grid-cols-3">
                        {metrics.map((metric) => (
                            <motion.div
                                key={metric.label}
                                className="rounded-2xl border border-white/15 bg-white/10 px-4 py-4 backdrop-blur"
                                whileHover={{ y: -3 }}
                                transition={{ duration: 0.2 }}
                            >
                                <p className="text-xs text-white/70">
                                    {metric.label}
                                </p>
                                <p className="mt-1 text-xl font-bold tracking-tight text-white">
                                    {metric.value}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.aside>
            </motion.div>

            <div className="relative z-10 mt-auto border-b border-[#e2ece8] bg-white py-6">
                <div className="premium-container flex flex-wrap items-center justify-center gap-4 md:gap-8">
                    <div className="flex items-center gap-2 rounded-full border border-[var(--line-soft)] bg-[var(--surface-2)] px-4 py-2 font-heading text-base font-bold text-[var(--ink-2)]">
                        <ShieldCheckIcon className="h-4 w-4 shrink-0 text-[var(--brand-1)]" />
                        KEMENKES RI
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-[var(--line-soft)] bg-[var(--surface-2)] px-4 py-2 font-heading text-base font-bold text-[var(--ink-2)]">
                        <ShieldCheckIcon className="h-4 w-4 shrink-0 text-[var(--brand-1)]" />
                        BPJS KESEHATAN
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-[var(--line-soft)] bg-[var(--surface-2)] px-4 py-2 font-heading text-base font-bold text-[var(--ink-2)]">
                        <ShieldCheckIcon className="h-4 w-4 shrink-0 text-[var(--brand-1)]" />
                        10.000+ PASIEN TERLAYANI
                    </div>
                </div>
            </div>
        </section>
    );
}
