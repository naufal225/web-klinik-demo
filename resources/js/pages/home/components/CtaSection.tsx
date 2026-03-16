import { WhatsAppIcon } from './HomeIcons';
import { homeMedia } from './homeMedia';

type CtaSectionProps = {
    whatsappUrl: string;
};

export function CtaSection({ whatsappUrl }: CtaSectionProps) {
    return (
        <section className="py-12 md:py-16">
            <div className="premium-container">
                <div className="grid overflow-hidden rounded-3xl border border-[#1f6d67] bg-gradient-to-br from-[#0f766e] to-[#115e59] text-white lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
                    <div className="px-6 py-10 md:px-10">
                        <p className="section-eyebrow text-xs font-semibold text-[#d5f4ed]">
                            Konsultasi Cepat
                        </p>
                        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight">
                            Butuh arahan medis sekarang? Tim klinik siap
                            membantu.
                        </h2>
                        <p className="mt-3 max-w-2xl text-sm text-[#d7ebe6] md:text-base">
                            Hubungi kami melalui WhatsApp untuk informasi
                            layanan, jadwal dokter, dan konsultasi awal.
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-[#d5f4ed]">
                            <span className="rounded-full border border-white/20 bg-white/8 px-3 py-2">
                                Respon lebih cepat
                            </span>
                            <span className="rounded-full border border-white/20 bg-white/8 px-3 py-2">
                                Informasi lebih jelas
                            </span>
                            <span className="rounded-full border border-white/20 bg-white/8 px-3 py-2">
                                Cocok untuk pasien baru
                            </span>
                        </div>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f766e] transition hover:bg-[#f4f9f7]"
                        >
                            <WhatsAppIcon className="h-5 w-5" />
                            Hubungi WhatsApp
                        </a>
                    </div>

                    <div className="border-t border-white/10 p-4 lg:border-t-0 lg:border-l">
                        <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/8 p-3 backdrop-blur">
                            <img
                                src={homeMedia.cta}
                                alt="Dokter sedang memberikan konsultasi awal kepada pasien"
                                className="h-full min-h-[280px] w-full rounded-[1.25rem] object-cover"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
