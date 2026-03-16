import type { ClassValue } from 'clsx';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function resolveMediaUrl(
    path: string | null | undefined,
    fallback: string,
): string {
    if (!path) {
        return fallback;
    }

    if (/^(?:https?:)?\/\//.test(path) || path.startsWith('data:')) {
        return path;
    }

    return path.startsWith('/') ? path : `/${path}`;
}
