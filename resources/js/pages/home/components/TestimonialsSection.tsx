import { motion } from 'framer-motion';
import { useState } from 'react';
import type { Testimonial } from '@/types';
import { homeMedia } from './homeMedia';

function PatientAvatar({ name }: { name: string }) {
    const [imgError, setImgError] = useState(false);
    const initials = name
        .split(' ')
        .slice(0, 2)
        .map((word) => word[0]?.toUpperCase() ?? '')
        .join('');

    if (imgError) {
        return (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand-1)] text-xs font-bold text-white">
                {initials}
            </div>
        );
    }

    return (
        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[var(--surface-2)]">
            <img
                src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`}
                alt={name}
                className="h-full w-full object-cover"
                onError={() => setImgError(true)}
            />
        </div>
    );
}

type TestimonialsSectionProps = {
    testimonials: Testimonial[];
};

const normalizeRating = (rating: number): number => {
    if (!Number.isFinite(rating)) {
        return 0;
    }

    return Math.max(0, Math.min(5, rating));
};

const getStarFillLevels = (rating: number): number[] =>
    Array.from({ length: 5 }, (_, index) =>
        Math.max(0, Math.min(1, normalizeRating(rating) - index)),
    );

function Star({ fillLevel }: { fillLevel: number }) {
    return (
        <span className="relative inline-flex h-4 w-4">
            <svg
                className="absolute inset-0 h-4 w-4 text-slate-300"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden
            >
                <path d="M10 1.5l2.62 5.32 5.87.85-4.24 4.13 1 5.83L10 14.9l-5.25 2.73 1-5.83L1.5 7.67l5.88-.85L10 1.5z" />
            </svg>
            <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${Math.round(fillLevel * 100)}%` }}
            >
                <svg
                    className="h-4 w-4 text-amber-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden
                >
                    <path d="M10 1.5l2.62 5.32 5.87.85-4.24 4.13 1 5.83L10 14.9l-5.25 2.73 1-5.83L1.5 7.67l5.88-.85L10 1.5z" />
                </svg>
            </span>
        </span>
    );
}

export function TestimonialsSection({
    testimonials,
}: TestimonialsSectionProps) {
    if (testimonials.length === 0) return null;

    const averageRating = testimonials.length
        ? testimonials.reduce(
              (total, testimonial) =>
                  total + normalizeRating(testimonial.rating),
              0,
          ) / testimonials.length
        : 0;

    const averageStarFill = getStarFillLevels(averageRating);

    return (
        <section className="py-12 md:py-16">
            <div className="premium-container">
                <div className="mb-8 grid gap-5 lg:grid-cols-[1fr_0.92fr] lg:items-center">
                    <div>
                        <p className="section-eyebrow text-xs font-semibold text-[var(--brand-1)]">
                            Testimoni
                        </p>
                        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink-1)]">
                            Pengalaman pasien bersama klinik
                        </h2>
                        <div className="mt-3 flex items-center gap-2 text-sm text-[var(--ink-2)]">
                            <div className="flex items-center gap-1">
                                {averageStarFill.map((fillLevel, index) => (
                                    <Star
                                        key={`avg-${index}`}
                                        fillLevel={fillLevel}
                                    />
                                ))}
                            </div>
                            <span className="font-semibold text-[var(--ink-1)]">
                                {averageRating.toFixed(1)} / 5
                            </span>
                            <span>dari {testimonials.length} testimoni</span>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-[1.8rem] border border-[#dbe8e4] bg-white p-3 shadow-[0_16px_38px_-28px_rgba(17,64,70,0.4)]">
                        <img
                            src={homeMedia.testimonials}
                            alt="Dokter mendampingi pasien dengan penjelasan yang hangat"
                            className="h-[240px] w-full rounded-[1.25rem] object-cover"
                            loading="lazy"
                            decoding="async"
                        />
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {testimonials.map((testimonial, index) => (
                        <motion.article
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            key={testimonial.id}
                            className="rounded-3xl border border-[#dbe8e4] bg-[var(--surface-1)] p-6 shadow-[0_12px_28px_-26px_rgba(17,64,70,0.5)] flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center gap-1">
                                    {getStarFillLevels(testimonial.rating).map(
                                        (fillLevel, idx) => (
                                            <Star
                                                key={`${testimonial.id}-star-${idx}`}
                                                fillLevel={fillLevel}
                                            />
                                        ),
                                    )}
                                </div>
                                <p className="mt-4 text-base italic leading-relaxed text-[var(--ink-2)]">
                                    &quot;{testimonial.content}&quot;
                                </p>
                            </div>
                            <div className="mt-6 flex items-center gap-3 border-t border-[#dbe8e4] pt-4">
                                <PatientAvatar name={testimonial.name} />
                                <div>
                                    <p className="font-heading text-sm font-bold text-[var(--ink-1)]">
                                        {testimonial.name}
                                    </p>
                                    <p className="text-xs text-[var(--brand-1)] font-semibold mt-0.5">Pasien Klinik</p>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
