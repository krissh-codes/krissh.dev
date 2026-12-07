import type { ReactNode } from 'react';
import { DiRedis } from 'react-icons/di';
import { FaNodeJs } from 'react-icons/fa';
import { LiaReact } from 'react-icons/lia';
import { RiJavaLine, RiJavascriptLine } from 'react-icons/ri';
import { SiApachekafka, SiDocker, SiExpress, SiNestjs, SiPostgresql, SiRabbitmq, SiSpringboot } from 'react-icons/si';
import { TbBrandFigma, TbBrandGit, TbBrandHtml5, TbBrandMongodb, TbBrandSass, TbBrandTypescript } from 'react-icons/tb';

export type SkillCategory = 'all' | 'languages' | 'frontend' | 'backend' | 'data';

export interface SkillItem {
    id: string;
    title: string;
    category: Exclude<SkillCategory, 'all'>;
    icon: ReactNode;
}

export const SKILL_CATEGORIES: { id: SkillCategory; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'languages', label: 'Languages' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'data', label: 'Data & Tooling' }
];

export const SKILLS_GRID: SkillItem[] = [
    { id: 'java', title: 'Java', category: 'languages', icon: <RiJavaLine /> },
    { id: 'typescript', title: 'TypeScript', category: 'languages', icon: <TbBrandTypescript /> },
    { id: 'javascript', title: 'JavaScript', category: 'languages', icon: <RiJavascriptLine /> },
    { id: 'nodejs', title: 'Node.js', category: 'languages', icon: <FaNodeJs /> },
    { id: 'react', title: 'React', category: 'frontend', icon: <LiaReact /> },
    { id: 'html5', title: 'HTML5', category: 'frontend', icon: <TbBrandHtml5 /> },
    { id: 'sass', title: 'Sass / CSS3', category: 'frontend', icon: <TbBrandSass /> },
    { id: 'figma', title: 'Figma', category: 'frontend', icon: <TbBrandFigma /> },
    { id: 'springboot', title: 'Spring Boot', category: 'backend', icon: <SiSpringboot /> },
    { id: 'nestjs', title: 'NestJS', category: 'backend', icon: <SiNestjs /> },
    { id: 'express', title: 'Express', category: 'backend', icon: <SiExpress /> },
    { id: 'kafka', title: 'Apache Kafka', category: 'backend', icon: <SiApachekafka /> },
    { id: 'rabbitmq', title: 'RabbitMQ', category: 'backend', icon: <SiRabbitmq /> },
    { id: 'docker', title: 'Docker', category: 'backend', icon: <SiDocker /> },
    { id: 'postgresql', title: 'PostgreSQL', category: 'data', icon: <SiPostgresql /> },
    { id: 'mongodb', title: 'MongoDB', category: 'data', icon: <TbBrandMongodb /> },
    { id: 'redis', title: 'Redis', category: 'data', icon: <DiRedis style={{ transform: 'scale(1.25)' }} /> },
    { id: 'git', title: 'Git', category: 'data', icon: <TbBrandGit /> }
];
