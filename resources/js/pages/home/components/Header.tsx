import { useEffect, useState } from 'react';
import { BrandCrossIcon, CloseIcon, MenuIcon } from './HomeIcons';

type HeaderProps = {
    clinicName: string;
    homeRoute: {
        url: () => string;
    };
};

const navLinks = [
    { name: 'Beranda', href: '#home' },
    { name: 'Layanan', href: '#services' },
    { name: 'Fasilitas', href: '#facilities' },
    { name: 'Jadwal Dokter', href: '#schedules' },
    { name: 'Dokter', href: '#doctors' },
    { name: 'Artikel', href: '#articles' },
    { name: 'Kontak', href: '#contact' },
];

const Header = ({ clinicName, homeRoute }: HeaderProps) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const syncHeaderState = () => {
            setIsScrolled(window.scrollY > 28);
        };

        syncHeaderState();
        window.addEventListener('scroll', syncHeaderState, { passive: true });

        return () => {
            window.removeEventListener('scroll', syncHeaderState);
        };
    }, []);

    const isSolid = isScrolled || isMobileMenuOpen;

    return (
        <header
            className={[
                'fixed inset-x-0 top-9 z-50 transition-all duration-300',
                isSolid
                    ? 'border-b border-[#dbe8e4] bg-white/95 shadow-[0_16px_36px_-30px_rgba(18,32,40,0.5)] backdrop-blur-xl'
                    : 'border-b border-white/10 bg-transparent',
            ].join(' ')}
        >
            <div className="premium-container flex h-20 items-center justify-between">
                <a
                    href={homeRoute.url()}
                    className="group inline-flex items-center gap-3"
                >
                    <span
                        className={[
                            'inline-flex h-10 w-10 items-center justify-center rounded-xl transition',
                            isSolid
                                ? 'border border-[#cfe3de] bg-[var(--surface-2)] text-[var(--brand-1)]'
                                : 'border border-white/20 bg-white/10 text-white backdrop-blur',
                        ].join(' ')}
                    >
                        <BrandCrossIcon className="h-4 w-4" />
                    </span>
                    <span
                        className={[
                            'text-sm font-extrabold tracking-[0.02em] transition md:text-base',
                            isSolid
                                ? 'text-[var(--ink-1)] group-hover:text-[var(--brand-1)]'
                                : 'text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] group-hover:text-white/85',
                        ].join(' ')}
                    >
                        {clinicName}
                    </span>
                </a>

                <nav className="hidden items-center gap-7 md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={[
                                'nav-link-underline inline-flex items-center text-sm font-medium transition',
                                isSolid
                                    ? 'text-[var(--ink-2)] hover:text-[var(--brand-1)]'
                                    : 'text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] hover:text-white',
                            ].join(' ')}
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                <a
                    href="#contact"
                    className="hidden items-center rounded-full bg-[var(--brand-1)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--brand-2)] lg:inline-flex"
                >
                    Buat Janji
                </a>

                <button
                    type="button"
                    className={[
                        'inline-flex h-10 w-10 items-center justify-center rounded-xl border transition md:hidden',
                        isSolid
                            ? 'border-[#d4e6e1] text-[var(--ink-2)]'
                            : 'border-white/20 bg-white/10 text-white backdrop-blur',
                    ].join(' ')}
                    onClick={() => setIsMobileMenuOpen((value) => !value)}
                    aria-label={isMobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                >
                    {isMobileMenuOpen ? (
                        <CloseIcon className="h-5 w-5" />
                    ) : (
                        <MenuIcon className="h-5 w-5" />
                    )}
                </button>
            </div>

            {isMobileMenuOpen ? (
                <div className="border-t border-[var(--line-soft)] bg-white md:hidden">
                    <div className="premium-container space-y-1 py-3">
                        <a
                            href="#contact"
                            className="mb-2 block w-full rounded-xl bg-[var(--brand-1)] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[var(--brand-2)]"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Buat Janji
                        </a>
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="block rounded-lg px-3 py-2 text-sm font-medium text-[var(--ink-2)] hover:bg-[var(--surface-2)] hover:text-[var(--brand-1)]"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </div>
            ) : null}
        </header>
    );
};

export default Header;
