import { AnimatePresence, motion } from 'framer-motion';
import { startTransition, useEffect, useState } from 'react';
import { cn, resolveMediaUrl } from '@/lib/utils';
import type { Doctor, DoctorSchedule } from '@/types';
import { CalendarDaysIcon, ClockIcon, CloseIcon } from './HomeIcons';
import { homeMedia } from './homeMedia';

type DoctorScheduleSectionProps = {
    doctors: Doctor[];
    clinicTodayDay: string;
};

type DayName =
    | 'Monday'
    | 'Tuesday'
    | 'Wednesday'
    | 'Thursday'
    | 'Friday'
    | 'Saturday'
    | 'Sunday';

type AvailabilityTone = 'today' | 'upcoming' | 'limited' | 'empty';

type PracticePatternTone = 'routine' | 'limited' | 'empty';

type DoctorCard = {
    doctor: Doctor;
    orderedSchedules: DoctorSchedule[];
    todaySchedules: DoctorSchedule[];
    nextSchedule: DoctorSchedule | null;
    nextScheduleInDays: number | null;
    practiceDaysCount: number;
    hasTodayPractice: boolean;
    availabilityLabel: string;
    availabilityDescription: string;
    availabilityTone: AvailabilityTone;
    practicePatternLabel: string;
    practicePatternTone: PracticePatternTone;
    subFocus: string;
};

const dayOrder: DayName[] = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
];

const dayLabel: Record<DayName, string> = {
    Monday: 'Senin',
    Tuesday: 'Selasa',
    Wednesday: 'Rabu',
    Thursday: 'Kamis',
    Friday: 'Jumat',
    Saturday: 'Sabtu',
    Sunday: 'Minggu',
};

const availabilityStyles: Record<
    AvailabilityTone,
    {
        badge: string;
        panel: string;
        iconWrap: string;
        icon: string;
    }
> = {
    today: {
        badge: 'bg-[#e6f6f0] text-[#0d6a53]',
        panel: 'border-[#d4e9df] bg-[#f6fbf9]',
        iconWrap: 'bg-[#0f6e56]',
        icon: 'text-white',
    },
    upcoming: {
        badge: 'bg-[#edf3f8] text-[#28536d]',
        panel: 'border-[#dce7ee] bg-[#f7fafc]',
        iconWrap: 'bg-[#dfeaf1]',
        icon: 'text-[#28536d]',
    },
    limited: {
        badge: 'bg-[#fff4e4] text-[#88540f]',
        panel: 'border-[#f0dfbf] bg-[#fffbf3]',
        iconWrap: 'bg-[#f6e4c3]',
        icon: 'text-[#88540f]',
    },
    empty: {
        badge: 'bg-[#f1f4f6] text-[#5a6973]',
        panel: 'border-[#e2e8ec] bg-[#f8fafb]',
        iconWrap: 'bg-[#e6ecef]',
        icon: 'text-[#5a6973]',
    },
};

const practicePatternStyles: Record<PracticePatternTone, string> = {
    routine: 'bg-[#eef7f4] text-[var(--brand-1)]',
    limited: 'bg-[#fff6e9] text-[#8a5a16]',
    empty: 'bg-[#f3f5f6] text-[#5a6973]',
};

const specializationContexts = [
    {
        pattern: /(umum|general)/i,
        label: 'Fokus layanan: keluhan harian, kontrol rutin, dan pemeriksaan dasar.',
    },
    {
        pattern: /(gigi|dent)/i,
        label: 'Fokus layanan: pemeriksaan gigi, scaling, dan keluhan mulut dasar.',
    },
    {
        pattern: /(anak|sp\.a|pedi)/i,
        label: 'Fokus layanan: demam anak, tumbuh kembang, dan evaluasi umum anak.',
    },
    {
        pattern: /(kandungan|obgyn|sp\.og|obst|gyne)/i,
        label: 'Fokus layanan: konsultasi kehamilan dan kesehatan reproduksi wanita.',
    },
    {
        pattern: /(penyakit dalam|internis|sp\.pd)/i,
        label: 'Fokus layanan: kontrol penyakit kronis dan evaluasi keluhan dewasa.',
    },
    {
        pattern: /(kulit|sp\.kk|derma)/i,
        label: 'Fokus layanan: keluhan kulit, alergi, dan perawatan dasar.',
    },
];

