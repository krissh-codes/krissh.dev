import { FaArrowRight, FaRegFileLines } from 'react-icons/fa6';
import { Button, HyperLink, M3Shape, NavBar } from '@components';
import classes from './hero.module.scss';

export function Hero() {
    return (
        <section className={classes.hero}>
            <NavBar />

            <div className={classes.hero__backdrop} aria-hidden="true" />
            <div className={classes.hero__glow} aria-hidden="true" />

            <div className={classes.hero__shapes} aria-hidden="true">
                <M3Shape variant="scallop" className={`${classes.hero__shape} ${classes.hero__shape_1}`} spin />
                <M3Shape variant="clover" className={`${classes.hero__shape} ${classes.hero__shape_2}`} />
                <M3Shape variant="burst" className={`${classes.hero__shape} ${classes.hero__shape_3}`} spin />
                <M3Shape variant="squircle" className={`${classes.hero__shape} ${classes.hero__shape_4}`} />
            </div>

            <div className={`section__container ${classes.hero__content}`}>
                <h1 className={classes.hero__name}>Krishna Moorthy</h1>

                <p className={classes.hero__catchphrase}>
                    Building scalable, dependable web software, from system architecture to every pixel.
                </p>

                <div className={classes.hero__cta}>
                    <Button link="/resume" target="blank" specialIcon={<FaRegFileLines />}>
                        Résumé
                    </Button>

                    <HyperLink to="#contact" lone noUnderLine>
                        <span className={classes.hero__cta_link}>
                            Get in touch
                            <FaArrowRight aria-hidden="true" />
                        </span>
                    </HyperLink>
                </div>
            </div>

            <div className={classes.hero__links}>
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
            </div>
        </section>
    );
}
