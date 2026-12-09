import { FeaturedProjects } from './featured';
import { OtherProjects } from './other';

export function Projects() {
    return (
        <section id="projects">
            <FeaturedProjects />
            <OtherProjects />
        </section>
    );
}
