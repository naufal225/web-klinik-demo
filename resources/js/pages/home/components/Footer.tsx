import type { Service, Setting } from '@/types';
import {
    BrandCrossIcon,
    ClockIcon,
    FacebookIcon,
    InstagramIcon,
    MailIcon,
    MapPinIcon,
    PhoneIcon,
    XIcon,
} from './HomeIcons';

type FooterProps = {
    clinicName: string;
    services: Service[];
    setting: Setting;
};

const defaultServiceLabels = [
    'Pemeriksaan umum',
    'Konsultasi dokter',
    'Pemeriksaan anak',
    'Tindakan medis ringan',
    'Medical check up',
    'Farmasi klinik',
];

export function Footer({ clinicName, services, setting }: FooterProps) {
    const serviceLabels =
        services.length > 0
            ? services.slice(0, 6).map((service) => service.name)
            : defaultServiceLabels;
    const socialLinks = [
        {
            label: 'Instagram',
            href: setting?.instagram_url ?? null,
            Icon: InstagramIcon,
        },
        {
            label: 'X',
            href: setting?.x_url ?? null,
            Icon: XIcon,
        },
        {
            label: 'Facebook',
            href: setting?.facebook_url ?? null,
            Icon: FacebookIcon,
        },
    ];

    return (
        <footer className="border-t border-[#12232b] bg-[#0d1820] py-12 text-white">
            <div className="premium-container">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.05fr_0.8fr_0.8fr_1fr]">
                    <div className="max-w-sm">
                        <div className="flex items-center gap-3">
                            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand-1)] text-white shadow-lg shadow-[#0f766e30]">
                                <BrandCrossIcon className="h-5 w-5" />
                            </span>
                            <div>
                                <p className="text-lg font-extrabold tracking-[0.01em] text-white">
                                    {clinicName}
                                </p>
                                <p className="text-sm text-white/70">
                                    Klinik umum swasta dengan tampilan yang
                                    lebih profesional, rapi, dan meyakinkan.
                                </p>
                            </div>
                        </div>

                        <p className="mt-5 text-sm leading-relaxed text-white/75">
                            Website ini sekarang menonjolkan informasi layanan,
                            fasilitas, dokter, dan kontak klinik dengan struktur
                            yang lebih mudah dipindai calon pasien.
                        </p>
                    </div>

                    <div>
                        <p className="text-sm font-semibold tracking-[0.18em] text-[#77d4cb] uppercase">
                            Jenis layanan
                        </p>
                        <ul className="mt-4 space-y-3 text-sm text-white/75">
                            {serviceLabels.map((label) => (
                                <li key={label}>{label}</li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <p className="text-sm font-semibold tracking-[0.18em] text-[#77d4cb] uppercase">
                            Ikuti sosial media
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-white/75">
                            Ikuti update layanan, edukasi kesehatan, dan
                            informasi terbaru klinik melalui kanal sosial media.
                        </p>
                        <div className="mt-5 flex flex-wrap gap-3">
                            {socialLinks.map(({ label, href, Icon }) => (
                                <a
                                    key={label}
                                    href={href ?? '#'}
                                    target={href ? '_blank' : undefined}
                                    rel={href ? 'noreferrer' : undefined}
                                    aria-disabled={href === null}
                                    className={[
                                        'inline-flex h-11 w-11 items-center justify-center rounded-full border transition',
                                        href
                                            ? 'border-white/15 bg-white/5 text-white hover:-translate-y-0.5 hover:border-[#77d4cb] hover:text-[#77d4cb]'
                                            : 'cursor-default border-white/10 bg-white/5 text-white/35',
                                    ].join(' ')}
                                >
                                    <Icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="text-sm font-semibold tracking-[0.18em] text-[#77d4cb] uppercase">
                            Kontak klinik
                        </p>
                        <div className="mt-4 space-y-4 text-sm text-white/75">
                            <div className="flex items-start gap-3">
                                <PhoneIcon className="mt-0.5 h-5 w-5 text-[#77d4cb]" />
                                <span>{setting?.phone ?? '-'}</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <MapPinIcon className="mt-0.5 h-5 w-5 text-[#77d4cb]" />
                                <span>{setting?.address ?? '-'}</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <MailIcon className="mt-0.5 h-5 w-5 text-[#77d4cb]" />
                                <span>{setting?.email ?? '-'}</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <ClockIcon className="mt-0.5 h-5 w-5 text-[#77d4cb]" />
                                <span>{setting?.open_hours ?? '-'}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-5 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
                    <p>Copyright 2026 {clinicName}. Semua hak dilindungi.</p>
                    <p>
                        Website klinik yang lebih profesional untuk membangun
                        trust calon pasien.
                    </p>
                </div>

                <div className="mt-4 text-center text-xs text-white/40">
                    <p>Demo website oleh Naufal Web Studio | @naufalwebstudio</p>
                </div>
            </div>
        </footer>
    );
}