const formatTime = (time: string): string => time.slice(0, 5).replace(':', '.');

const isKnownDay = (day: string): day is DayName =>
    dayOrder.includes(day as DayName);

const translateDay = (day: string): string =>
    isKnownDay(day) ? dayLabel[day] : day;

const compareDays = (left: string, right: string): number => {
    const leftIndex = isKnownDay(left)
        ? dayOrder.indexOf(left)
        : Number.MAX_SAFE_INTEGER;
    const rightIndex = isKnownDay(right)
        ? dayOrder.indexOf(right)
        : Number.MAX_SAFE_INTEGER;

    if (leftIndex !== rightIndex) {
        return leftIndex - rightIndex;
    }

    return left.localeCompare(right, 'id');
};

const sortSchedules = (schedules: DoctorSchedule[]): DoctorSchedule[] =>
    [...schedules].sort((left, right) => {
        const dayDifference = compareDays(left.day_of_week, right.day_of_week);

        if (dayDifference !== 0) {
            return dayDifference;
        }

        return left.start_time.localeCompare(right.start_time);
    });

const formatScheduleRange = (schedule: DoctorSchedule): string =>
    `${formatTime(schedule.start_time)} - ${formatTime(schedule.end_time)}`;

const formatScheduleRanges = (schedules: DoctorSchedule[]): string =>
    schedules.map((schedule) => formatScheduleRange(schedule)).join(' | ');

const getDaysUntil = (day: string, clinicTodayDay: string): number | null => {
    if (!isKnownDay(day) || !isKnownDay(clinicTodayDay)) {
        return null;
    }

    const todayIndex = dayOrder.indexOf(clinicTodayDay);
    const targetIndex = dayOrder.indexOf(day);

    return (targetIndex - todayIndex + dayOrder.length) % dayOrder.length;
};

const getNextSchedule = (
    schedules: DoctorSchedule[],
    clinicTodayDay: string,
): { schedule: DoctorSchedule; daysUntil: number } | null => {
    const upcomingSchedules = schedules
        .map((schedule) => ({
            schedule,
            daysUntil: getDaysUntil(schedule.day_of_week, clinicTodayDay),
        }))
        .filter(
            (
                item,
            ): item is {
                schedule: DoctorSchedule;
                daysUntil: number;
            } => item.daysUntil !== null && item.daysUntil > 0,
        )
        .sort((left, right) => {
            if (left.daysUntil !== right.daysUntil) {
                return left.daysUntil - right.daysUntil;
            }

            return left.schedule.start_time.localeCompare(
                right.schedule.start_time,
            );
        });

    return upcomingSchedules[0] ?? null;
};

const getSubFocus = (doctor: Doctor): string => {
    const matchedContext = specializationContexts.find((context) =>
        context.pattern.test(doctor.specialization),
    );

    if (matchedContext) {
        return matchedContext.label;
    }

    const normalizedBio = doctor.bio.replace(/\s+/g, ' ').trim();

    if (normalizedBio.length === 0) {
        return 'Informasi fokus layanan mengikuti jadwal praktik yang tersedia.';
    }

    return normalizedBio.length > 88
        ? `${normalizedBio.slice(0, 88).trimEnd()}...`
        : normalizedBio;
};

const getPracticePattern = (
    practiceDaysCount: number,
): { label: string; tone: PracticePatternTone; meta: string } => {
    if (practiceDaysCount === 0) {
        return {
            label: 'Jadwal belum diperbarui',
            tone: 'empty',
            meta: 'Menunggu pembaruan jadwal praktik',
        };
    }

    if (practiceDaysCount <= 2) {
        return {
            label: 'Jadwal praktik terbatas',
            tone: 'limited',
            meta: `${practiceDaysCount} hari praktik per minggu`,
        };
    }

    if (practiceDaysCount === 3) {
        return {
            label: 'Praktik 3 hari per minggu',
            tone: 'routine',
            meta: 'Jadwal teratur setiap pekan',
        };
    }

    return {
        label: 'Praktik rutin mingguan',
        tone: 'routine',
        meta: `${practiceDaysCount} hari praktik per minggu`,
    };
};

