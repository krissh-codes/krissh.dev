import { FaArrowRight, FaRegFileLines } from 'react-icons/fa6';
import { Reveal } from '@animations';
import { Button, HyperLink, M3Shape, NavBar } from '@components';
import classes from './hero.module.scss';

export function Hero() {
    return (
        <section className={classes.hero}>
            <NavBar />

            <Reveal variant="fade" immediate delay={40} duration={850} className={classes.hero__backdrop} aria-hidden="true" />
            <Reveal variant="fade" immediate delay={80} duration={950} className={classes.hero__glow} aria-hidden="true" />

            <div className={classes.hero__shapes}>
                <M3Shape
                    variant="scallop"
                    className={`${classes.hero__shape} ${classes.hero__shape_1}`}
                    spin
                    reveal
                    immediate
                    delay={180}
                    easterEgg={{
                        badge: 'Plot twist',
                        message: "My fav color is actually purple, AI didn't choose it.",
                        accentColor: '#8b5cf6'
                    }}
                />
                <M3Shape variant="clover" className={`${classes.hero__shape} ${classes.hero__shape_2}`} reveal immediate delay={260} />
                <M3Shape
                    variant="oval"
                    className={`${classes.hero__shape} ${classes.hero__shape_3}`}
                    spin
                    reveal
                    immediate
                    delay={320}
                    easterEgg="Psst, these M3 shapes aren't just decoration. Keep poking around."
                />
                <M3Shape variant="squircle" className={`${classes.hero__shape} ${classes.hero__shape_4}`} reveal immediate delay={380} />
            </div>

            <div className={`section__container ${classes.hero__content}`}>
                <Reveal as="h1" variant="up" distance="2.2rem" immediate delay={120} duration={660} className={classes.hero__name}>
                    Krishna Moorthy
                </Reveal>

                <Reveal as="p" variant="up" distance="2rem" immediate delay={220} duration={660} className={classes.hero__catchphrase}>
                    Building scalable, dependable web software, from system architecture to every pixel.
                </Reveal>

                <Reveal variant="up" distance="1.8rem" immediate delay={320} duration={620} className={classes.hero__cta}>
                    <Button link="/resume" target="blank" specialIcon={<FaRegFileLines />}>
                        Résumé
                    </Button>

                    <HyperLink to="#contact" lone noUnderLine>
                        <span className={classes.hero__cta_link}>
                            Get in touch
                            <FaArrowRight aria-hidden="true" />
                        </span>
                    </HyperLink>
                </Reveal>
            </div>

            <Reveal variant="up" distance="1.4rem" immediate delay={420} duration={620} className={classes.hero__links}>
                <HyperLink to="mailto:me@krissh.dev" target="_blank">
                    me@krissh.dev
                </HyperLink>
                <span className={classes.hero__links_sep} aria-hidden="true">
                    /
                </span>
                <HyperLink to="/github" target="_blank">
                    github/@krissh-codes
                </HyperLink>
                <span className={classes.hero__links_sep} aria-hidden="true">
                    /
                </span>
                <HyperLink to="/twitter" target="_blank">
                    x/@krissh_tweets
                </HyperLink>
            </Reveal>
        </section>
    );
}
