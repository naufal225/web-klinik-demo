type Facility = {
    title: string;
    description: string;
    type: 'Utama' | 'Tambahan';
};

const facilities: Facility[] = [
    {
        title: 'Ruang pendaftaran / administrasi',
        description:
            'Area registrasi yang jelas membantu pasien baru maupun pasien lama menjalani proses kunjungan dengan lebih cepat dan tertib.',
        type: 'Utama',
    },
    {
        title: 'Ruang tunggu nyaman dengan AC dan WiFi',
        description:
            'Pasien dan keluarga menunggu dengan suasana yang lebih tenang, sejuk, dan tetap nyaman selama proses antrean.',
        type: 'Utama',
    },
    {
        title: 'Ruang konsultasi dokter',
        description:
            'Area konsultasi disiapkan agar komunikasi dokter dan pasien tetap fokus, privat, dan mudah dipahami.',
        type: 'Utama',
    },
    {
        title: 'Ruang tindakan medis',
        description:
            'Digunakan untuk tindakan medis ringan dan observasi awal dengan alur yang lebih rapi dan profesional.',
        type: 'Utama',
    },
    {
        title: 'Farmasi / apotek',
        description:
            'Pasien dapat memperoleh obat dan informasi penggunaan dasar dalam satu alur kunjungan yang lebih praktis.',
        type: 'Utama',
    },
    {
        title: 'Toilet bersih',
        description:
            'Kebersihan area umum tetap dijaga karena detail fasilitas seperti ini sangat memengaruhi rasa aman pasien.',
        type: 'Utama',
    },
    {
        title: 'Ruang laktasi',
        description:
            'Fasilitas tambahan untuk ibu menyusui agar kunjungan tetap nyaman bagi pasien yang datang bersama bayi.',
        type: 'Tambahan',
    },
    {
        title: 'Mushola',
        description:
            'Memberi kenyamanan lebih bagi pasien dan keluarga yang membutuhkan ruang ibadah saat berada di klinik.',
        type: 'Tambahan',
    },
    {
        title: 'Area parkir',
        description:
            'Akses parkir yang lebih mudah membantu pengalaman kunjungan terasa lebih tertata sejak pasien tiba.',
        type: 'Tambahan',
    },
    {
        title: 'Laboratorium dasar',
        description:
            'Pada klinik tertentu, fasilitas ini mendukung pemeriksaan penunjang dasar agar proses evaluasi lebih efisien.',
        type: 'Tambahan',
    },
    {
        title: 'EKG atau pemeriksaan dokter gigi',
        description:
            'Pelayanan tambahan dapat tersedia sesuai jam operasional dan ketersediaan tenaga medis yang bertugas.',
        type: 'Tambahan',
    },
];

const coreFacilityLabels = facilities
    .filter((facility) => facility.type === 'Utama')
    .slice(0, 3)
    .map((facility) => facility.title);

const supportingFacilityLabels = facilities
    .filter((facility) => facility.type === 'Tambahan')
    .slice(0, 3)
    .map((facility) => facility.title);

export function FacilitiesSection() {
    return (
        <section id="facilities" className="py-12 md:py-16">
            <div className="premium-container">
                <div className="mb-8 grid gap-5 rounded-[2rem] border border-[#dbe8e4] bg-white p-6 shadow-[0_16px_42px_-30px_rgba(17,64,70,0.35)] lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
                    <div className="max-w-2xl">
                        <p className="section-eyebrow text-xs font-semibold text-[var(--brand-1)]">
                            Fasilitas Klinik
                        </p>
                        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink-1)]">
                            Lingkungan klinik yang nyaman, lengkap, dan lebih
                            mudah dipercaya
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-2)] md:text-base">
                            Selain layanan medis, pasien juga menilai kualitas
                            fasilitas saat memutuskan akan berkunjung. Karena
                            itu, fasilitas yang terlihat rapi dan jelas ikut
                            memperkuat kesan profesional klinik.
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-[1.5rem] border border-[#dbe8e4] bg-[var(--surface-2)] p-5">
                            <p className="text-xs font-semibold tracking-[0.18em] text-[var(--brand-1)] uppercase">
                                Fasilitas inti
                            </p>
                            <ul className="mt-4 space-y-3 text-sm text-[var(--ink-2)]">
                                {coreFacilityLabels.map((label) => (
                                    <li
                                        key={label}
                                        className="flex items-start gap-3"
                                    >
                                        <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-[var(--brand-1)]" />
                                        <span>{label}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="rounded-[1.5rem] border border-[#eadfce] bg-[#fbf5ed] p-5">
                            <p className="text-xs font-semibold tracking-[0.18em] text-[var(--warm-accent)] uppercase">
                                Pendukung pasien
                            </p>
                            <ul className="mt-4 space-y-3 text-sm text-[var(--ink-2)]">
                                {supportingFacilityLabels.map((label) => (
                                    <li
                                        key={label}
                                        className="flex items-start gap-3"
                                    >
                                        <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-[var(--warm-accent)]" />
                                        <span>{label}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {facilities.map((facility, index) => (
                        <article
                            key={facility.title}
                            className="rounded-3xl border border-[#dbe8e4] bg-white p-6 shadow-[0_12px_34px_-26px_rgba(17,64,70,0.28)] transition hover:-translate-y-1 hover:shadow-[0_22px_42px_-30px_rgba(17,64,70,0.35)]"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface-2)] text-sm font-bold text-[var(--brand-1)]">
                                    {(index + 1).toString().padStart(2, '0')}
                                </span>
                                <span
                                    className={[
                                        'rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase',
                                        facility.type === 'Utama'
                                            ? 'bg-[var(--surface-2)] text-[var(--brand-1)]'
                                            : 'bg-[#fbf5ed] text-[var(--warm-accent)]',
                                    ].join(' ')}
                                >
                                    {facility.type}
                                </span>
                            </div>

                            <h3 className="mt-4 text-lg font-semibold text-[var(--ink-1)]">
                                {facility.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                                {facility.description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
