import { FiExternalLink, FiGithub, FiLayers } from 'react-icons/fi';
import { Reveal, SlideUp, useReveal } from '@animations';
import { HyperLink, M3Shape, type M3ShapeVariant } from '@components';
import { FEATURED_PROJECTS, type FeaturedProject } from './data';
import classes from './featured-projects.module.scss';
import { ProjectPreview } from './ProjectPreview';

const INDEX_SHAPES: M3ShapeVariant[] = ['squircle', 'clover', 'oval', 'cookie'];

function FeaturedProjectRow({ project, index }: { project: FeaturedProject; index: number }) {
    const [rowRef, isRowRevealed] = useReveal<HTMLElement>({ threshold: 0.08 });

    return (
        <article ref={rowRef} className={classes.project} data-reverse={index % 2 === 1}>
            <ProjectPreview project={project} revealed={isRowRevealed} />

            <Reveal variant="up" distance="2rem" delay={90} duration={620} revealed={isRowRevealed} className={classes.project__details}>
                <div className={classes.project__header_meta}>
                    <span className={classes.project__index_badge}>
                        <M3Shape variant={INDEX_SHAPES[index % INDEX_SHAPES.length]} className={classes.project__index_shape} />
                        <span className={classes.project__index}>0{index + 1}</span>
                    </span>
                    {project.status && (
                        <span className={classes.project__status}>
                            <span className={classes.project__status_dot} aria-hidden="true" />
                            <span>{project.status}</span>
                        </span>
                    )}
                </div>
                <h3 className={classes.project__title}>{project.title}</h3>
                <p className={classes.project__description}>{project.description}</p>

                <ul className={classes.project__highlights}>
                    {project.highlights.map((item, itemIdx) => (
                        <Reveal
                            key={item}
                            as="li"
                            variant="up"
                            distance="1rem"
                            duration={460}
                            delay={180 + itemIdx * 45}
                            revealed={isRowRevealed}
                            className={classes.project__highlight}
                        >
                            <span className={classes.project__bullet} aria-hidden="true" />
                            <span>{item}</span>
                        </Reveal>
                    ))}
                </ul>

                {(project.repoUrl || project.liveUrl) && (
                    <div className={classes.project__links}>
                        {project.repoUrl && (
                            <HyperLink to={project.repoUrl} target="_blank" className={classes.project__link}>
                                <FiGithub aria-hidden="true" />
                                <span>Source</span>
                            </HyperLink>
                        )}
                        {project.liveUrl && (
                            <HyperLink to={project.liveUrl} target="_blank" className={classes.project__link}>
                                <FiExternalLink aria-hidden="true" />
                                <span>Live Preview</span>
                            </HyperLink>
                        )}
                    </div>
                )}
            </Reveal>
        </article>
    );
}

export function FeaturedProjects() {
    return (
        <div className={classes.featured_projects}>
            {/* Slanted Banner Header */}
            <div className={`band__slanted ${classes.featured_projects__banner}`}>
                <Reveal variant="fade" duration={750} className={`section__watermark section__watermark--on-band ${classes.featured_projects__watermark}`} aria-hidden="true">
                    PROJECTS
                </Reveal>

                <M3Shape variant="squircle" className={`${classes.featured_projects__banner_deco} ${classes.featured_projects__banner_deco_left}`} reveal delay={100} />
                <M3Shape variant="oval" className={`${classes.featured_projects__banner_deco} ${classes.featured_projects__banner_deco_right}`} reveal delay={180} />

                <div className={`section__container ${classes.featured_projects__banner_inner}`}>
                    <SlideUp distance="1.8rem">
                        <header className="section__header-centered section__header-centered--on-band" style={{ marginBottom: 0 }}>
                            <p className="section__eyebrow">
                                <FiLayers aria-hidden="true" />
                                <span>Things I&apos;ve Built</span>
                            </p>
                            <h2>Featured Projects</h2>
                        </header>
                    </SlideUp>
                </div>
            </div>

            {/* Featured Alternating Rows */}
            <div className={`section__container ${classes.featured_projects__list}`}>
                {FEATURED_PROJECTS.map((project, index) => (
                    <FeaturedProjectRow key={project.id} project={project} index={index} />
                ))}
            </div>
        </div>
    );
}
