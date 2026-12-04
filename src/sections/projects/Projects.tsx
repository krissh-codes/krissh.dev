import { useState } from 'react';
import { FiExternalLink, FiGithub, FiLayers } from 'react-icons/fi';
import { HiChevronRight } from 'react-icons/hi';
import { SlideUp } from '@animations';
import { HyperLink, M3Shape, type M3ShapeVariant } from '@components';
import { FEATURED_PROJECTS, OTHER_PROJECTS } from './data';
import { ProjectPreview } from './ProjectPreview';
import classes from './projects.module.scss';

const INDEX_SHAPES: M3ShapeVariant[] = ['squircle', 'clover', 'oval', 'cookie'];

export function Projects() {
    const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());

    const toggleOtherProject = (id: string) => {
        setExpandedIds(prev => {
            const next = new Set(prev);
            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }
            return next;
        });
    };

    return (
        <section id="projects" className={classes.projects}>
            {/* Slanted Banner Header */}
            <div className={`band__slanted ${classes.projects__banner}`}>
                <div className={`section__watermark section__watermark--on-band ${classes.projects__watermark}`} aria-hidden="true">
                    PROJECTS
                </div>

                <M3Shape variant="squircle" className={`${classes.projects__banner_deco} ${classes.projects__banner_deco_left}`} />
                <M3Shape variant="oval" className={`${classes.projects__banner_deco} ${classes.projects__banner_deco_right}`} />

                <div className={`section__container ${classes.projects__banner_inner}`}>
                    <header className="section__header-centered section__header-centered--on-band" style={{ marginBottom: 0 }}>
                        <p className="section__eyebrow">
                            <FiLayers aria-hidden="true" />
                            <span>Things I&apos;ve Built</span>
                        </p>
                        <h2>Featured Projects</h2>
                    </header>
                </div>
            </div>

            {/* Featured Alternating Rows */}
            <div className={`section__container ${classes.projects__featured_list}`}>
                {FEATURED_PROJECTS.map((project, index) => (
                    <SlideUp key={project.id} triggerOnce>
                        <article className={classes.project} data-reverse={index % 2 === 1}>
                            <ProjectPreview project={project} />

                            <div className={classes.project__details}>
                                <span className={classes.project__index_badge}>
                                    <M3Shape variant={INDEX_SHAPES[index % INDEX_SHAPES.length]} className={classes.project__index_shape} />
                                    <span className={classes.project__index}>0{index + 1}</span>
                                </span>
                                <h3 className={classes.project__title}>{project.title}</h3>
                                <p className={classes.project__description}>{project.description}</p>

                                <ul className={classes.project__highlights}>
                                    {project.highlights.map(item => (
                                        <li key={item} className={classes.project__highlight}>
                                            <span className={classes.project__bullet} aria-hidden="true" />
                                            <span>{item}</span>
                                        </li>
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
                            </div>
                        </article>
                    </SlideUp>
                ))}
            </div>

            {/* Curved Wave Band: Some Other Projects */}
            <div className={`band__wave ${classes.other_projects}`}>
                <svg className={`band__wave-edge ${classes.other_projects__wave_top}`} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0,0 L1440,0 L1440,28 C1100,92 340,92 0,28 Z" />
                </svg>

                <div className={`section__watermark section__watermark--on-band ${classes.other_projects__watermark}`} aria-hidden="true">
                    OTHER PROJECTS
                </div>

                <M3Shape variant="cookie" className={`${classes.other_projects__deco} ${classes.other_projects__deco_left}`} spin />
                <M3Shape variant="squircle" className={`${classes.other_projects__deco} ${classes.other_projects__deco_right}`} />

                <div className={`section__container ${classes.other_projects__container}`}>
                    <header className="section__header-centered section__header-centered--on-band">
                        <p className="section__eyebrow">Experiments &amp; Utilities</p>
                        <h2>Some Other Projects</h2>
                    </header>

                    <SlideUp triggerOnce>
                        <ul className={classes.other_projects__panel}>
                            {OTHER_PROJECTS.map(item => {
                                const isExpanded = expandedIds.has(item.id);
                                const triggerId = `other-project-trigger-${item.id}`;
                                const panelId = `other-project-panel-${item.id}`;
                                const isRepo = item.url.includes('github.com');
                                const isNpm = item.url.includes('npmjs.com');
                                const linkLabel = isRepo ? 'View Source' : isNpm ? 'View on npm' : 'Visit Project';

                                return (
                                    <li key={item.id} className={classes.other_projects__row} data-expanded={isExpanded}>
                                        <button
                                            type="button"
                                            id={triggerId}
                                            className={classes.other_projects__trigger}
                                            aria-expanded={isExpanded}
                                            aria-controls={panelId}
                                            onClick={() => toggleOtherProject(item.id)}
                                        >
                                            <span className={classes.other_projects__name_group}>
                                                <HiChevronRight className={classes.other_projects__arrow} aria-hidden="true" />
                                                <span className={classes.other_projects__name}>{item.title}</span>
                                            </span>
                                            <span className={classes.other_projects__meta}>
                                                <span className={classes.other_projects__stack}>{item.stack}</span>
                                                <span className={classes.other_projects__year}>{item.year}</span>
                                            </span>
                                        </button>

                                        <div id={panelId} role="region" aria-labelledby={triggerId} className={classes.other_projects__collapse} aria-hidden={!isExpanded}>
                                            <div className={classes.other_projects__collapse_inner}>
                                                <div className={classes.other_projects__body}>
                                                    <p className={classes.other_projects__description}>{item.description}</p>
                                                    <a
                                                        href={item.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className={classes.other_projects__external}
                                                        tabIndex={isExpanded ? 0 : -1}
                                                    >
                                                        {isRepo ? <FiGithub aria-hidden="true" /> : <FiExternalLink aria-hidden="true" />}
                                                        <span>{linkLabel}</span>
                                                        {isRepo && <FiExternalLink className={classes.other_projects__external_arrow} aria-hidden="true" />}
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </SlideUp>
                </div>

                <svg className={`band__wave-edge ${classes.other_projects__wave_bottom}`} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0,62 C340,-2 1100,-2 1440,62 L1440,90 L0,90 Z" />
                </svg>
            </div>
        </section>
    );
}
