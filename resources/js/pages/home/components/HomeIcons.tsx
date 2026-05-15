type IconProps = {
    className?: string;
};

export function BrandCrossIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <rect
                x="9"
                y="3"
                width="6"
                height="18"
                rx="2"
                fill="currentColor"
            />
            <rect
                x="3"
                y="9"
                width="18"
                height="6"
                rx="2"
                fill="currentColor"
            />
        </svg>
    );
}

export function WhatsAppIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M20.52 3.48A11.88 11.88 0 0 0 12.04 0C5.55 0 .26 5.25.26 11.73c0 2.07.54 4.09 1.57 5.87L0 24l6.57-1.72a11.7 11.7 0 0 0 5.47 1.39h.01c6.48 0 11.75-5.26 11.75-11.74 0-3.14-1.23-6.09-3.48-8.45Z"
                fill="currentColor"
            />
            <path
                d="M17.24 14.5c-.28-.14-1.67-.82-1.93-.91-.26-.1-.45-.14-.64.14-.18.28-.73.91-.89 1.1-.16.18-.33.21-.61.07-.28-.14-1.17-.43-2.24-1.38-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.33.42-.49.14-.16.18-.28.28-.47.1-.18.05-.35-.02-.49-.07-.14-.64-1.54-.87-2.11-.23-.54-.47-.47-.64-.48l-.54-.01c-.18 0-.47.07-.71.35-.24.28-.93.91-.93 2.22 0 1.31.95 2.58 1.09 2.76.14.18 1.86 2.84 4.51 3.98.63.27 1.12.43 1.5.55.63.2 1.2.17 1.65.1.5-.07 1.67-.68 1.91-1.34.23-.66.23-1.23.16-1.34-.07-.12-.26-.19-.54-.33Z"
                fill="#fff"
            />
        </svg>
    );
}

export function PhoneIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.03-.24 11.44 11.44 0 0 0 3.59.57 1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1C10.63 22.01 1.99 13.37 1.99 3a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.44 11.44 0 0 0 .57 3.59 1 1 0 0 1-.24 1.03l-2.2 2.17Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function MailIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M4 6.5h16a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 20 17.5H4A1.5 1.5 0 0 1 2.5 16V8A1.5 1.5 0 0 1 4 6.5Z"
                stroke="currentColor"
                strokeWidth="1.8"
            />
            <path
                d="m3.5 8 7.32 5.49a2 2 0 0 0 2.36 0L20.5 8"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function MapPinIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M12 21s6-5.58 6-11a6 6 0 1 0-12 0c0 5.42 6 11 6 11Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <circle
                cx="12"
                cy="10"
                r="2.4"
                stroke="currentColor"
                strokeWidth="1.8"
            />
        </svg>
    );
}

export function ClockIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <circle
                cx="12"
                cy="12"
                r="8.5"
                stroke="currentColor"
                strokeWidth="1.8"
            />
            <path
                d="M12 7.7v4.8l3.2 1.8"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function CalendarDaysIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <rect
                x="3.5"
                y="5"
                width="17"
                height="15.5"
                rx="3"
                stroke="currentColor"
                strokeWidth="1.8"
            />
            <path
                d="M7.5 3.5v3M16.5 3.5v3M3.5 9.5h17"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
            />
            <path
                d="M8 13h2.5M13.5 13H16M8 17h2.5M13.5 17H16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function ChevronDownIcon({ className = 'h-4 w-4' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="m6.5 9.5 5.5 5 5.5-5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function ArrowUpRightIcon({ className = 'h-4 w-4' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M7 17 17 7M9.5 7H17v7.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function ShieldCheckIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M12 3.5 5.5 6v5.6c0 4.24 2.8 8.16 6.5 9.4 3.7-1.24 6.5-5.16 6.5-9.4V6L12 3.5Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
            />
            <path
                d="m9.3 12 1.8 1.8 3.6-3.8"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function MenuIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function CloseIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function InstagramIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <rect
                x="4"
                y="4"
                width="16"
                height="16"
                rx="4.5"
                stroke="currentColor"
                strokeWidth="1.8"
            />
            <circle
                cx="12"
                cy="12"
                r="3.2"
                stroke="currentColor"
                strokeWidth="1.8"
            />
            <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
        </svg>
    );
}

export function XIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M5.5 4.5 18.5 19.5M18.5 4.5 5.5 19.5"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function FacebookIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M13.2 20v-6.2h2.5l.4-2.9h-2.9V9.1c0-.84.28-1.41 1.46-1.41H16V5.12c-.55-.08-1.1-.12-1.66-.12-2.46 0-4.04 1.5-4.04 4.24v1.66H8v2.9h2.3V20h2.9Z"
                fill="currentColor"
            />
        </svg>
    );
}

export function ActivityIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M3 12h3.5l2.5-7 4 14 2.5-7H21"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function HeartIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function MessageSquareIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function StethoscopeIcon({ className = 'h-5 w-5' }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <circle cx="9" cy="17.5" r="2.5" stroke="currentColor" strokeWidth="1.8" />
            <path
                d="M9 15V9"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
            />
            <path
                d="M9 9C9 5.5 15 5.5 15 9v2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <circle cx="15" cy="11.5" r="1.5" stroke="currentColor" strokeWidth="1.8" />
        </svg>
    );
}
