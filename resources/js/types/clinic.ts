export type DoctorSchedule = {
    id: number;
    doctor_id: number;
    day_of_week: string;
    start_time: string;
    end_time: string;
};

export type Doctor = {
    id: number;
    name: string;
    photo: string;
    specialization: string;
    education: string;
    experience_years: number;
    bio: string;
    schedules: DoctorSchedule[];
};

export type Service = {
    id: number;
    name: string;
    slug: string;
    description: string;
    icon: string;
};

export type Article = {
    id: number;
    title: string;
    slug: string;
    content?: string;
    excerpt?: string;
    featured_image: string;
    published_at: string;
};

export type Testimonial = {
    id: number;
    name: string;
    content: string;
    rating: number;
    created_at: string;
};

export type Setting = {
    id: number;
    clinic_name: string;
    address: string;
    phone: string;
    whatsapp: string;
    email: string;
    instagram_url: string | null;
    x_url: string | null;
    facebook_url: string | null;
    open_hours: string;
    google_maps_embed: string;
} | null;
