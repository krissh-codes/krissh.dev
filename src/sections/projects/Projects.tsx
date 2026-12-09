import { useState } from 'react';
import { FiArchive, FiExternalLink, FiGithub, FiLayers } from 'react-icons/fi';
import { HiChevronDown } from 'react-icons/hi';
import { Reveal, SlideUp, useReveal } from '@animations';
import { HyperLink, M3Shape, type M3ShapeVariant } from '@components';
import { FEATURED_PROJECTS, type FeaturedProject, OTHER_PROJECTS, type OtherProject } from './data';
import { ProjectPreview } from './ProjectPreview';
import classes from './projects.module.scss';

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

interface OtherProjectRowProps {
    item: OtherProject;
    isExpanded: boolean;
    onToggle: (id: string) => void;
    tabbable?: boolean;
    revealDelay?: number;
    revealed?: boolean;
}

function OtherProjectRow({ item, isExpanded, onToggle, tabbable = true, revealDelay, revealed }: OtherProjectRowProps) {
    const triggerId = `other-project-trigger-${item.id}`;
    const panelId = `other-project-panel-${item.id}`;
    const isRepo = item.url.includes('github.com');
    const isNpm = item.url.includes('npmjs.com');
    const linkLabel = isRepo ? 'View Source' : isNpm ? 'View on npm' : 'Visit Project';

    const content = (
        <>
            <button
                type="button"
                id={triggerId}
                className={classes.other_projects__trigger}
                aria-expanded={isExpanded}
                aria-controls={panelId}
                tabIndex={tabbable ? 0 : -1}
                onClick={() => onToggle(item.id)}
            >
                <span className={classes.other_projects__text}>
                    <span className={classes.other_projects__name}>{item.title}</span>
                    <span className={classes.other_projects__stack}>{item.stack}</span>
                </span>
                <span className={classes.other_projects__meta}>
                    <span className={classes.other_projects__year}>{item.year}</span>
                    <HiChevronDown className={classes.other_projects__arrow} aria-hidden="true" />
                </span>
            </button>

            <div id={panelId} role="region" aria-labelledby={triggerId} className={classes.other_projects__collapse} aria-hidden={!isExpanded}>
                <div className={classes.other_projects__collapse_inner}>
                    <div className={classes.other_projects__body}>
                        <p className={classes.other_projects__description}>{item.description}</p>
                        <a href={item.url} target="_blank" rel="noopener noreferrer" className={classes.other_projects__external} tabIndex={tabbable && isExpanded ? 0 : -1}>
                            {isRepo ? <FiGithub aria-hidden="true" /> : <FiExternalLink aria-hidden="true" />}
                            <span>{linkLabel}</span>
                            {isRepo && <FiExternalLink className={classes.other_projects__external_arrow} aria-hidden="true" />}
                        </a>
                    </div>
                </div>
            </div>
        </>
    );

    if (revealed !== undefined) {
        return (
            <Reveal
                as="li"
                variant="up"
                distance="1rem"
                duration={460}
                delay={revealDelay ?? 0}
                revealed={revealed}
                className={classes.other_projects__row}
                data-expanded={isExpanded}
            >
                {content}
            </Reveal>
        );
    }

    return (
        <li className={classes.other_projects__row} data-expanded={isExpanded}>
            {content}
        </li>
    );
}

