import { show as showServiceRoute } from '@/routes/services';
import type { Service } from '@/types';
import { ArrowUpRightIcon } from './HomeIcons';
import { homeMedia } from './homeMedia';

type ServicesSectionProps = {
    services: Service[];
};

const getServiceBadge = (value: string): string =>
    value.slice(0, 2).toUpperCase();

export function ServicesSection({ services }: ServicesSectionProps) {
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

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {services.map((service) => (
                        <article
                            key={service.id}
                            className="group rounded-3xl border border-[#dbe8e4] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_36px_-28px_rgba(13,58,70,0.45)]"
                        >
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-2)] text-xs font-bold text-[var(--brand-1)]">
                                {getServiceBadge(service.name)}
                            </span>
                            <h3 className="mt-4 text-lg font-semibold text-[var(--ink-1)]">
                                {service.name}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                                {service.description}
                            </p>
                            <a
                                href={showServiceRoute.url(service.id)}
                                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-1)]"
                            >
                                Detail layanan
                                <ArrowUpRightIcon className="h-4 w-4" />
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
