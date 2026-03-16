import type { Doctor } from '@/types';
import { ClockIcon } from './HomeIcons';
import { homeMedia } from './homeMedia';

type DoctorScheduleSectionProps = {
    doctors: Doctor[];
};

type ScheduleItem = {
    doctorName: string;
    startTime: string;
    endTime: string;
};

const dayOrder = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
];
const dayLabel: Record<string, string> = {
    Monday: 'Senin',
    Tuesday: 'Selasa',
    Wednesday: 'Rabu',
    Thursday: 'Kamis',
    Friday: 'Jumat',
    Saturday: 'Sabtu',
    Sunday: 'Minggu',
};

const formatTime = (time: string): string => time.slice(0, 5).replace(':', '.');

export function DoctorScheduleSection({ doctors }: DoctorScheduleSectionProps) {
    const scheduleByDay = doctors.reduce(
        (acc, doctor) => {
            doctor.schedules.forEach((schedule) => {
                const key = schedule.day_of_week;

                if (!acc[key]) {
                    acc[key] = [];
                }

                acc[key].push({
                    doctorName: doctor.name,
                    startTime: schedule.start_time,
                    endTime: schedule.end_time,
                });
            });

            return acc;
        },
        {} as Record<string, ScheduleItem[]>,
    );

    const orderedDays = dayOrder.filter((day) => scheduleByDay[day]?.length);

    return (
        <section
            id="schedules"
            className="bg-[#0f1f26] py-12 text-white md:py-16"
        >
            <div className="premium-container">
                <div className="mb-8 grid gap-5 lg:grid-cols-[1fr_0.9fr] lg:items-center">
                    <div>
                        <p className="section-eyebrow text-xs font-semibold text-[#9edfd3]">
                            Jadwal Dokter
                        </p>
                        <h2 className="mt-2 text-3xl font-bold tracking-tight">
                            Jadwal praktik yang mudah dibaca
                        </h2>
                        <p className="mt-2 max-w-2xl text-sm text-[#b9ced3]">
                            Informasi jadwal kami diperbarui untuk membantu
                            pasien datang di waktu yang tepat.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-[1.8rem] border border-[#294653] bg-[#142731] p-3 shadow-[0_20px_48px_-30px_rgba(0,0,0,0.45)]">
                        <img
                            src={homeMedia.schedules}
                            alt="Ruang pemeriksaan klinik yang nyata dan rapi"
                            className="h-[240px] w-full rounded-[1.25rem] object-cover"
                            loading="lazy"
                            decoding="async"
                        />
                    </div>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {orderedDays.map((day) => (
                        <article
                            key={day}
                            className="rounded-3xl border border-[#2b4450] bg-[#152832] p-5 transition hover:border-[#4f7a88]"
                        >
                            <h3 className="text-lg font-semibold text-[#b8efe4]">
                                {dayLabel[day] ?? day}
                            </h3>
                            <ul className="mt-4 space-y-3">
                                {scheduleByDay[day].map((schedule, index) => (
                                    <li
                                        key={`${schedule.doctorName}-${schedule.startTime}-${index}`}
                                        className="rounded-xl border border-[#26414d] bg-[#12232c] px-3 py-3"
                                    >
                                        <p className="text-sm font-semibold text-white">
                                            {schedule.doctorName}
                                        </p>
                                        <div className="mt-1 flex items-center gap-2 text-xs text-[#a4bcc3]">
                                            <ClockIcon className="h-4 w-4" />
                                            <span>
                                                {formatTime(schedule.startTime)}{' '}
                                                - {formatTime(schedule.endTime)}
                                            </span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
