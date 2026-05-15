import { resolveMediaUrl } from '@/lib/utils';
import { show as showArticleRoute } from '@/routes/articles';
import type { Article } from '@/types';
import { ArrowUpRightIcon } from './HomeIcons';
import { homeMedia } from './homeMedia';

type ArticlesSectionProps = {
    articles: Article[];
};

const excerpt = (value: string): string => {
    if (value.length <= 120) {
        return value;
    }

    return `${value.slice(0, 120)}...`;
};

const formatDate = (value: string): string =>
    new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    }).format(new Date(value));

export function ArticlesSection({ articles }: ArticlesSectionProps) {
    const articleFallbackImage = homeMedia.articleFallback;

    return (
        <section id="articles" className="py-12 md:py-16">
            <div className="premium-container">
                <div className="mb-8">
                    <p className="section-eyebrow text-xs font-semibold text-[var(--brand-1)]">
                        Artikel Kesehatan
                    </p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink-1)]">
                        Edukasi medis yang relevan untuk keluarga
                    </h2>
                </div>

                {articles.length === 0 ? (
                    <article className="rounded-3xl border border-dashed border-[#d0dfdb] bg-white px-6 py-12 text-center shadow-[0_12px_30px_-28px_rgba(17,64,70,0.35)]">
                        <p className="text-base font-semibold text-[var(--ink-1)]">
                            Belum ada artikel tersedia
                        </p>
                        <p className="mt-2 text-sm text-[var(--ink-2)]">
                            Artikel kesehatan akan segera hadir.
                        </p>
                    </article>
                ) : null}

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {articles.map((article) => (
                        <article
                            key={article.id}
                            className="group rounded-3xl border border-[#dbe8e4] bg-white p-6 shadow-[0_12px_30px_-25px_rgba(17,64,70,0.45)] transition hover:-translate-y-1"
                        >
                            <div className="overflow-hidden rounded-2xl border border-[#e2ece8] bg-[linear-gradient(135deg,#ecf7f4_0%,#f7efe2_100%)]">
                                <img
                                    src={resolveMediaUrl(
                                        article.featured_image,
                                        articleFallbackImage,
                                    )}
                                    alt={article.title}
                                    className="h-44 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                                    loading="lazy"
                                    decoding="async"
                                    onError={(event) => {
                                        event.currentTarget.onerror = null;
                                        event.currentTarget.src =
                                            articleFallbackImage;
                                    }}
                                />
                            </div>
                            <p className="mt-4 text-xs font-medium text-[var(--ink-2)]">
                                {formatDate(article.published_at)}
                            </p>
                            <h3 className="mt-2 text-lg leading-snug font-semibold text-[var(--ink-1)]">
                                {article.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                                {article.excerpt ??
                                    excerpt(article.content ?? '')}
                            </p>
                            <a
                                href={showArticleRoute.url(article.id)}
                                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-1)]"
                            >
                                Baca Artikel
                                <ArrowUpRightIcon className="h-4 w-4" />
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