export function Projects() {
    const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());
    const [showAllOtherProjects, setShowAllOtherProjects] = useState(false);
    const [panelRef, isPanelRevealed] = useReveal<HTMLDivElement>({ threshold: 0.06 });

    const initialOtherProjects = OTHER_PROJECTS.filter(item => !item.hidden);
    const remainingOtherProjects = OTHER_PROJECTS.filter(item => item.hidden);
    const hasMoreOtherProjects = remainingOtherProjects.length > 0;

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
                <Reveal variant="fade" duration={750} className={`section__watermark section__watermark--on-band ${classes.projects__watermark}`} aria-hidden="true">
                    PROJECTS
                </Reveal>

                <M3Shape variant="squircle" className={`${classes.projects__banner_deco} ${classes.projects__banner_deco_left}`} reveal delay={100} />
                <M3Shape variant="oval" className={`${classes.projects__banner_deco} ${classes.projects__banner_deco_right}`} reveal delay={180} />

                <div className={`section__container ${classes.projects__banner_inner}`}>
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
            <div className={`section__container ${classes.projects__featured_list}`}>
                {FEATURED_PROJECTS.map((project, index) => (
                    <FeaturedProjectRow key={project.id} project={project} index={index} />
                ))}
            </div>

            {/* Curved Wave Band: Some Other Projects */}
            <div className={`band__wave ${classes.other_projects}`}>
                <svg className={`band__wave-edge ${classes.other_projects__wave_top}`} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0,0 L1440,0 L1440,28 C1100,92 340,92 0,28 Z" />
                </svg>

                <Reveal variant="fade" duration={750} className={`section__watermark section__watermark--on-band ${classes.other_projects__watermark}`} aria-hidden="true">
                    OTHER PROJECTS
                </Reveal>

                <M3Shape
                    variant="cookie"
                    className={`${classes.other_projects__deco} ${classes.other_projects__deco_left}`}
                    spin
                    reveal
                    delay={100}
                    easterEgg="Yes, I really built an Android app called Meow Meow Cat in 2019."
                />
                <M3Shape variant="squircle" className={`${classes.other_projects__deco} ${classes.other_projects__deco_right}`} reveal delay={180} />

                <div className={`section__container ${classes.other_projects__container}`}>
                    <SlideUp distance="1.8rem">
                        <header className="section__header-centered section__header-centered--on-band">
                            <p className="section__eyebrow">
                                <FiArchive aria-hidden="true" />
                                <span>More From the Archive</span>
                            </p>
                            <h2>Some Other Projects</h2>
                        </header>
                    </SlideUp>

                    <Reveal variant="scale" scaleFrom={0.97} distance="2.2rem" duration={620} revealed={isPanelRevealed}>
                        <div ref={panelRef} id="other-projects-list" className={classes.other_projects__list_group}>
                            <ul className={classes.other_projects__panel} data-more-open={showAllOtherProjects}>
                                {initialOtherProjects.map((item, index) => (
                                    <OtherProjectRow
                                        key={item.id}
                                        item={item}
                                        isExpanded={expandedIds.has(item.id)}
                                        onToggle={toggleOtherProject}
                                        revealDelay={80 + index * 32}
                                        revealed={isPanelRevealed}
                                    />
                                ))}
                            </ul>

                            {hasMoreOtherProjects && (
                                <div className={classes.other_projects__more_collapse} data-open={showAllOtherProjects} aria-hidden={!showAllOtherProjects}>
                                    <div className={classes.other_projects__more_collapse_inner}>
                                        <ul className={`${classes.other_projects__panel} ${classes.other_projects__panel_more}`}>
                                            {remainingOtherProjects.map(item => (
                                                <OtherProjectRow
                                                    key={item.id}
                                                    item={item}
                                                    isExpanded={expandedIds.has(item.id)}
                                                    onToggle={toggleOtherProject}
                                                    tabbable={showAllOtherProjects}
                                                />
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )}
                        </div>

                        {hasMoreOtherProjects && (
                            <div className={classes.other_projects__more_wrap}>
                                <button
                                    type="button"
                                    className={classes.other_projects__more_btn}
                                    aria-expanded={showAllOtherProjects}
                                    aria-controls="other-projects-list"
                                    data-open={showAllOtherProjects}
                                    onClick={() => setShowAllOtherProjects(prev => !prev)}
                                >
                                    <span>{showAllOtherProjects ? 'Show Less' : `View More (${remainingOtherProjects.length})`}</span>
                                    <HiChevronDown className={classes.other_projects__more_icon} aria-hidden="true" />
                                </button>
                            </div>
                        )}
                    </Reveal>
                </div>

                <svg className={`band__wave-edge ${classes.other_projects__wave_bottom}`} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0,62 C340,-2 1100,-2 1440,62 L1440,90 L0,90 Z" />
                </svg>
            </div>
        </section>
    );
}
