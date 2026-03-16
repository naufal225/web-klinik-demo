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

    return (
        <section id="contact" className="py-12 md:py-16">
            <div className="premium-container grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="overflow-hidden rounded-[2rem] border border-[#dbe8e4] bg-white shadow-[0_18px_40px_-30px_rgba(17,64,70,0.45)]">
                    {setting?.google_maps_embed ? (
                        <div
                            className="[&>iframe]:h-[380px] [&>iframe]:w-full"
                            dangerouslySetInnerHTML={{
                                __html: setting.google_maps_embed,
                            }}
                        />
                    ) : (
                        <div className="flex h-80 items-center justify-center bg-[var(--surface-2)] text-sm text-[var(--ink-2)]">
                            Google Maps belum tersedia
                        </div>
                    )}
                </div>

                <article className="rounded-[2rem] border border-[#dbe8e4] bg-white p-6 shadow-[0_18px_40px_-30px_rgba(17,64,70,0.45)] md:p-7">
                    <p className="section-eyebrow text-xs font-semibold text-[var(--brand-1)]">
                        Kontak Klinik
                    </p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink-1)]">
                        Siap membantu pasien baru maupun pasien lama
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-2)] md:text-base">
                        Gunakan area kontak ini untuk menanyakan layanan,
                        ketersediaan dokter, jam praktik, atau arah kunjungan ke
                        klinik.
                    </p>

                    <div className="mt-5 overflow-hidden rounded-[1.5rem] border border-[#e2ece8] bg-[var(--surface-2)]">
                        <img
                            src={homeMedia.location}
                            alt="Interior klinik dengan area tunggu yang rapi"
                            className="h-44 w-full object-cover"
                            loading="lazy"
                            decoding="async"
                        />
                    </div>

                    <dl className="mt-6 grid gap-4 text-sm text-[var(--ink-2)] sm:grid-cols-2">
                        <div className="rounded-2xl border border-[#e2ece8] bg-[var(--surface-0)] p-4">
                            <div className="flex items-start gap-3">
                                <MapPinIcon className="mt-0.5 h-5 w-5 text-[var(--brand-1)]" />
                                <div>
                                    <dt className="font-semibold text-[var(--ink-1)]">
                                        Alamat
                                    </dt>
                                    <dd className="mt-1">
                                        {setting?.address ?? '-'}
                                    </dd>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-[#e2ece8] bg-[var(--surface-0)] p-4">
                            <div className="flex items-start gap-3">
                                <ClockIcon className="mt-0.5 h-5 w-5 text-[var(--brand-1)]" />
                                <div>
                                    <dt className="font-semibold text-[var(--ink-1)]">
                                        Jam Operasional
                                    </dt>
                                    <dd className="mt-1">
                                        {setting?.open_hours ?? '-'}
                                    </dd>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-[#e2ece8] bg-[var(--surface-0)] p-4">
                            <div className="flex items-start gap-3">
                                <PhoneIcon className="mt-0.5 h-5 w-5 text-[var(--brand-1)]" />
                                <div>
                                    <dt className="font-semibold text-[var(--ink-1)]">
                                        Nomor Telepon
                                    </dt>
                                    <dd className="mt-1">
                                        {setting?.phone ?? '-'}
                                    </dd>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-[#e2ece8] bg-[var(--surface-0)] p-4">
                            <div className="flex items-start gap-3">
                                <MailIcon className="mt-0.5 h-5 w-5 text-[var(--brand-1)]" />
                                <div>
                                    <dt className="font-semibold text-[var(--ink-1)]">
                                        Email Klinik
                                    </dt>
                                    <dd className="mt-1">
                                        {setting?.email ?? '-'}
                                    </dd>
                                </div>
                            </div>
                        </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap gap-3">
                        {whatsappLink ? (
                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-1)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-2)]"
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
                </article>
            </div>
        </section>
    );
}
