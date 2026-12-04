import type { ReactNode } from 'react';
import { FiChevronRight } from 'react-icons/fi';
import { GoOrganization } from 'react-icons/go';
import { HiOutlineLocationMarker } from 'react-icons/hi';
import { MdWorkOutline } from 'react-icons/md';
import { TbCalendarSmile } from 'react-icons/tb';
import { SlideUp } from '@animations';
import { M3Shape } from '@components';
import CompanyLogo from './CompanyLogo';
import classes from './experience.module.scss';

function ExperiencePoint({ children }: { children: ReactNode }) {
    return (
        <li className={classes.experience__point}>
            <FiChevronRight className={classes.experience__point_bullet} aria-hidden="true" />
            <span>{children}</span>
        </li>
    );
}

export function Experience() {
    return (
        <section id="experience" className={classes.experience}>
            <div className={`section__watermark ${classes.experience__watermark}`} aria-hidden="true">
                EXPERIENCE
            </div>

            <div className={`section__container ${classes.experience__container}`}>
                <header className="section__header-centered">
                    <p className="section__eyebrow">
                        <MdWorkOutline aria-hidden="true" />
                        <span>The Stack Trace</span>
                    </p>
                    <h2>Experience</h2>
                </header>

                <SlideUp triggerOnce>
                    <article className={classes.experience__card}>
                        <M3Shape variant="clover" className={classes.experience__card_deco} />
                        <aside className={classes.experience__sidebar}>
                            <div className={classes.experience__logo_wrap}>
                                <CompanyLogo companyName="zoho" className={classes.experience__logo} />
                            </div>

                            <div className={classes.experience__meta}>
                                <div className={classes.experience__meta_row}>
                                    <TbCalendarSmile className={classes.experience__meta_icon} aria-hidden="true" />
                                    <span>
                                        <time dateTime="2022">2022</time> – Present
                                    </span>
                                </div>
                                <div className={classes.experience__meta_row}>
                                    <HiOutlineLocationMarker className={classes.experience__meta_icon} aria-hidden="true" />
                                    <span>Chennai, India</span>
                                </div>
                            </div>
                        </aside>

                        <div className={classes.experience__content}>
                            <div className={classes.experience__role_header}>
                                <h3 className={classes.experience__title}>Member Technical Staff (Software Engineer)</h3>
                                <p className={classes.experience__company}>
                                    <GoOrganization aria-hidden="true" />
                                    <span>Zoho Corporation, Private Limited.</span>
                                </p>
                            </div>

                            <ul className={classes.experience__points}>
                                <ExperiencePoint>
                                    <strong>Designed scalable database schemas and architecture diagrams</strong> to align teams early and ship maintainable features.
                                </ExperiencePoint>
                                <ExperiencePoint>
                                    <strong>Built RESTful APIs and background services</strong>, including scheduled cleanup jobs and bulk export pipelines.
                                </ExperiencePoint>
                                <ExperiencePoint>
                                    <strong>Profiled heap dumps and flame graphs</strong> to isolate and resolve production performance bottlenecks.
                                </ExperiencePoint>
                                <ExperiencePoint>
                                    <strong>Modernized legacy code paths and UI workflows</strong> with reusable front-end modules and current standards.
                                </ExperiencePoint>
                                <ExperiencePoint>
                                    <strong>Partnered with cross-functional teams</strong> to upgrade core product modules and resolve critical customer issues.
                                </ExperiencePoint>
                            </ul>
                        </div>
                    </article>
                </SlideUp>
            </div>
        </section>
    );
}
