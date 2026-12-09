export interface FeaturedProject {
    id: string;
    title: string;
    status?: string;
    description: string;
    highlights: [string, string, string, string];
    repoUrl?: string;
    liveUrl?: string;
    image?: string;
    imageOrientation?: 'landscape' | 'portrait';
    previewKind?: 'metrics' | 'pipeline' | 'canvas' | 'terminal';
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
    {
        id: 'gutbook',
        title: 'GutBook',
        status: 'In Development',
        description:
            'An offline-first Flutter food and gut diary app for Android. Log meals, portions, post-meal feelings, and daily water intake locally, review history, and export clean A4 PDF reports for doctor visits.',
        highlights: ['Flutter · Local SQLite', 'Meals, Water & Feelings', 'Doctor A4 PDF Export', 'JSON Backup & Reminders'],
        repoUrl: 'https://github.com/krissh-codes/gutbook',
        image: '/images/projects/gutbook.webp',
        imageOrientation: 'landscape'
    },
    {
        id: 'lock-my-slot',
        title: 'Lock My Slot',
        status: 'In Development',
        description:
            'A cross-platform Flutter and NestJS app for group-based shared resource and time-slot booking. Create or join groups via invite codes, browse resource rules, quick-book slots, and track maintenance.',
        highlights: ['Flutter · NestJS API', 'Riverpod · Material 3', 'Group Invites & Quick Book', 'Slot Matrix & Offline Cache'],
        repoUrl: 'https://github.com/lockmyslot/client',
        image: '/images/projects/lock-my-slot.webp',
        imageOrientation: 'landscape'
    },
    {
        id: 'rp-iron-clad',
        title: 'RP Iron Clad',
        status: 'In Development',
        description:
            'A specialized gym management console built exclusively for a single client to manage members, memberships, plans, staff, income & expenses, and diet & workout tracking.',
        highlights: ['Bespoke Single-Client Console', 'Revenue & Expense Analytics', 'Members, Plans & Staff', 'Diet & Workout Management'],
        image: '/images/projects/rp-iron-clad.webp',
        imageOrientation: 'landscape'
    },
    {
        id: 'the-secret-store',
        title: 'The Secret Store',
        description:
            'A platform to share and synchronize project configuration environment variables with your team without sending emails back and forth, using simple commands inspired by Git.',
        highlights: ['Nx Monorepo · NestJS', 'React JS & CLI', 'AES-256 Encryption', 'Google OAuth & RBAC'],
        repoUrl: 'https://github.com/the-secret-store/monorepo',
        image: '/images/projects/the-secret-store.png',
        imageOrientation: 'landscape'
    },
    {
        id: '7days-50projects',
        title: '7 Days 50 Projects',
        description:
            'A fun challenge to build a collection of 50 mini web projects within 7 days, inspired by Brad Traversy and Florin Pop’s 50 Projects 50 Days. Completed 20 projects and contributed to 5+ others.',
        highlights: ['Next.js · TypeScript', 'styled-components', '20+ Projects Built', 'Theme Clock & Movie App'],
        repoUrl: 'https://github.com/benxene/7days-50projects',
        liveUrl: 'https://7days50projects.vercel.app/',
        image: '/images/projects/7days50projects.webp',
        imageOrientation: 'landscape'
    }
];
