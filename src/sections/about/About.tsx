import { Reveal, SlideUp, useReveal } from '@animations';
import { Emoji, M3Shape, SocialLinks, TimeSince } from '@components';
import classes from './about.module.scss';

export function About() {
    const [cardRef, isCardRevealed] = useReveal<HTMLElement>({ threshold: 0.08 });

    return (
        <section className={`band__slanted ${classes.about}`} id="about">
            <Reveal
                variant="fade"
                duration={750}
                className={`section__watermark section__watermark--on-band ${classes.about__watermark}`}
                aria-hidden="true"
            >
                ABOUT
            </Reveal>

            <M3Shape variant="cookie" className={`${classes.about__deco} ${classes.about__deco_left}`} spin reveal delay={120} />
            <M3Shape variant="oval" className={`${classes.about__deco} ${classes.about__deco_right}`} reveal delay={200} />

            <div className={`section__container ${classes.about__container}`}>
                <SlideUp distance="2.6rem" duration={640} revealed={isCardRevealed}>
                    <article ref={cardRef} className={classes.about__card}>
                        <figure className={classes.about__avatar}>
                            <picture>
                                <source
                                    type="image/webp"
                                    srcSet="/images/Krissh/Pro/Krissh-320.webp 320w, /images/Krissh/Pro/Krissh-480.webp 480w, /images/Krissh/Pro/Krissh-605.webp 605w"
                                    sizes="160px"
                                />
                                <img
                                    src="/images/Krissh/Pro/Krissh.png"
                                    alt="Portrait of Krishna Moorthy"
                                    width={160}
                                    height={160}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </picture>
                        </figure>

                        <Reveal as="header" variant="up" distance="1.6rem" delay={80} revealed={isCardRevealed} className={classes.about__header}>
                            <p className={classes.about__eyebrow}>Get to know me</p>
                            <h2 className={classes.about__heading}>About Me</h2>
                        </Reveal>

                        <div className={classes.about__body}>
                            <Reveal as="p" variant="up" distance="1.4rem" delay={140} revealed={isCardRevealed} className={classes.about__lead}>
                                <Emoji character="👋🏽" label="wave" /> Hello, world! I am Krissh, a Software Engineer crafting scalable, high-performance web applications,
                                with <TimeSince date={new Date('2020-02-01')} tooltip /> of programming experience and{' '}
                                <TimeSince date={new Date('2022-04-04')} tooltip /> of professional experience in enterprise product development.
                            </Reveal>
                            <Reveal as="p" variant="up" distance="1.4rem" delay={195} revealed={isCardRevealed}>
                                I build scalable, reliable software solutions across the stack. My work includes designing system architecture, modeling efficient database
                                schemas, and improving application performance for real-world product workloads.
                            </Reveal>
                            <Reveal as="p" variant="up" distance="1.4rem" delay={250} revealed={isCardRevealed}>
                                I care deeply about code quality and maintainability, from clean architecture and design patterns to meaningful commit history and review-ready
                                implementation. I enjoy solving complex product problems and shipping features that deliver clear user value.
                            </Reveal>
                            <Reveal as="p" variant="up" distance="1.4rem" delay={305} revealed={isCardRevealed}>
                                In my spare time, I enjoy building side projects and exploring physics, astronomy <Emoji character="🌌" label="stars" />, and music{' '}
                                <Emoji character="🎶" label="music" />. I&#39;m also a fan of cricket <Emoji character="🏏" label="cricket" /> and soccer{' '}
                                <Emoji character="⚽" label="soccer" />, catching matches when I can.
                            </Reveal>
                        </div>

                        <div className={classes.about__socials}>
                            <SocialLinks revealed={isCardRevealed} baseDelay={340} />
                        </div>
                    </article>
                </SlideUp>
            </div>
        </section>
    );
}
