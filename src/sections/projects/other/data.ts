export interface OtherProject {
    id: string;
    title: string;
    description: string;
    stack: string;
    year: string;
    url: string;
    hidden?: boolean;
}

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
        url: 'https://github.com/krissh-codes/chrome-anything-bar',
        hidden: true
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
        url: 'https://infinite-loop-club.netlify.app/',
        hidden: true
    },
    {
        id: 'aubit-unofficial',
        title: 'AU-BIT Unofficial Website',
        description: 'The unofficial website for University College of Engineering, BIT Campus (Anna University, Trichy), built with React and scroll animations.',
        stack: 'React JS',
        year: '2020',
        url: 'https://aubit.netlify.app/',
        hidden: true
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
        url: 'https://github.com/VarthanV/LeetCode-Time-Tracker',
        hidden: true
    },
    {
        id: 'zosime-tech',
        title: 'Zosime Tech - Home Page',
        description: 'The official landing page for Zosime Tech showcasing web development service tiers, pricing plans, and client inquiry flows.',
        stack: 'HTML · SCSS',
        year: '2020',
        url: 'https://zosimetech.tk/',
        hidden: true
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
