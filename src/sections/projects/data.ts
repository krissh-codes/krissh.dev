// TODO: Replace dummy project entries with real project data, screenshots, and links.

export interface FeaturedProject {
    id: string;
    title: string;
    description: string;
    highlights: [string, string, string, string];
    repoUrl: string;
    liveUrl?: string;
    image?: string;
    previewKind: 'metrics' | 'pipeline' | 'canvas' | 'terminal';
}

export interface OtherProject {
    id: string;
    title: string;
    stack: string;
    year: string;
    url: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
    {
        id: 'pulse-telemetry',
        title: 'Pulse Telemetry Engine',
        description:
            'High-throughput event ingestion pipeline and real-time observability dashboard built to aggregate distributed service traces with sub-second query latency.',
        highlights: ['TypeScript & Node.js', 'Apache Kafka', 'PostgreSQL', 'React & Recharts'],
        repoUrl: 'https://github.com/krissh-codes',
        liveUrl: 'https://krissh.dev',
        previewKind: 'metrics'
    },
    {
        id: 'schema-forge',
        title: 'SchemaForge Studio',
        description:
            'Interactive database modeling tool that converts visual entity-relationship graphs into normalized, migration-ready SQL schemas and TypeScript contracts.',
        highlights: ['React & TypeScript', 'Canvas / SVG Graph', 'AST Codegen', 'Docker'],
        repoUrl: 'https://github.com/krissh-codes',
        liveUrl: 'https://krissh.dev',
        previewKind: 'canvas'
    },
    {
        id: 'queue-watch',
        title: 'QueueWatch Worker',
        description:
            'Resilient background job orchestrator with dead-letter inspection, exponential backoff policies, and live worker saturation metrics across cluster nodes.',
        highlights: ['Spring Boot (Java)', 'RabbitMQ', 'Redis Cache', 'RESTful API'],
        repoUrl: 'https://github.com/krissh-codes',
        previewKind: 'pipeline'
    },
    {
        id: 'edge-cli',
        title: 'EdgeDeploy CLI',
        description:
            'Zero-config developer CLI for validating build artifacts, generating edge redirect manifests, and running pre-flight bundle budgets before production deploys.',
        highlights: ['Node.js CLI', 'TypeScript', 'Vite Plugins', 'CI/CD Automation'],
        repoUrl: 'https://github.com/krissh-codes',
        liveUrl: 'https://krissh.dev',
        previewKind: 'terminal'
    }
];

export const OTHER_PROJECTS: OtherProject[] = [
    { id: 'op-1', title: 'CommitLens Git Analyzer', stack: 'TypeScript · Node.js', year: '2026', url: 'https://github.com/krissh-codes' },
    { id: 'op-2', title: 'RateGuard Token Bucket', stack: 'Redis · NestJS', year: '2026', url: 'https://github.com/krissh-codes' },
    { id: 'op-3', title: 'FlameDiff Heap Inspector', stack: 'Java · WebAssembly', year: '2025', url: 'https://github.com/krissh-codes' },
    { id: 'op-4', title: 'CronMesh Scheduler', stack: 'PostgreSQL · Express', year: '2025', url: 'https://github.com/krissh-codes' },
    { id: 'op-5', title: 'DesignToken Sync', stack: 'Figma API · Sass', year: '2025', url: 'https://github.com/krissh-codes' },
    { id: 'op-6', title: 'StreamZip Bulk Exporter', stack: 'Node.js Streams · S3', year: '2024', url: 'https://github.com/krissh-codes' },
    { id: 'op-7', title: 'RelayHook Webhook Proxy', stack: 'TypeScript · Docker', year: '2024', url: 'https://github.com/krissh-codes' },
    { id: 'op-8', title: 'QueryPlan Explainer', stack: 'PostgreSQL · React', year: '2024', url: 'https://github.com/krissh-codes' },
    { id: 'op-9', title: 'EnvVault Secret Linter', stack: 'Node.js · CLI', year: '2023', url: 'https://github.com/krissh-codes' },
    { id: 'op-10', title: 'PixelGrid Layout Kit', stack: 'CSS Grid · Sass', year: '2023', url: 'https://github.com/krissh-codes' }
];
