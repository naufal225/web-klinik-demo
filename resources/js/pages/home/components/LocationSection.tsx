import type { Setting } from '@/types';
import {
    ClockIcon,
    MailIcon,
    MapPinIcon,
    PhoneIcon,
    WhatsAppIcon,
} from './HomeIcons';
import { homeMedia } from './homeMedia';

type LocationSectionProps = {
    setting: Setting;
};

export function LocationSection({ setting }: LocationSectionProps) {
    const mapsLink = 'https://www.google.com/maps/search/?api=1&query='.concat(
        encodeURIComponent(setting?.address ?? 'Bekasi'),
    );
    const whatsappDigits = setting?.whatsapp?.replace(/\D/g, '');
    const whatsappNumber = whatsappDigits
        ? whatsappDigits.startsWith('0')
            ? `62${whatsappDigits.slice(1)}`
            : whatsappDigits.startsWith('62')
              ? whatsappDigits
              : `62${whatsappDigits}`
        : undefined;
    const whatsappLink = whatsappNumber
        ? `https://wa.me/${whatsappNumber}`
        : undefined;
    const contactDetails = [
        {
            title: 'Alamat',
            value: setting?.address ?? '-',
            icon: <MapPinIcon className="h-5 w-5" />,
        },
        {
            title: 'Jam Operasional',
            value: setting?.open_hours ?? '-',
            icon: <ClockIcon className="h-5 w-5" />,
        },
        {
            title: 'Nomor Telepon',
            value: setting?.phone ?? '-',
            icon: <PhoneIcon className="h-5 w-5" />,
        },
        {
            title: 'Email Klinik',
            value: setting?.email ?? '-',
            icon: <MailIcon className="h-5 w-5" />,
        },
    ];

    return (
        <section id="contact" className="py-12 md:py-16">
            <div className="premium-container">
                <article className="overflow-hidden rounded-[2.25rem] border border-[#dbe8e4] bg-white shadow-[0_30px_80px_-46px_rgba(17,64,70,0.48)]">
                    <div className="relative overflow-hidden border-b border-[#dbe8e4] bg-[#ddeee7]">
                        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 p-4 md:p-6">
                            <div className="px-4 md:px-6">
                                <div className="max-w-sm rounded-[1.5rem] border border-white/60 bg-white/92 px-4 py-3 shadow-[0_18px_42px_-26px_rgba(17,64,70,0.3)] backdrop-blur">
                                    <p className="section-eyebrow text-[11px] font-semibold text-[var(--brand-1)]">
                                        Lokasi Klinik
                                    </p>
                                    <p className="mt-1 text-base font-semibold text-[var(--ink-1)]">
                                        {setting?.clinic_name ??
                                            'Klinik Pratama Sehat Keluarga'}
                                    </p>
                                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-2)]">
                                        {setting?.address ?? 'Bekasi'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {setting?.google_maps_embed ? (
                            <div
                                className="[&>iframe]:h-[320px] [&>iframe]:w-full [&>iframe]:border-0 sm:[&>iframe]:h-[360px] lg:[&>iframe]:h-[420px]"
                                dangerouslySetInnerHTML={{
                                    __html: setting.google_maps_embed,
                                }}
                            />
                        ) : (
                            <div className="flex h-[320px] items-center justify-center bg-[linear-gradient(135deg,#ecf7f4_0%,#f7efe2_100%)] text-sm text-[var(--ink-2)] sm:h-[360px] lg:h-[420px]">
                                Google Maps belum tersedia
                            </div>
                        )}
                    </div>

                    <div className="grid  gap-6 p-4 sm:p-5 md:p-7 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8 lg:p-8">
                        <div className="order-2 min-w-0 space-y-5 lg:order-2">
                            <div className="rounded-[1.75rem] border border-[#dbe8e4] bg-[linear-gradient(135deg,#f7fcfa_0%,#edf7f4_65%,#f7efe3_100%)] p-5 shadow-[0_16px_38px_-34px_rgba(17,64,70,0.35)]">
                                <p className="section-eyebrow text-xs font-semibold text-[var(--brand-1)]">
                                    Informasi Lanjutan
                                </p>
                                <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--ink-1)]">
                                    Semua detail kunjungan dalam satu area.
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                                    Gunakan informasi di bawah untuk memastikan
                                    arah kunjungan, jam datang, dan kanal kontak
                                    yang paling cepat.
                                </p>
                            </div>

                            <dl className="grid gap-4 sm:grid-cols-2">
                                {contactDetails.map((item) => (
                                    <div
                                        key={item.title}
                                        className="min-w-0 rounded-[1.5rem] border border-[#e2ece8] bg-[var(--surface-0)] p-3 md:p-4 shadow-[0_16px_32px_-34px_rgba(17,64,70,0.4)]"
                                    >
                                        <div className="flex min-w-0 items-start gap-2">
                                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white text-[var(--brand-1)] shadow-[0_10px_24px_-18px_rgba(15,118,110,0.75)]">
                                                {item.icon}
                                            </span>
                                            <div className="min-w-0">
                                                <dt className="text-sm font-semibold text-[var(--ink-1)]">
                                                    {item.title}
                                                </dt>
                                                <dd className="mt-1 text-sm leading-relaxed break-words text-[var(--ink-2)]">
                                                    {item.value}
                                                </dd>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </dl>

                            <div className="flex flex-wrap gap-3">
                                {whatsappLink ? (
                                    <a
                                        href={whatsappLink}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-1)] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_32px_-24px_rgba(15,118,110,0.75)] transition hover:bg-[var(--brand-2)]"
                                    >
                                        <WhatsAppIcon className="h-5 w-5" />
                                        Hubungi WhatsApp
                                    </a>
                                ) : null}
                                <a
                                    href={mapsLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full border border-[#cadfd9] bg-white px-5 py-3 text-sm font-semibold text-[var(--ink-1)] transition hover:border-[var(--brand-1)] hover:text-[var(--brand-1)]"
                                >
                                    <MapPinIcon className="h-4 w-4" />
                                    Buka Maps
                                </a>
                            </div>
                        </div>

                        <div className="order-1 min-w-0 lg:order-1">
                            <p className="section-eyebrow text-xs font-semibold text-[var(--brand-1)]">
                                Kontak Klinik
                            </p>

                            <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-[var(--ink-1)] md:text-[2.2rem] md:leading-tight">
                                Siap membantu pasien baru maupun pasien lama
                            </h2>

                            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-2)] md:text-base">
                                Gunakan area kontak ini untuk menanyakan
                                layanan, ketersediaan dokter, jam praktik, atau
                                arah kunjungan ke klinik.
                            </p>

                            <div className="shadow-[0_20px_48px_-34px_rgba(17,64,70,0.38) ] mt-6 overflow-hidden rounded-[1.85rem] border border-[#e2ece8] bg-[linear-gradient(135deg,#f5fbf9_0%,#ebf6f3_60%,#f6ede0_100%)] p-3">
                                <img
                                    src={homeMedia.location}
                                    alt="Area administrasi klinik yang melayani pasien"
                                    className="h-56 w-full rounded-[1.35rem] object-cover md:h-[300px]"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>

                            <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-[var(--brand-1)]">
                                <span className="rounded-full bg-[var(--surface-2)] px-4 py-2">
                                    Arah kunjungan lebih jelas
                                </span>
                                <span className="rounded-full bg-[var(--surface-2)] px-4 py-2">
                                    Administrasi lebih mudah dihubungi
                                </span>
                                <span className="rounded-full bg-[var(--surface-2)] px-4 py-2">
                                    Cocok untuk pasien baru
                                </span>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    );
}
