import type { ReactNode } from 'react';
import { FiChevronRight } from 'react-icons/fi';
import { GoOrganization } from 'react-icons/go';
import { HiOutlineLocationMarker } from 'react-icons/hi';
import { MdWorkOutline } from 'react-icons/md';
import { TbCalendarSmile } from 'react-icons/tb';
import { Reveal, SlideUp, useReveal } from '@animations';
import { M3Shape } from '@components';
import CompanyLogo from './CompanyLogo';
import classes from './experience.module.scss';

function ExperiencePoint({ children, delay, revealed }: { children: ReactNode; delay: number; revealed: boolean }) {
    return (
        <Reveal as="li" variant="up" distance="1.4rem" duration={520} delay={delay} revealed={revealed} className={classes.experience__point}>
            <FiChevronRight className={classes.experience__point_bullet} aria-hidden="true" />
            <span>{children}</span>
        </Reveal>
    );
}

const EXPERIENCE_POINTS = [
    <>
        <strong>Designed scalable database schemas and architecture diagrams</strong> to align teams early and ship maintainable features.
    </>,
    <>
        <strong>Built RESTful APIs and background services</strong>, including scheduled cleanup jobs and bulk export pipelines.
    </>,
    <>
        <strong>Profiled heap dumps and flame graphs</strong> to isolate and resolve production performance bottlenecks.
    </>,
    <>
        <strong>Modernized legacy code paths and UI workflows</strong> with reusable front-end modules and current standards.
    </>,
    <>
        <strong>Partnered with cross-functional teams</strong> to upgrade core product modules and resolve critical customer issues.
    </>
];

export function Experience() {
    const [cardRef, isCardRevealed] = useReveal<HTMLElement>({ threshold: 0.08 });

    return (
        <section id="experience" className={classes.experience}>
            <Reveal variant="fade" duration={750} className={`section__watermark ${classes.experience__watermark}`} aria-hidden="true">
                EXPERIENCE
            </Reveal>

            <div className={`section__container ${classes.experience__container}`}>
                <SlideUp distance="2rem">
                    <header className="section__header-centered">
                        <p className="section__eyebrow">
                            <MdWorkOutline aria-hidden="true" />
                            <span>The Stack Trace</span>
                        </p>
                        <h2>Experience</h2>
                    </header>
                </SlideUp>

                <Reveal variant="scale" scaleFrom={0.96} distance="2.4rem" duration={620} revealed={isCardRevealed}>
                    <article ref={cardRef} className={classes.experience__card}>
                        <M3Shape
                            variant="clover"
                            className={classes.experience__card_deco}
                            reveal
                            revealed={isCardRevealed}
                            delay={220}
                            easterEgg="Four-leaf clover for good luck before opening a production heap dump."
                        />

                        <Reveal as="aside" variant="up" distance="1.8rem" delay={80} revealed={isCardRevealed} className={classes.experience__sidebar}>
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
                        </Reveal>

                        <div className={classes.experience__content}>
                            <Reveal variant="up" distance="1.6rem" delay={140} revealed={isCardRevealed} className={classes.experience__role_header}>
                                <h3 className={classes.experience__title}>Member Technical Staff (Software Engineer)</h3>
                                <p className={classes.experience__company}>
                                    <GoOrganization aria-hidden="true" />
                                    <span>Zoho Corporation, Private Limited.</span>
                                </p>
                            </Reveal>

                            <ul className={classes.experience__points}>
                                {EXPERIENCE_POINTS.map((point, index) => (
                                    <ExperiencePoint key={index} delay={200 + index * 60} revealed={isCardRevealed}>
                                        {point}
                                    </ExperiencePoint>
                                ))}
                            </ul>
                        </div>
                    </article>
                </Reveal>
            </div>
        </section>
    );
}
