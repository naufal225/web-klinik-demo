import { Head } from '@inertiajs/react';
import { home as homeRoute } from '@/routes';
import type { Article, Doctor, Service, Setting, Testimonial } from '@/types';
import { ArticlesSection } from './home/components/ArticlesSection';
import { CtaSection } from './home/components/CtaSection';
import { DoctorScheduleSection } from './home/components/DoctorScheduleSection';
import { DoctorsSection } from './home/components/DoctorsSection';
import { FacilitiesSection } from './home/components/FacilitiesSection';
import { Footer } from './home/components/Footer';
import Header from './home/components/Header';
import { HeroSection } from './home/components/HeroSection';
import { WhatsAppIcon } from './home/components/HomeIcons';
import { LocationSection } from './home/components/LocationSection';
import { ServicesSection } from './home/components/ServicesSection';
import { TestimonialsSection } from './home/components/TestimonialsSection';

type HomePageProps = {
    services: Service[];
    doctors: Doctor[];
    articles: Article[];
    testimonials: Testimonial[];
    setting: Setting;
    clinicTodayDay: string;
};

const normalizePhoneNumber = (phone: string): string => {
    const digits = phone.replace(/\D/g, '');

    if (digits.startsWith('0')) {
        return `62${digits.slice(1)}`;
    }

    if (digits.startsWith('62')) {
        return digits;
    }

    return `62${digits}`;
};

export default function Home({
    services,
    doctors,
    articles,
    testimonials,
    setting,
    clinicTodayDay,
}: HomePageProps) {
    const whatsappNumber = normalizePhoneNumber(
        setting?.whatsapp ?? '081234567890',
    );
    const whatsappUrl = `https://wa.me/${whatsappNumber}`;
    const clinicName = setting?.clinic_name ?? 'Klinik Pratama Sehat Keluarga';
    const pageTitle = `${clinicName} | Klinik Keluarga`;
    const pageDescription =
        'Layanan kesehatan keluarga, fasilitas klinik, jadwal dokter, artikel kesehatan, dan konsultasi WhatsApp.';
    const canonicalUrl = homeRoute.url();
    const structuredData = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'MedicalClinic',
        name: clinicName,
        description: pageDescription,
        telephone: setting?.phone ?? undefined,
        email: setting?.email ?? undefined,
        address: setting?.address ?? undefined,
        url: canonicalUrl,
    });

    return (
        <>
            <Head title={pageTitle}>
                <meta name="description" content={pageDescription} />
                <meta
                    name="robots"
                    content="index,follow,max-image-preview:large"
                />
                <meta name="theme-color" content="#0f766e" />
                <meta
                    name="keywords"
                    content="klinik, fasilitas klinik, jadwal dokter, layanan kesehatan, artikel kesehatan, konsultasi whatsapp"
                />
                <meta property="og:type" content="website" />
                <meta property="og:locale" content="id_ID" />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDescription} />
                <meta property="og:url" content={canonicalUrl} />
                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:title" content={pageTitle} />
                <meta
                    property="twitter:description"
                    content={pageDescription}
                />
                <link rel="canonical" href={canonicalUrl} />
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link rel="dns-prefetch" href="https://fonts.bunny.net" />
                <link
                    rel="preload"
                    href="https://fonts.bunny.net/css?family=inter:400,500,600,700|playfair-display:600,700,800"
                    as="style"
                />
                <link
                    href="https://fonts.bunny.net/css?family=inter:400,500,600,700|playfair-display:600,700,800"
                    rel="stylesheet"
                />
                <script type="application/ld+json">{structuredData}</script>
            </Head>

            <div className="min-h-screen text-(--ink-1)">
                <div className="fixed top-0 z-[60] w-full bg-[#0d1820] py-2 text-center text-xs text-white/80 md:text-sm">
                    Ini adalah website demo &mdash; ingin website seperti ini untuk klinik Anda?{' '}
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-[#77d4cb] underline underline-offset-2 hover:text-white transition-colors"
                    >
                        Hubungi kami
                    </a>
                </div>

                <a
                    href="#main-content"
                    className="focus:z60 sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:rounded-md focus:bg-[var(--ink-1)] focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
                >
                    Lewati ke konten utama
                </a>

                <Header clinicName={clinicName} homeRoute={homeRoute} />

                <main id="main-content" className="mt-9 pb-24 md:pb-10">
                    <HeroSection />
                    <ServicesSection services={services} />
                    <FacilitiesSection />
                    <DoctorScheduleSection
                        doctors={doctors}
                        clinicTodayDay={clinicTodayDay}
                    />
                    <DoctorsSection doctors={doctors} />
                    <TestimonialsSection testimonials={testimonials} />
                    <ArticlesSection articles={articles} />
                    <CtaSection whatsappUrl={whatsappUrl} />
                    <LocationSection setting={setting} />
                </main>

                <Footer
                    clinicName={clinicName}
                    services={services}
                    setting={setting}
                />

                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Konsultasi WhatsApp"
                    className="fixed right-4 bottom-4 z-50 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand-1)] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0f766e33] transition hover:scale-105 md:right-6 md:bottom-6"
                >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span className="hidden sm:inline">Hubungi WhatsApp</span>
                </a>
            </div>
        </>
    );
}