const buildDoctorCard = (
    doctor: Doctor,
    clinicTodayDay: string,
): DoctorCard => {
    const orderedSchedules = sortSchedules(doctor.schedules);
    const todaySchedules = orderedSchedules.filter(
        (schedule) => schedule.day_of_week === clinicTodayDay,
    );
    const nextScheduleData = getNextSchedule(orderedSchedules, clinicTodayDay);
    const practiceDaysCount = Array.from(
        new Set(orderedSchedules.map((schedule) => schedule.day_of_week)),
    ).length;
    const practicePattern = getPracticePattern(practiceDaysCount);

    if (todaySchedules.length > 0) {
        return {
            doctor,
            orderedSchedules,
            todaySchedules,
            nextSchedule: nextScheduleData?.schedule ?? null,
            nextScheduleInDays: 0,
            practiceDaysCount,
            hasTodayPractice: true,
            availabilityLabel: 'Praktik hari ini',
            availabilityDescription: `Hari ini, ${formatScheduleRanges(todaySchedules)}`,
            availabilityTone: 'today',
            practicePatternLabel: practicePattern.label,
            practicePatternTone: practicePattern.tone,
            subFocus: getSubFocus(doctor),
        };
    }

    if (nextScheduleData) {
        return {
            doctor,
            orderedSchedules,
            todaySchedules,
            nextSchedule: nextScheduleData.schedule,
            nextScheduleInDays: nextScheduleData.daysUntil,
            practiceDaysCount,
            hasTodayPractice: false,
            availabilityLabel: 'Tidak praktik hari ini',
            availabilityDescription: `Jadwal berikutnya: ${translateDay(nextScheduleData.schedule.day_of_week)}, ${formatScheduleRange(nextScheduleData.schedule)}`,
            availabilityTone: practiceDaysCount <= 2 ? 'limited' : 'upcoming',
            practicePatternLabel: practicePattern.label,
            practicePatternTone: practicePattern.tone,
            subFocus: getSubFocus(doctor),
        };
    }

    return {
        doctor,
        orderedSchedules,
        todaySchedules,
        nextSchedule: null,
        nextScheduleInDays: null,
        practiceDaysCount,
        hasTodayPractice: false,
        availabilityLabel: 'Jadwal belum diperbarui',
        availabilityDescription:
            'Silakan konfirmasi ke klinik untuk pembaruan jadwal terbaru.',
        availabilityTone: 'empty',
        practicePatternLabel: practicePattern.label,
        practicePatternTone: practicePattern.tone,
        subFocus: getSubFocus(doctor),
    };
};

const compareDoctorCards = (left: DoctorCard, right: DoctorCard): number => {
    if (left.hasTodayPractice !== right.hasTodayPractice) {
        return left.hasTodayPractice ? -1 : 1;
    }

    if (left.nextScheduleInDays !== right.nextScheduleInDays) {
        if (left.nextScheduleInDays === null) {
            return 1;
        }

        if (right.nextScheduleInDays === null) {
            return -1;
        }

        return left.nextScheduleInDays - right.nextScheduleInDays;
    }

    if (left.practiceDaysCount !== right.practiceDaysCount) {
        return right.practiceDaysCount - left.practiceDaysCount;
    }

    if (left.doctor.experience_years !== right.doctor.experience_years) {
        return right.doctor.experience_years - left.doctor.experience_years;
    }

    return left.doctor.name.localeCompare(right.doctor.name, 'id');
};

