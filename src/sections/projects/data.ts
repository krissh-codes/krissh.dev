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

export interface OtherProject {
    id: string;
    title: string;
    description: string;
    stack: string;
    year: string;
    url: string;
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

export const OTHER_PROJECTS: OtherProject[] = [
    {
        id: 'a-design-co',
        title: 'a design co.',
        description:
            'Official portfolio website for a design co., a Chennai-based architecture and interior design studio recognized in Architectural Digest India’s AD100, featuring project galleries, press coverage, and studio details.',
        stack: 'React · TanStack Router',
        year: '2026',
        url: 'https://adesignco.in/'
    },
    {
        id: 'chrome-anything-bar',
        title: 'Chrome Anything Bar',
        description: 'A Raycast-inspired Chrome extension built with React, TypeScript, and Manifest V3 for quick command-bar navigation and browser actions.',
        stack: 'Chrome Extension · TypeScript',
        year: '2025',
        url: 'https://github.com/krissh-codes/chrome-anything-bar'
    },
    {
        id: 'minimal-clock-screensaver',
        title: 'Minimal Clock Screensaver',
        description: 'A distraction-free minimal web clock app designed to serve as a clean desktop screensaver with date display and customizable color themes.',
        stack: 'Web App · CSS',
        year: '2025',
        url: 'https://clock.krissh.dev'
    },
    {
        id: 'zen-themes',
        title: 'Zen Browser Themes',
        description: 'A modular collection of custom CSS mods for the Zen Browser customizing the URL bar, tab bar, tab groups, workspace icons, media controls, and DevTools.',
        stack: 'Zen Browser · CSS',
        year: '2025',
        url: 'https://github.com/krissh-codes/zen-themes'
    },
    {
        id: 'collegemate',
        title: 'Collegemate',
        description: 'A MERN stack Progressive Web App (PWA) built for students and teaching faculties to easily share materials, homework, assignments, and notes.',
        stack: 'React · Express · MongoDB',
        year: '2021',
        url: 'https://collegemate.herokuapp.com/'
    },
    {
        id: 'infinite-loop-club',
        title: 'Infinite Loop Club',
        description:
            'The official website of the Infinite Loop Club of Anna University, Trichy, featuring member registration with online IDs, post sharing, and an online polling system.',
        stack: 'React · Express · MongoDB',
        year: '2021',
        url: 'https://infinite-loop-club.netlify.app/'
    },
    {
        id: 'babel-express-template',
        title: 'Babel Express Template',
        description:
            'A scalable Node.js and Express backend boilerplate using the MVC pattern, pre-configured with Babel, Swagger UI, Winston & Morgan logging, ESLint, Prettier, Jest, and Husky.',
        stack: 'Node.js · Express · Swagger',
        year: '2020',
        url: 'https://github.com/krissh-codes/babel-express-template'
    },
    {
        id: 'aubit-unofficial',
        title: 'AU-BIT Unofficial Website',
        description: 'The unofficial website for University College of Engineering, BIT Campus (Anna University, Trichy), built with React and scroll animations.',
        stack: 'React JS',
        year: '2020',
        url: 'https://aubit.netlify.app/'
    },
    {
        id: 'class-scheduler',
        title: 'class-scheduler',
        description: 'A zero-dependency TypeScript npm package for managing and querying college class timetables and schedules.',
        stack: 'NPM · Zero Dependency',
        year: '2020',
        url: 'https://www.npmjs.com/package/class-scheduler'
    },
    {
        id: 'leetcode-time-tracker',
        title: 'LeetCode Time Tracker',
        description: 'A browser extension that automatically tracks the number of LeetCode problems solved along with the time taken to solve each problem.',
        stack: 'Chrome Extension · SCSS',
        year: '2020',
        url: 'https://github.com/VarthanV/LeetCode-Time-Tracker'
    },
    {
        id: 'zosime-tech',
        title: 'Zosime Tech - Home Page',
        description: 'The official landing page for Zosime Tech showcasing web development service tiers, pricing plans, and client inquiry flows.',
        stack: 'HTML · SCSS',
        year: '2020',
        url: 'https://zosimetech.tk/'
    },
    {
        id: 'trident',
        title: 'Trident',
        description:
            'A lightweight Java Swing text editor featuring syntax coloring, line numbers, find & replace, auto-save, multi-theme support, and integrated C/C++/Java/Python compilation.',
        stack: 'Java · Swing',
        year: '2019',
        url: 'https://github.com/krissh-codes/trident'
    },
    {
        id: 'ya-image-converter',
        title: 'YA Image Converter',
        description: 'Yet Another Image Converter, a Java Swing desktop utility that converts RGB color images into grayscale and black-and-white outputs.',
        stack: 'Java · Swing',
        year: '2019',
        url: 'https://github.com/krissh-codes/ya-image-converter'
    },
    {
        id: 'meow-meow-cat',
        title: 'Meow Meow Cat',
        description: 'A simple Android application built with Java featuring a minimal tap-to-play interface that plays varied meow sound effects.',
        stack: 'Java · Android',
        year: '2019',
        url: 'https://github.com/krissh-codes/meow-meow-cat'
    },
    {
        id: 'asus-z00vd-toolkit',
        title: 'ASUS Z00VD ADB Toolkit',
        description: 'A Windows BatchScript CLI toolkit designed to simplify ADB and fastboot operations, bootloader unlocking, TWRP flashing, and rooting for the ASUS Z00VD.',
        stack: 'BatchScript · CLI',
        year: '2018',
        url: 'https://github.com/krissh-codes/Asus-Z00VD-Toolkit'
    }
];