export function DoctorScheduleSection({
    doctors,
    clinicTodayDay,
}: DoctorScheduleSectionProps) {
    const [specializationFilter, setSpecializationFilter] = useState('all');
    const [expandedDoctorId, setExpandedDoctorId] = useState<number | null>(
        null,
    );
    const doctorFallbackImage = homeMedia.doctorFallback;

    const specializationOptions = Array.from(
        new Set(
            doctors
                .map((doctor) => doctor.specialization)
                .filter((specialization) => specialization.length > 0),
        ),
    ).sort((left, right) => left.localeCompare(right, 'id'));

    const filteredDoctorCards = doctors
        .filter((doctor) => {
            if (specializationFilter === 'all') {
                return true;
            }

            return doctor.specialization === specializationFilter;
        })
        .map((doctor) => buildDoctorCard(doctor, clinicTodayDay))
        .sort(compareDoctorCards);

    const availableTodayCount = filteredDoctorCards.filter(
        (card) => card.hasTodayPractice,
    ).length;
    const featuredDoctorId =
        filteredDoctorCards.find((card) => card.hasTodayPractice)?.doctor.id ??
        null;
    const todayLabel = translateDay(clinicTodayDay);
    const summaryHeading =
        availableTodayCount > 0
            ? `${availableTodayCount} dokter praktik hari ini`
            : 'Tidak ada dokter yang praktik hari ini';
    const summaryDescription =
        availableTodayCount > 0
            ? 'Kartu diurutkan dari dokter yang paling relevan untuk kunjungan hari ini.'
            : 'Lihat jadwal berikutnya di bawah. Urutan kartu otomatis mengikuti jadwal terdekat.';
    const activeDoctorCard =
        expandedDoctorId === null
            ? null
            : (filteredDoctorCards.find(
                  (card) => card.doctor.id === expandedDoctorId,
              ) ?? null);
    const activeAvailabilityStyle =
        activeDoctorCard === null
            ? null
            : availabilityStyles[activeDoctorCard.availabilityTone];

    useEffect(() => {
        if (activeDoctorCard === null) {
            return;
        }

        const previousOverflow = document.body.style.overflow;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setExpandedDoctorId(null);
            }
        };

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [activeDoctorCard]);

    return (
        <section
            id="schedules"
            className="relative overflow-hidden bg-[linear-gradient(180deg,#f7fbfa_0%,#eef6f3_100%)] py-12 md:py-16"
        >
            <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top_left,rgba(15,110,86,0.12),transparent_42%)]" />
            <div className="absolute right-0 bottom-0 h-56 w-56 rounded-full bg-[#d8ebe5]/70 blur-3xl" />

            <div className="premium-container relative">
                <div className="rounded-[2rem] border border-[#dbe8e4] bg-white/90 p-6 shadow-[0_24px_60px_-42px_rgba(17,64,70,0.3)] backdrop-blur md:p-7">
                    <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
                        <div className="max-w-2xl">
                            <p className="section-eyebrow text-xs font-semibold text-[var(--brand-1)]">
                                Jadwal Dokter
                            </p>
                            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink-1)]">
                                Lihat dokter yang praktik hari ini lebih cepat
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-2)] md:text-base">
                                Cek dokter yang sedang praktik hari ini, lalu
                                buka jadwal mingguan hanya saat diperlukan.
                            </p>
                        </div>

                        <div
                            className={cn(
                                'rounded-[1.75rem] border p-4 shadow-[0_18px_40px_-36px_rgba(17,64,70,0.35)]',
                                availableTodayCount > 0
                                    ? 'border-[#d4e9df] bg-[linear-gradient(135deg,#f8fcfb_0%,#edf7f3_100%)]'
                                    : 'border-[#f0dfbf] bg-[linear-gradient(135deg,#fffdf8_0%,#fff6ea_100%)]',
                            )}
                        >
                            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[var(--brand-1)] uppercase">
                                <CalendarDaysIcon className="h-4 w-4" />
                                Hari ini {todayLabel}
                            </div>
                            <p className="mt-3 text-lg font-semibold text-[var(--ink-1)]">
                                {summaryHeading}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                                {summaryDescription}
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="flex flex-wrap gap-2">
                            <button
                                type="button"
                                onClick={() => {
                                    startTransition(() => {
                                        setSpecializationFilter('all');
                                        setExpandedDoctorId(null);
                                    });
                                }}
                                aria-pressed={specializationFilter === 'all'}
                                className={cn(
                                    'rounded-full border px-4 py-2 text-sm font-medium transition',
                                    specializationFilter === 'all'
                                        ? 'border-[#0f6e56] bg-[#0f6e56] text-[#d7f3e9]'
                                        : 'border-[#d7e4df] bg-white text-[var(--ink-2)] hover:border-[#b8cec6] hover:text-[var(--ink-1)]',
                                )}
                            >
                                Semua
                            </button>

                            {specializationOptions.map((specialization) => {
                                const isActive =
                                    specializationFilter === specialization;

                                return (
                                    <button
                                        key={specialization}
                                        type="button"
                                        onClick={() => {
                                            startTransition(() => {
                                                setSpecializationFilter(
                                                    specialization,
                                                );
                                                setExpandedDoctorId(null);
                                            });
                                        }}
                                        aria-pressed={isActive}
                                        className={cn(
                                            'rounded-full border px-4 py-2 text-sm font-medium transition',
                                            isActive
                                                ? 'border-[#0f6e56] bg-[#0f6e56] text-[#d7f3e9]'
                                                : 'border-[#d7e4df] bg-white text-[var(--ink-2)] hover:border-[#b8cec6] hover:text-[var(--ink-1)]',
                                        )}
                                    >
                                        {specialization}
                                    </button>
                                );
                            })}
                        </div>

                        <p className="text-sm text-[var(--ink-2)]">
                            Urutan ditampilkan berdasarkan jadwal terdekat.
                        </p>
                    </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {filteredDoctorCards.length > 0 ? (
                        filteredDoctorCards.map((card, index) => {
                            const isFeatured =
                                featuredDoctorId !== null &&
                                featuredDoctorId === card.doctor.id &&
                                index === 0;
                            const availabilityStyle =
                                availabilityStyles[card.availabilityTone];

                            return (
                                <article
                                    key={card.doctor.id}
                                    className={cn(
                                        'overflow-hidden rounded-[2rem] border border-[#dbe8e4] bg-white shadow-[0_18px_42px_-34px_rgba(17,64,70,0.3)] transition duration-200 hover:-translate-y-1 hover:border-[#bfd5cd]',
                                        isFeatured &&
                                            'border-[#cde4d9] bg-[linear-gradient(180deg,#ffffff_0%,#f6fbf9_100%)] ring-1 ring-[#deeee7]',
                                    )}
                                >
                                    <div className="p-5">
                                        <div className="flex items-start gap-4">
                                            <img
                                                src={resolveMediaUrl(
                                                    card.doctor.photo,
                                                    doctorFallbackImage,
                                                )}
                                                alt={`Foto ${card.doctor.name}`}
                                                className="h-18 w-18 shrink-0 rounded-[1.25rem] border border-[#dfe8e4] object-cover"
                                                loading="lazy"
                                                decoding="async"
                                                onError={(event) => {
                                                    event.currentTarget.onerror =
                                                        null;
                                                    event.currentTarget.src =
                                                        doctorFallbackImage;
                                                }}
                                            />

                                            <div className="min-w-0 flex-1">
                                                <div className="flex flex-wrap gap-2">
                                                    {isFeatured ? (
                                                        <span className="rounded-full bg-[#e6f6f0] px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#0d6a53] uppercase">
                                                            Prioritas hari ini
                                                        </span>
                                                    ) : null}

                                                    <span
                                                        className={cn(
                                                            'rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase',
                                                            practicePatternStyles[
                                                                card
                                                                    .practicePatternTone
                                                            ],
                                                        )}
                                                    >
                                                        {
                                                            card.practicePatternLabel
                                                        }
                                                    </span>
                                                </div>

                                                <h3 className="mt-3 text-lg font-semibold text-[var(--ink-1)]">
                                                    {card.doctor.name}
                                                </h3>
                                                <p className="mt-1 text-sm font-medium text-[var(--brand-1)]">
                                                    {card.doctor
                                                        .specialization ||
                                                        'Dokter Klinik'}
                                                </p>
                                                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-2)]">
                                                    {card.subFocus}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex flex-wrap gap-2">
                                            <span className="rounded-full bg-[#f3f7f6] px-3 py-1 text-xs font-medium text-[var(--ink-2)]">
                                                {card.doctor.experience_years}{' '}
                                                tahun pengalaman
                                            </span>
                                            <span className="rounded-full bg-[#f3f7f6] px-3 py-1 text-xs font-medium text-[var(--ink-2)]">
                                                {card.practiceDaysCount > 0
                                                    ? `${card.practiceDaysCount} hari praktik / minggu`
                                                    : 'Menunggu jadwal praktik'}
                                            </span>
                                        </div>

                                        <div
                                            className={cn(
                                                'mt-4 rounded-[1.5rem] border p-4',
                                                availabilityStyle.panel,
                                            )}
                                        >
                                            <div className="flex items-start gap-3">
                                                <span
                                                    className={cn(
                                                        'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl',
                                                        availabilityStyle.iconWrap,
                                                    )}
                                                >
                                                    {card.hasTodayPractice ? (
                                                        <ClockIcon
                                                            className={cn(
                                                                'h-5 w-5',
                                                                availabilityStyle.icon,
                                                            )}
                                                        />
                                                    ) : (
                                                        <CalendarDaysIcon
                                                            className={cn(
                                                                'h-5 w-5',
                                                                availabilityStyle.icon,
                                                            )}
                                                        />
                                                    )}
                                                </span>

                                                <div className="min-w-0">
                                                    <div
                                                        className={cn(
                                                            'inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold',
                                                            availabilityStyle.badge,
                                                        )}
                                                    >
                                                        <span className="h-2 w-2 rounded-full bg-current opacity-75" />
                                                        {card.availabilityLabel}
                                                    </div>
                                                    <p className="mt-3 text-sm leading-relaxed font-semibold text-[var(--ink-1)]">
                                                        {
                                                            card.availabilityDescription
                                                        }
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {card.orderedSchedules.length > 0 ? (
                                            <button
                                                type="button"
                                                aria-haspopup="dialog"
                                                onClick={() => {
                                                    startTransition(() => {
                                                        setExpandedDoctorId(
                                                            card.doctor.id,
                                                        );
                                                    });
                                                }}
                                                className="mt-4 flex w-full items-center justify-between rounded-2xl border border-[#d9e6e1] bg-[#f8fbfa] px-4 py-3 text-sm font-medium text-[var(--ink-1)] transition hover:border-[#bfd5cd] cursor-pointer"
                                            >
                                                <span className="inline-flex items-center gap-2">
                                                    <CalendarDaysIcon className="h-4 w-4 text-[var(--brand-1)]" />
                                                    Lihat detail jadwal
                                                </span>
                                            </button>
                                        ) : null}
                                    </div>
                                </article>
                            );
                        })
                    ) : (
                        <article className="rounded-[2rem] border border-dashed border-[#cfddd8] bg-white px-6 py-12 text-center shadow-[0_18px_40px_-34px_rgba(17,64,70,0.28)] md:col-span-2 xl:col-span-3">
                            <h3 className="text-lg font-semibold text-[var(--ink-1)]">
                                Tidak ada dokter pada kategori ini
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                                Coba pilih kategori spesialisasi lain untuk
                                melihat jadwal dokter yang tersedia.
                            </p>
                        </article>
                    )}
                </div>

                <AnimatePresence>
                    {activeDoctorCard && activeAvailabilityStyle ? (
                        <motion.div
                            key="schedule-backdrop"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.18 }}
                            className="fixed inset-0 z-[60] flex flex-col justify-end md:items-center md:justify-center md:px-4 md:py-6"
                            onClick={() => setExpandedDoctorId(null)}
                        >
                            <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px]" />

                            <motion.div
                                key="schedule-card"
                                initial={{ y: '100%' }}
                                animate={{ y: 0 }}
                                exit={{ y: '100%' }}
                                transition={{
                                    type: 'spring',
                                    damping: 30,
                                    stiffness: 280,
                                    mass: 0.8,
                                }}
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby={`doctor-schedule-title-${activeDoctorCard.doctor.id}`}
                                className="relative z-10 flex w-full flex-col overflow-hidden rounded-t-[2rem] border-t border-x border-white/30 bg-white shadow-[0_-8px_48px_-8px_rgba(0,0,0,0.22)] [max-height:90svh] md:max-h-[calc(100vh-3rem)] md:max-w-3xl md:rounded-[2rem] md:border md:shadow-[0_40px_100px_-30px_rgba(0,0,0,0.55)]"
                                onClick={(event) => event.stopPropagation()}
                            >
                                {/* Drag handle — mobile only */}
                                <div
                                    className="flex shrink-0 justify-center pb-1 pt-3 md:hidden"
                                    aria-hidden="true"
                                >
                                    <div className="h-1 w-9 rounded-full bg-[#cfd8d5]" />
                                </div>

                                {/* Fixed header */}
                                <div className="shrink-0 border-b border-[#e7eeeb] bg-[linear-gradient(180deg,#ffffff_0%,#f6fbf9_100%)] p-4 md:p-6">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-start gap-3">
                                            <img
                                                src={resolveMediaUrl(
                                                    activeDoctorCard.doctor.photo,
                                                    doctorFallbackImage,
                                                )}
                                                alt={`Foto ${activeDoctorCard.doctor.name}`}
                                                className="h-14 w-14 shrink-0 rounded-[1.25rem] border border-[#dfe8e4] object-cover md:h-20 md:w-20 md:rounded-[1.5rem]"
                                                loading="lazy"
                                                decoding="async"
                                                onError={(event) => {
                                                    event.currentTarget.onerror = null;
                                                    event.currentTarget.src = doctorFallbackImage;
                                                }}
                                            />
                                            <div className="min-w-0">
                                                <p className="text-sm font-medium text-[var(--brand-1)]">
                                                    {activeDoctorCard.doctor.specialization || 'Dokter Klinik'}
                                                </p>
                                                <h3
                                                    id={`doctor-schedule-title-${activeDoctorCard.doctor.id}`}
                                                    className="mt-0.5 text-lg font-semibold text-[var(--ink-1)] md:mt-1 md:text-2xl"
                                                >
                                                    {activeDoctorCard.doctor.name}
                                                </h3>
                                                <p className="mt-1.5 hidden text-sm leading-relaxed text-[var(--ink-2)] md:block">
                                                    {activeDoctorCard.subFocus}
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            aria-label="Tutup detail jadwal"
                                            onClick={() => setExpandedDoctorId(null)}
                                            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#d9e6e1] bg-white text-[var(--ink-2)] transition hover:text-[var(--ink-1)]"
                                        >
                                            <CloseIcon className="h-5 w-5" />
                                        </button>
                                    </div>

                                    <div className="mt-3 grid gap-2 sm:grid-cols-2 md:mt-5 md:gap-3 md:grid-cols-[1.2fr_0.8fr]">
                                        <div
                                            className={cn(
                                                'rounded-[1.5rem] border p-3 md:p-4',
                                                activeAvailabilityStyle.panel,
                                            )}
                                        >
                                            <div className="flex items-start gap-3">
                                                <span
                                                    className={cn(
                                                        'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl md:h-10 md:w-10',
                                                        activeAvailabilityStyle.iconWrap,
                                                    )}
                                                >
                                                    {activeDoctorCard.hasTodayPractice ? (
                                                        <ClockIcon
                                                            className={cn(
                                                                'h-4 w-4 md:h-5 md:w-5',
                                                                activeAvailabilityStyle.icon,
                                                            )}
                                                        />
                                                    ) : (
                                                        <CalendarDaysIcon
                                                            className={cn(
                                                                'h-4 w-4 md:h-5 md:w-5',
                                                                activeAvailabilityStyle.icon,
                                                            )}
                                                        />
                                                    )}
                                                </span>

                                                <div className="min-w-0">
                                                    <div
                                                        className={cn(
                                                            'inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold',
                                                            activeAvailabilityStyle.badge,
                                                        )}
                                                    >
                                                        <span className="h-2 w-2 rounded-full bg-current opacity-75" />
                                                        {activeDoctorCard.availabilityLabel}
                                                    </div>
                                                    <p className="mt-2 text-sm leading-relaxed font-semibold text-[var(--ink-1)]">
                                                        {activeDoctorCard.availabilityDescription}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="rounded-[1.5rem] border border-[#e3ece8] bg-white px-4 py-3 md:py-4">
                                            <p className="text-[11px] font-semibold tracking-[0.14em] text-[var(--brand-1)] uppercase">
                                                Ringkasan
                                            </p>
                                            <p className="mt-1.5 text-sm font-medium text-[var(--ink-1)]">
                                                {activeDoctorCard.doctor.experience_years} tahun pengalaman
                                            </p>
                                            <p className="mt-1 text-sm text-[var(--ink-2)]">
                                                {activeDoctorCard.practiceDaysCount > 0
                                                    ? `${activeDoctorCard.practiceDaysCount} hari praktik / minggu`
                                                    : 'Menunggu jadwal praktik'}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Scrollable body */}
                                <div className="overflow-y-auto p-4 md:p-6">
                                    <p className="text-sm font-semibold text-[var(--ink-1)]">
                                        Jadwal mingguan
                                    </p>
                                    <ul className="mt-3 space-y-2">
                                        {activeDoctorCard.orderedSchedules.map(
                                            (schedule) => {
                                                const isTodaySchedule =
                                                    schedule.day_of_week === clinicTodayDay;

                                                return (
                                                    <li
                                                        key={`${activeDoctorCard.doctor.id}-${schedule.day_of_week}-${schedule.start_time}-${schedule.end_time}`}
                                                        className={cn(
                                                            'flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3',
                                                            isTodaySchedule
                                                                ? 'border-[#cfe5da] bg-[#eef8f3]'
                                                                : 'border-[#e6eeea] bg-[#fafcfb]',
                                                        )}
                                                    >
                                                        <div className="flex items-center gap-2 text-sm font-medium text-[var(--ink-1)]">
                                                            <span>
                                                                {translateDay(schedule.day_of_week)}
                                                            </span>
                                                            {isTodaySchedule ? (
                                                                <span className="rounded-full bg-[#dcefe7] px-2.5 py-1 text-[11px] font-semibold text-[#0d6a53]">
                                                                    Hari ini
                                                                </span>
                                                            ) : null}
                                                        </div>

                                                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink-1)] tabular-nums">
                                                            <ClockIcon className="h-4 w-4 text-[var(--brand-1)]" />
                                                            {formatScheduleRange(schedule)}
                                                        </span>
                                                    </li>
                                                );
                                            },
                                        )}
                                    </ul>

                                    {activeDoctorCard.doctor.education ? (
                                        <p className="mt-4 text-sm leading-relaxed text-[var(--ink-2)]">
                                            {activeDoctorCard.doctor.education}
                                        </p>
                                    ) : null}

                                    <p className="mt-4 text-xs leading-relaxed text-[var(--ink-2)]">
                                        Jadwal dapat berubah pada hari libur atau kondisi tertentu.
                                    </p>

                                    {/* Safe-area spacer for mobile home indicator */}
                                    <div className="h-5 md:hidden" aria-hidden="true" />
                                </div>
                            </motion.div>
                        </motion.div>
                    ) : null}
                </AnimatePresence>
                <p className="mt-6 text-center text-sm text-[var(--ink-2)]">
                    Untuk memastikan perubahan jadwal di hari yang sama, gunakan
                    tombol WhatsApp di kanan bawah.
                </p>
            </div>
        </section>
    );
}
